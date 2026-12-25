import * as THREE from "three";
import type { ActionMotion, LayoutVector, RoomAction } from "../gmcp/Room";
import { type BodyFrames, frameEnd } from "./bodyFrames";
import type { FigureLimb, LimbRange } from "./figureMesh";

/**
 * Moves a drawn figure as its person acts (Room.Action). The game says where each part goes and when, fitted to the
 * body; this bends the joints of the body frames the game sent to get there, and what is worn or held on a limb goes
 * with it. The figure returns to rest at the end. An action sent without a movement moves nothing.
 */

/** How long a momentary action is shown, milliseconds, and how long the figure takes to and from its rest. */
export const MOMENT_MS = 1600;
export const EASE_MS = 200;

const about = (at: THREE.Vector3, axis: THREE.Vector3, angle: number) => new THREE.Matrix4()
  .makeTranslation(at.x, at.y, at.z)
  .multiply(new THREE.Matrix4().makeRotationAxis(axis, angle))
  .multiply(new THREE.Matrix4().makeTranslation(-at.x, -at.y, -at.z));

/** Where a movement has a part `t` seconds in: smoothly from each key to the next, and from the last to the first. */
export function partAt(keys: ActionMotion["parts"][number]["keys"], period: number, t: number): LayoutVector {
  if (keys.length === 1 || period <= 0) return keys[0][1];
  const at = (t % period) / period;
  let next = keys.findIndex(([share]) => share > at);
  if (next < 0) next = keys.length;
  const [fromShare, from] = next ? keys[next - 1] : keys[keys.length - 1];
  const [toShare, to] = keys[next % keys.length];
  const span = (toShare - fromShare + 1) % 1 || 1;
  const s = THREE.MathUtils.smoothstep(((at - fromShare + 1) % 1) / span, 0, 1);
  return [0, 1, 2].map((i) => from[i] + (to[i] - from[i]) * s) as LayoutVector;
}

const turnTo = (at: THREE.Vector3, from: THREE.Vector3, to: THREE.Vector3) => new THREE.Matrix4()
  .makeTranslation(to.x, to.y, to.z)
  .multiply(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(from.clone().normalize(), at.clone().normalize())));

/** An arm bent so the middle of its hand comes to `goal`, or as near as it reaches; the elbow hangs down and outward. */
function reach(frames: BodyFrames, side: "right" | "left", goal: THREE.Vector3) {
  const shoulder = frameEnd(frames[`${side}_upper_arm`]);
  const elbow = frames[`${side}_upper_arm`].origin;
  const palm = frames[`${side}_hand`].origin.clone().add(frameEnd(frames[`${side}_hand`])).multiplyScalar(0.5);
  const upper = shoulder.distanceTo(elbow);
  const lower = elbow.distanceTo(palm);
  const toGoal = goal.clone().sub(shoulder);
  const far = THREE.MathUtils.clamp(toGoal.length(), Math.abs(upper - lower) + 1e-3, upper + lower - 1e-3);
  if (toGoal.lengthSq() < 1e-9) toGoal.copy(frames.torso.y).negate();
  toGoal.normalize();
  const { x: left, z: up } = frames.torso;
  const pole = up.clone().negate().addScaledVector(left, side === "left" ? 0.5 : -0.5);
  pole.addScaledVector(toGoal, -pole.dot(toGoal));
  // Straight down the pole's own line there is no way out to bend: the elbow goes back, as at rest.
  if (pole.lengthSq() < 1e-6) pole.copy(frames.torso.y).addScaledVector(toGoal, -frames.torso.y.dot(toGoal));
  pole.normalize();
  const along = (upper * upper + far * far - lower * lower) / (2 * far);
  const newElbow = shoulder.clone().addScaledVector(toGoal, along).addScaledVector(pole, Math.sqrt(Math.max(0, upper * upper - along * along)));
  const hand = shoulder.clone().addScaledVector(toGoal, far);
  const placed = (joint: THREE.Vector3, was: THREE.Vector3, now: THREE.Vector3, to: THREE.Vector3) =>
    turnTo(to.clone().sub(now), was.clone().sub(joint), now).multiply(new THREE.Matrix4().makeTranslation(-joint.x, -joint.y, -joint.z));
  return { upper: placed(shoulder, elbow, shoulder, newElbow), fore: placed(elbow, palm, newElbow, hand) };
}

/**
 * Where each limb goes from rest, in the figure's own frame, `t` seconds into a movement. `ease` is how much of the way
 * there it is, 0 at rest to 1. The body frame on the wire is the figure's turned half round (`bodyFrames.ts`).
 */
export function limbMatrices(frames: BodyFrames, motion: ActionMotion, t: number, ease = 1): Record<FigureLimb, THREE.Matrix4> {
  const sent = new Map(motion.parts.map((part) => [part.part, partAt(part.keys, motion.period, t)]));
  const { x: left, y: back, z: up } = frames.torso;
  const bend = (at: THREE.Vector3, [forward, turn, tilt]: LayoutVector) =>
    about(at, up, turn * ease).multiply(about(at, back, tilt * ease)).multiply(about(at, left, forward * ease));
  const rest: LayoutVector = [0, 0, 0];
  const trunk = bend(frames.torso.origin, sent.get("torso") ?? rest);
  const head = trunk.clone().multiply(bend(frames.head.origin, sent.get("head") ?? rest));
  const arm = (side: "right" | "left") => {
    const place = sent.get(`${side}_hand`);
    if (!place) return { upper: trunk, fore: trunk };
    const hand = frames[`${side}_hand`];
    const palm = hand.origin.clone().add(frameEnd(hand)).multiplyScalar(0.5);
    const { upper, fore } = reach(frames, side, palm.lerp(new THREE.Vector3(-place[0], -place[1], place[2]), ease));
    return { upper: trunk.clone().multiply(upper), fore: trunk.clone().multiply(fore) };
  };
  const right = arm("right");
  const other = arm("left");
  return {
    still: new THREE.Matrix4(), trunk, head,
    right_upper_arm: right.upper, right_forearm: right.fore, right_hand: right.fore,
    left_upper_arm: other.upper, left_forearm: other.fore, left_hand: other.fore,
  };
}

/** A figure taken off its shared geometry while it moves. */
export class MovingFigure {
  private readonly rest: THREE.BufferGeometry;
  private readonly worn: Array<{ mesh: THREE.Object3D; limb: FigureLimb; matrix: THREE.Matrix4 }>;

  private constructor(private readonly mesh: THREE.Mesh, private readonly frames: BodyFrames, private readonly limbs: LimbRange[]) {
    this.rest = mesh.geometry;
    mesh.geometry = this.rest.clone();
    this.worn = mesh.children.filter((child) => child.userData.limb)
      .map((child) => ({ mesh: child, limb: child.userData.limb as FigureLimb, matrix: child.matrix.clone() }));
  }

  /** The figure in a person's group, ready to move; undefined for a body without the human skeleton. */
  static of(group: THREE.Object3D): MovingFigure | undefined {
    const mesh = group.children.find((child): child is THREE.Mesh => child instanceof THREE.Mesh && Boolean(child.userData.frames));
    const limbs = mesh?.geometry.userData.limbs as LimbRange[] | undefined;
    return mesh && limbs?.length ? new MovingFigure(mesh, mesh.userData.frames as BodyFrames, limbs) : undefined;
  }

  pose(motion: ActionMotion, t: number, ease: number): void {
    const at = limbMatrices(this.frames, motion, t, ease);
    const from = { position: this.rest.getAttribute("position"), normal: this.rest.getAttribute("normal") };
    const to = { position: this.mesh.geometry.getAttribute("position"), normal: this.mesh.geometry.getAttribute("normal") };
    const v = new THREE.Vector3();
    for (const { limb, start, count } of this.limbs) {
      if (limb === "still") continue;
      const matrix = at[limb];
      for (let i = start; i < start + count; i++) {
        v.fromBufferAttribute(from.position, i).applyMatrix4(matrix);
        to.position.setXYZ(i, v.x, v.y, v.z);
        v.fromBufferAttribute(from.normal, i).transformDirection(matrix);
        to.normal.setXYZ(i, v.x, v.y, v.z);
      }
    }
    to.position.needsUpdate = true;
    to.normal.needsUpdate = true;
    // A raised arm reaches outside the resting figure's bounds, which decide whether it is drawn at all.
    this.mesh.geometry.computeBoundingSphere();
    this.mesh.geometry.boundingBox = null;
    for (const { mesh, limb, matrix } of this.worn) {
      mesh.matrix.multiplyMatrices(at[limb], matrix);
      mesh.updateMatrixWorld(true);
    }
  }

  /** Puts the figure back on its shared geometry, at rest. */
  release(): void {
    this.mesh.geometry.dispose();
    this.mesh.geometry = this.rest;
    for (const { mesh, matrix } of this.worn) {
      mesh.matrix.copy(matrix);
      mesh.updateMatrixWorld(true);
    }
  }
}

interface Acting { motion: ActionMotion; duration: number; start?: number; figure?: MovingFigure }

/** Everyone in the drawn room who is doing something. */
export class FigureActions {
  private readonly acting = new Map<string, Acting>();

  /** Begins an action, in place of the person's last one; one sent without a movement changes nothing. */
  begin(action: RoomAction, things: Map<string, THREE.Object3D>): void {
    if (!action.motion) return;
    this.end(action.id);
    const group = things.get(action.id);
    const figure = group && MovingFigure.of(group);
    if (!figure) return;
    this.acting.set(action.id, { motion: action.motion, duration: Math.max(MOMENT_MS, action.seconds * 1000), figure });
  }

  end(id: string): void {
    this.acting.get(id)?.figure?.release();
    this.acting.delete(id);
  }

  /** Puts every figure at rest before the scene is changed; `resume` goes on with those `still` there and unmoved. */
  pause(): void {
    for (const acting of this.acting.values()) {
      acting.figure?.release();
      acting.figure = undefined;
    }
  }

  resume(things: Map<string, THREE.Object3D>, still: (id: string) => boolean): void {
    for (const [id, acting] of this.acting) {
      const group = still(id) ? things.get(id) : undefined;
      acting.figure = group && MovingFigure.of(group);
      if (!acting.figure) this.acting.delete(id);
    }
  }

  /** Draws everyone as they are at `time`; true asks for another frame. */
  step(time: number): boolean {
    for (const [id, acting] of this.acting) {
      acting.start ??= time;
      const elapsed = time - acting.start;
      if (elapsed >= acting.duration) {
        this.end(id);
        continue;
      }
      const ease = THREE.MathUtils.smoothstep(Math.min(elapsed, acting.duration - elapsed), 0, EASE_MS);
      acting.figure?.pose(acting.motion, elapsed / 1000, ease);
    }
    return this.acting.size > 0;
  }

  get size(): number {
    return this.acting.size;
  }
}
