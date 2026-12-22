import type { LayoutVector } from "./gmcp/Room";
import type MudClient from "./client";
import { interactTargets, type Root, targetText } from "./interactTargets";
import { layoutOfRoom } from "./map/roomContents";
import { metres } from "./map/roomLayout";
import { type Place, pointAt, soundAt, standing, turnWords, wallAt, wrap } from "./map/pointing";
import { useRoomStore } from "./stores/roomStore";
import { useSpatialStore } from "./stores/spatialStore";

/** What lies one way from the character: a target, a wall (no `root`), or nothing at all (no `at`). */
export interface Seen {
  key: string;
  root?: Root;
  at?: LayoutVector;
  /** "chest, 1.5 m, 30 degrees left" */
  text: string;
}

/** Tones for what has no earcon. */
const WALL_TONE = 220;
const THING_TONE = 440;
const PERSON_TONE = 660;

/** The first thing, person, doorway or wall at `turn` from the way the character faces, or why that is not known. */
export function lookAlong(turn: number, roots = interactTargets()): Seen | string {
  const { roomLayout, roomInfo } = useRoomStore.getState();
  const layout = layoutOfRoom(roomLayout, roomInfo);
  if (!layout) return "The layout of this room is not known.";
  const from = standing();
  if (!from) return "Your place in this room is not known.";
  const seen = (key: string, name: string, place: Place, root?: Root): Seen =>
    ({ key, root, at: soundAt(from, place), text: `${name}, ${metres(place.distance)}, ${turnWords(turn)}` });
  const you = useSpatialStore.getState().listenerEntityId;
  const found = pointAt(from, wrap(turn), roots.filter(root => root.id !== you), layout);
  if (found) return seen(found.target.key, targetText(found.target), found.place, found.target);
  const wall = wallAt(from, turn, layout);
  return wall ? seen(`${wall.side} wall`, `${wall.side} wall`, wall.place) : { key: "", text: `Nothing, ${turnWords(turn)}` };
}

/** Sounds what was seen, from where it is: its own earcon, or a tone. */
export function soundSeen(client: MudClient, { root, at }: Seen): void {
  const media = client.gmcp.handlers["Client.Media"];
  if (!at) return;
  if (root?.earcon !== undefined) media?.playEarcon(root.earcon, at);
  else media?.playTone(!root ? WALL_TONE : root.group === "People" ? PERSON_TONE : THING_TONE, at);
}
