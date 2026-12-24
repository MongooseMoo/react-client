import * as THREE from "three";
import { DEFAULT_TWEEN_SPEED, MAX_TWEEN_DURATION_MS, MIN_TWEEN_DURATION_MS } from "../audio/vectorTween";
import { isLayoutPose, type LayoutPose } from "../gmcp/Room";
import { isPerson, type PlacedThing } from "./roomLayout";
import { moveThingLights } from "./roomLighting";
import { bodyQuaternion, type RoomScene } from "./roomScene";

/**
 * Glides people and things to where the game has put them. The scene is always built or moved to the game's own
 * positions first (`buildRoomScene`, `updateRoomBodies`); a glide only draws each moved body on its way there from where
 * it was last drawn. It takes as long as the sound of the same step takes to move (`vectorTween`), so eye and ear agree.
 */

/** How long a body takes to turn on the spot, milliseconds (the sound's own turn, `Client.Spatial`). */
export const TURN_MS = 150;
/** Farther than this in one update, metres, is not a step (they come a metre at a time): the body is drawn there at once. */
export const GLIDE_FARTHEST_M = 3;

/** Where a body is drawn: the middle of its underside (so sitting down does not lift the figure) and its attitude. */
export interface DrawnPose {
  lifetime: string | undefined;
  at: THREE.Vector3;
  turn: THREE.Quaternion;
}

function restingPose(lifetime: string | undefined, pose: LayoutPose): DrawnPose {
  const [x, y, z] = pose.centre_m;
  return { lifetime, at: new THREE.Vector3(x, y, z - pose.dimensions_m[2] / 2), turn: bodyQuaternion(pose) };
}

/** Where each placed body stands, by id: the game's positions, with `drawn` (from `Glide.land`) over those still on their way. */
export function drawnPoses(placed: PlacedThing[], drawn?: Map<string, DrawnPose>): Map<string, DrawnPose> {
  const poses = new Map<string, DrawnPose>();
  for (const { thing } of placed) {
    if (isLayoutPose(thing.pose)) poses.set(thing.id, drawn?.get(thing.id) ?? restingPose(thing.lifetime, thing.pose));
  }
  return poses;
}

const matrixOf = (pose: DrawnPose) => new THREE.Matrix4().compose(pose.at, pose.turn, new THREE.Vector3(1, 1, 1));

interface Moving {
  id: string;
  from: DrawnPose;
  to: DrawnPose;
  duration: number;
  now: DrawnPose;
}

export interface Glide {
  /** Draws every body where it is at `time`; true asks for another frame. */
  step(time: number): boolean;
  /** Puts every body still on its way at its end, and returns where each was drawn. */
  land(): Map<string, DrawnPose>;
}

/**
 * Starts the bodies of `placed` that `before` drew elsewhere on their way, or null when none moved. A body is drawn at
 * its new place at once when it was not drawn before, is another lifetime, or went farther than `GLIDE_FARTHEST_M`.
 * `moved` hears each change of a body's place, for what is drawn over it (the selection's brackets).
 */
export function glideBodies(
  room: RoomScene,
  before: Map<string, DrawnPose>,
  placed: PlacedThing[],
  options: { peopleOnly?: boolean; moved?: (id: string, delta: THREE.Matrix4) => void } = {},
): Glide | null {
  const moving = new Map<string, Moving>();
  for (const { thing } of placed) {
    const from = before.get(thing.id);
    if (!from || !isLayoutPose(thing.pose) || from.lifetime !== thing.lifetime || !room.things.has(thing.id)) continue;
    if (options.peopleOnly && !isPerson(thing)) continue;
    const to = restingPose(thing.lifetime, thing.pose);
    const distance = from.at.distanceTo(to.at);
    const turned = from.turn.angleTo(to.turn) > 1e-4;
    if (distance > GLIDE_FARTHEST_M || (distance < 1e-3 && !turned)) continue;
    const walk = distance < 1e-3 ? 0
      : Math.min(MAX_TWEEN_DURATION_MS, Math.max(MIN_TWEEN_DURATION_MS, (distance / DEFAULT_TWEEN_SPEED) * 1000));
    moving.set(thing.id, { id: thing.id, from, to, duration: Math.max(walk, turned ? TURN_MS : 0), now: to });
  }
  if (!moving.size) return null;

  const draw = (body: Moving, pose: DrawnPose) => {
    const group = room.things.get(body.id);
    if (!group) return;
    const delta = matrixOf(pose).multiply(matrixOf(body.now).invert());
    body.now = pose;
    group.applyMatrix4(delta);
    group.updateMatrixWorld(true);
    moveThingLights(room.root, body.id, delta);
    for (const point of room.heads.get(body.id) ?? []) point.applyMatrix4(delta);
    for (const point of room.labelPoints.get(body.id) ?? []) point.applyMatrix4(delta);
    options.moved?.(body.id, delta);
  };
  for (const body of moving.values()) draw(body, body.from);

  let start: number | undefined;
  return {
    step(time) {
      start ??= time;
      for (const body of moving.values()) {
        const elapsed = time - start;
        if (elapsed >= body.duration) {
          draw(body, body.to);
          moving.delete(body.id);
          continue;
        }
        draw(body, {
          lifetime: body.to.lifetime,
          at: body.from.at.clone().lerp(body.to.at, elapsed / body.duration),
          turn: body.from.turn.clone().slerp(body.to.turn, Math.min(1, elapsed / TURN_MS)),
        });
      }
      return moving.size > 0;
    },
    land() {
      const drawn = new Map<string, DrawnPose>();
      for (const body of moving.values()) {
        drawn.set(body.id, body.now);
        draw(body, body.to);
      }
      moving.clear();
      return drawn;
    },
  };
}
