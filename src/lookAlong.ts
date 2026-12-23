import type { LayoutVector } from "./gmcp/Room";
import type MudClient from "./client";
import { interactTargets, type Root, targetText } from "./interactTargets";
import { layoutOfRoom } from "./map/roomContents";
import { metres, openingState } from "./map/roomLayout";
import { FELT_RELIEF, type Struck, type Touched, thingTouched, wallTouched } from "./materials";
import { hapticsService } from "./HapticsService";
import { type Place, pointAt, soundAt, standing, turnWords, wallAt, wrap } from "./map/pointing";
import { useRoomStore } from "./stores/roomStore";
import { useSpatialStore } from "./stores/spatialStore";

/** What lies one way from the character: a target, a wall (no `root`), or nothing at all (no `at`). */
export interface Seen {
  key: string;
  root?: Root;
  at?: LayoutVector;
  name: string;
  place?: Place;
  /** "chest, 1.5 m, 30 degrees left" */
  text: string;
}

/** Tones for what has no earcon. */
const WALL_TONE = 220;
export const THING_TONE = 440;
const PERSON_TONE = 660;

/** The first thing, person, doorway or wall at `turn` from the way the character faces, or why that is not known. */
export function lookAlong(turn: number, roots = interactTargets()): Seen | string {
  const { roomLayout, roomInfo } = useRoomStore.getState();
  const layout = layoutOfRoom(roomLayout, roomInfo);
  if (!layout) return "The layout of this room is not known.";
  const from = standing();
  if (!from) return "Your place in this room is not known.";
  const seen = (key: string, name: string, place: Place, root?: Root): Seen =>
    ({ key, root, name, place, at: soundAt(from, place), text: `${name}, ${metres(place.distance)}, ${turnWords(turn)}` });
  const you = useSpatialStore.getState().listenerEntityId;
  const found = pointAt(from, wrap(turn), roots.filter(root => root.id !== you), layout);
  if (found) return seen(found.target.key, targetText(found.target), found.place, found.target);
  const wall = wallAt(from, turn, layout);
  return wall ? seen(`${wall.side} wall`, `${wall.side} wall`, wall.place) : { key: "", name: "Nothing", text: `Nothing, ${turnWords(turn)}` };
}

/** Sounds what was seen, from where it is: its own earcon, or a tone. */
export function soundSeen(client: MudClient, { root, at }: Seen): void {
  const media = client.gmcp.handlers["Client.Media"];
  if (!at) return;
  if (root?.earcon !== undefined) media?.playEarcon(root.earcon, at);
  else media?.playTone(!root ? WALL_TONE : root.group === "People" ? PERSON_TONE : THING_TONE, at);
}

/** How far the server lets a character reach, in metres (:interaction_span). */
const REACH = 1;

/** Taps what was seen: sounds and feels it, and gives its material in words. Nothing is sent. */
export function tap(client: MudClient, { root, at, name, place }: Seen): string {
  if (!at || !place) return `${name} to tap`;
  if (place.distance > REACH) return `${name} is out of reach, ${metres(place.distance)} away`;
  if (root?.group === "People") return `${name} is a person`;
  const { roomLayout } = useRoomStore.getState();
  if (root?.group === "Exits") {
    const door = roomLayout?.exits.find(exit => `${exit.name} exit` === root.name);
    if (door && openingState(door) !== "closed") return `${name} is open`;
  }
  const touched = root ? root.thing && thingTouched(root.thing, place.outline) : roomLayout && wallTouched(roomLayout);
  client.gmcp.handlers["Client.Media"]?.playTap(touched?.struck ?? "unknown", at);
  pulse(client, touched?.struck ?? "unknown", touched?.surface);
  return `${name}: ${touched?.words ?? "material unknown"}`;
}

/** One pulse for a smooth surface, a quick run of short ones for a texture, stronger the deeper it is. Controllers only. */
function pulse(client: MudClient, struck: Struck, surface: Touched["surface"]): void {
  const relief = surface?.relief_m ?? 0;
  const [times, duration, intensity] = relief >= FELT_RELIEF
    ? [4, 30, Math.min(1, 0.4 + 0.3 * Math.log10(relief / FELT_RELIEF))]
    : [1, 60, struck === "soft" || struck === "liquid" ? 0.35 : 0.8];
  const commands = hapticsService.getCapabilities().actuators
    .filter(({ deviceClass, types }) => deviceClass === "gaming" && types.includes("Vibrate"))
    .flatMap(({ id }) => Array.from({ length: times }, (_, i) => ({ actuator: id, type: "Vibrate", intensity, duration, delay: i * 70 })));
  if (commands.length) client.gmcp.handlers["Client.Haptics"]?.handleActuate({ source: "tap", commands });
}
