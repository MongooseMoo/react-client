import type MudClient from "./client";
import type { LayoutVector } from "./gmcp/Room";
import { interactTargets } from "./interactTargets";
import { THING_TONE } from "./lookAlong";
import { normalizeDirection } from "./map/directions";
import { standing } from "./map/pointing";
import { useMapStore } from "./stores/mapStore";
import { useRoomStore } from "./stores/roomStore";
import { cuePlace, useSurveyStore } from "./survey";

/** How often the exit to take next calls. */
export const CALL_EVERY_MS = 3000;

/** The furthest off a call sounds, in metres: an exit across a square of 50 would be too faint to follow. */
const EARSHOT = 4;

/** The same way from the player's ears as `at`, but no further than EARSHOT. */
function withinEarshot(at: LayoutVector): LayoutVector {
  const from = standing();
  if (!from) return at;
  const ears: LayoutVector = [...from.at, from.height];
  const scale = Math.min(1, EARSHOT / Math.hypot(at[0] - ears[0], at[1] - ears[1], at[2] - ears[2]));
  return ears.map((ear, axis) => ear + (at[axis] - ear) * scale) as LayoutVector;
}

/** Sounds the exit the player is being guided to, from its doorway: its own earcon, or a tone. */
function call(client: MudClient): void {
  const media = client.gmcp.handlers["Client.Media"];
  const { walk } = useMapStore.getState();
  const { roomInfo } = useRoomStore.getState();
  if (!media || !walk?.guided || roomInfo?.num !== walk.fromRoomId) return;
  if (client.media.paused || useSurveyStore.getState().running) return;
  // The map keeps short names ("n"), the room the server's own ("north").
  const name = Object.keys(roomInfo.exits ?? {}).find((exit) => normalizeDirection(exit) === walk.steps[0].key);
  const exit = interactTargets().find(({ group, menu }) => group === "Exits" && menu === `interact ${name}`);
  if (!exit) return;
  const doorway = cuePlace(exit) ?? (exit.earcon as { position?: LayoutVector } | undefined)?.position;
  const at = doorway && withinEarshot(doorway);
  if (exit.earcon !== undefined) media.playGuideCall(exit.earcon, at);
  else if (at) media.playTone(THING_TONE, at);
}

/** While the map guides the player, has the exit to take call again and again until they go through it. */
export function followGuide(client: MudClient): () => void {
  let timer: ReturnType<typeof setInterval> | undefined;
  const finish = () => {
    if (timer === undefined) return;
    clearInterval(timer);
    timer = undefined;
    client.gmcp.handlers["Client.Media"]?.stopGuideCall();
  };
  const unsubscribe = useMapStore.subscribe(({ walk }, before) => {
    if (walk === before.walk) return;
    finish();
    if (!walk?.guided) return;
    call(client);
    timer = setInterval(() => call(client), CALL_EVERY_MS);
  });
  return () => {
    unsubscribe();
    finish();
  };
}
