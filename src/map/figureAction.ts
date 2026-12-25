import * as THREE from "three";
import type { ActionMotion, LayoutHeld, LayoutVector, RoomAction } from "../gmcp/Room";
import { type BodyFrames, frameEnd } from "./bodyFrames";
import type { FigureLimb, LimbRange } from "./figureMesh";

/**
 * Moves a drawn figure as its person acts (Room.Action). The game says where each part goes and when, fitted to the
 * body; this bends the joints of the body frames the game sent to get there, and what is worn or held on a limb goes
 * with it. The figure returns to rest at the end. An action sent without a movement moves nothing.
 *
 * A movement marked `moving` is a gait: it goes on under whatever else the person does, while they travel.
 */

/** How long a momentary action is shown, milliseconds, and how long the figure takes to and from its rest. */
export const MOMENT_MS = 1600;
export const EASE_MS = 200;

const about = (at: THREE.Vector3, axis: THREE.Vector3, angle: number) => new THREE.Matrix4()
  .makeTranslation(at.x, at.y, at.z)
  .multiply(new THREE.Matrix4().makeRotationAxis(axis, angle))
  .multiply(new THREE.Matrix4().makeTranslation(-at.x, -at.y, -at.z));

/**
 * Where a movement has a part `t` seconds in, from each key to the next and from the last to the first. It comes to
 * rest at each key, or with `flow` passes through it at the speed the keys either side of it give.
 */
export function partAt(keys: ActionMotion["parts"][number]["keys"], period: number, t: number, flow = false): LayoutVector {
  if (keys.length === 1 || period <= 0) return keys[0][1];
  const at = (t % period) / period;
  let next = keys.findIndex(([share]) => share > at);
  if (next < 0) next = keys.length;
  const [fromShare, from] = next ? keys[next - 1] : keys[keys.length - 1];
  const [toShare, to] = keys[next % keys.length];
  const span = (toShare - fromShare + 1) % 1 || 1;
  const u = ((at - fromShare + 1) % 1) / span;
  const s = THREE.MathUtils.smoothstep(u, 0, 1);
  const still = [0, 1, 2].map((i) => from[i] + (to[i] - from[i]) * s) as LayoutVector;
  if (!flow || keys.length < 3) return still;
  // A cubic Hermite curve: the resting one above, and each key's speed over the span.
  const [beforeShare, before] = keys[(next - 2 + 2 * keys.length) % keys.length];
  const [afterShare, after] = keys[(next + 1) % keys.length];
  const leave = span / (((toShare - beforeShare + 1) % 1) || 1);
  const arrive = span / (((afterShare - fromShare + 1) % 1) || 1);
  return still.map((value, i) => value + u * (1 - u) ** 2 * (to[i] - before[i]) * leave - u * u * (1 - u) * (after[i] - from[i]) * arrive) as LayoutVector;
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

/** A leg bent so its ankle comes to `goal`, or as near as it reaches; the knee bends the way it does at rest, or forward, or out to the side on the front. */
function step(frames: BodyFrames, side: "right" | "left", goal: THREE.Vector3) {
  const hip = frameEnd(frames[`${side}_thigh`]);
  const knee = frames[`${side}_thigh`].origin;
  const ankle = frames[`${side}_shin`].origin;
  const upper = hip.distanceTo(knee);
  const lower = knee.distanceTo(ankle);
  const toGoal = goal.clone().sub(hip);
  // No straighter than at rest or a hair short of straight, so the knee has a side to bend to.
  const far = THREE.MathUtils.clamp(toGoal.length(), Math.abs(upper - lower) + 1e-3, Math.max(hip.distanceTo(ankle), (upper + lower) * 0.9995));
  if (toGoal.lengthSq() < 1e-9) toGoal.copy(ankle).sub(hip);
  toGoal.normalize();
  const line = ankle.clone().sub(hip).normalize();
  const out = knee.clone().sub(hip);
  const pole = out.addScaledVector(line, -out.dot(line));
  if (frames.torso.y.z > 0.5) pole.addScaledVector(frames.torso.x, (side === "left" ? 0.05 : -0.05) * upper);
  else pole.addScaledVector(frames.torso.y, -0.05 * upper);
  pole.addScaledVector(toGoal, -pole.dot(toGoal));
  if (pole.lengthSq() < 1e-9) pole.copy(frames.torso.z).addScaledVector(toGoal, -frames.torso.z.dot(toGoal));
  pole.normalize();
  const along = (upper * upper + far * far - lower * lower) / (2 * far);
  const newKnee = hip.clone().addScaledVector(toGoal, along).addScaledVector(pole, Math.sqrt(Math.max(0, upper * upper - along * along)));
  const newAnkle = hip.clone().addScaledVector(toGoal, far);
  const turn = (was: THREE.Vector3, now: THREE.Vector3) => new THREE.Quaternion().setFromUnitVectors(was.normalize(), now.normalize());
  const placed = (q: THREE.Quaternion, joint: THREE.Vector3, now: THREE.Vector3) =>
    new THREE.Matrix4().makeTranslation(now.x, now.y, now.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q))
      .multiply(new THREE.Matrix4().makeTranslation(-joint.x, -joint.y, -joint.z));
  const shin = turn(ankle.clone().sub(knee), newAnkle.clone().sub(newKnee));
  // Planted, the sole keeps to the floor; lifted, it goes with the shin.
  const lifted = THREE.MathUtils.smoothstep(newAnkle.z - ankle.z, 0, 0.12 * (upper + lower));
  return {
    thigh: placed(turn(knee.clone().sub(hip), newKnee.clone().sub(hip)), hip, hip),
    shin: placed(shin, knee, newKnee),
    foot: placed(new THREE.Quaternion().slerp(shin, lifted), ankle, newAnkle),
  };
}

/** A movement `t` seconds in; `ease` is how much of the way there it is from what is under it, 0 to 1. */
export interface MotionLayer { motion: ActionMotion; t: number; ease: number }

/** Where the parts are from rest with each movement laid over the ones before it. */
function partsAt(frames: BodyFrames, layers: readonly MotionLayer[]): Map<string, LayoutVector> {
  const parts = new Map<string, LayoutVector>();
  const wire = ({ x, y, z }: THREE.Vector3): LayoutVector => [-x, -y, z];
  const restOf = (part: string): LayoutVector => {
    const side = part.startsWith("left") ? "left" : "right";
    if (part.endsWith("_hand")) return wire(frames[`${side}_hand`].origin.clone().add(frameEnd(frames[`${side}_hand`])).multiplyScalar(0.5));
    if (part.endsWith("_foot")) return wire(frames[`${side}_shin`].origin);
    return [0, 0, 0];
  };
  for (const { motion, t, ease } of layers) {
    for (const { part, keys } of motion.parts) {
      const goal = partAt(keys, motion.period, t, Boolean(motion.flow));
      const from = parts.get(part) ?? restOf(part);
      parts.set(part, [0, 1, 2].map((i) => from[i] + (goal[i] - from[i]) * ease) as LayoutVector);
    }
  }
  return parts;
}

/**
 * Where each limb goes from rest, in the figure's own frame, with the movements laid one over another in order. The
 * body frame on the wire is the figure's turned half round (`bodyFrames.ts`).
 */
export function limbMatrices(frames: BodyFrames, layers: readonly MotionLayer[]): Record<FigureLimb, THREE.Matrix4> {
  const sent = partsAt(frames, layers);
  const { x: left, y: back, z: up } = frames.torso;
  const bend = (at: THREE.Vector3, [forward, turn, tilt]: LayoutVector) =>
    about(at, up, turn).multiply(about(at, back, tilt)).multiply(about(at, left, forward));
  const rest: LayoutVector = [0, 0, 0];
  // The whole figure: leaned about the hips, then shifted. The feet are sent where they go on the floor all the same,
  // unless the figure is off its feet: leaned as a whole (`body`), it takes them along.
  const [shiftLeft, shiftBack, shiftUp] = sent.get("hips") ?? rest;
  const shift = new THREE.Vector3(-shiftLeft, -shiftBack, shiftUp);
  const hips = frameEnd(frames.left_thigh).add(frameEnd(frames.right_thigh)).multiplyScalar(0.5);
  const lean = bend(hips, sent.get("body") ?? rest);
  const whole = new THREE.Matrix4().makeTranslation(shift.x, shift.y, shift.z).multiply(lean);
  const unshift = shift.clone().applyQuaternion(new THREE.Quaternion().setFromRotationMatrix(lean).invert());
  const leg = (side: "right" | "left") => {
    const place = sent.get(`${side}_foot`);
    const carried = sent.has("body");
    if (!place && (carried || shift.lengthSq() === 0)) return { thigh: whole, shin: whole, foot: whole };
    const goal = place ? new THREE.Vector3(-place[0], -place[1], place[2]) : frames[`${side}_shin`].origin.clone();
    const { thigh, shin, foot } = step(frames, side, carried ? goal : goal.sub(unshift));
    return { thigh: whole.clone().multiply(thigh), shin: whole.clone().multiply(shin), foot: whole.clone().multiply(foot) };
  };
  const trunk = whole.clone().multiply(bend(frames.torso.origin, sent.get("torso") ?? rest));
  const head = trunk.clone().multiply(bend(frames.head.origin, sent.get("head") ?? rest));
  const arm = (side: "right" | "left") => {
    const place = sent.get(`${side}_hand`);
    if (!place) return { upper: trunk, fore: trunk };
    const { upper, fore } = reach(frames, side, new THREE.Vector3(-place[0], -place[1], place[2]));
    return { upper: trunk.clone().multiply(upper), fore: trunk.clone().multiply(fore) };
  };
  const right = arm("right");
  const other = arm("left");
  const rightLeg = leg("right");
  const leftLeg = leg("left");
  return {
    still: whole, trunk, head,
    right_thigh: rightLeg.thigh, right_shin: rightLeg.shin, right_foot: rightLeg.foot,
    left_thigh: leftLeg.thigh, left_shin: leftLeg.shin, left_foot: leftLeg.foot,
    right_upper_arm: right.upper, right_forearm: right.fore, right_hand: right.fore,
    left_upper_arm: other.upper, left_forearm: other.fore, left_hand: other.fore,
  };
}

/** Draws a tool in a figure's hand and returns its meshes, children of the figure marked as `Builder.hold` marks them. */
export type HoldTool = (figure: THREE.Object3D, tool: LayoutHeld) => THREE.Mesh[];

/**
 * How far a tool in `hand` turns from where the hand carries it, about the middle of the hand, to point as sent.
 * `toward` is the way it points at rest.
 */
function toolTurn(frames: BodyFrames, at: Record<FigureLimb, THREE.Matrix4>, hand: "right_hand" | "left_hand", toward: THREE.Vector3, sent: LayoutVector, ease: number): THREE.Matrix4 {
  const palm = frames[hand].origin.clone().add(frameEnd(frames[hand])).multiplyScalar(0.5).applyMatrix4(at[hand]);
  const now = toward.clone().transformDirection(at[hand]);
  const want = new THREE.Vector3(-sent[0], -sent[1], sent[2]).transformDirection(at.trunk);
  const turn = new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(now, want), ease);
  return new THREE.Matrix4().makeTranslation(palm.x, palm.y, palm.z)
    .multiply(new THREE.Matrix4().makeRotationFromQuaternion(turn))
    .multiply(new THREE.Matrix4().makeTranslation(-palm.x, -palm.y, -palm.z));
}

/** A figure taken off its shared geometry while it moves, with what it works with in its hand. */
export class MovingFigure {
  private readonly rest: THREE.BufferGeometry;
  private readonly worn: Array<{ mesh: THREE.Object3D; limb: FigureLimb; matrix: THREE.Matrix4 }>;

  /** Drawn only for this action, and freed after it. */
  private readonly brought: THREE.Mesh[] = [];
  /** Out of sight while the tool is in the hand: the tool where it lay, and anything else in that hand. */
  private readonly hidden: THREE.Object3D[];

  private constructor(private readonly mesh: THREE.Mesh, private readonly frames: BodyFrames, private readonly limbs: LimbRange[],
    private readonly tool?: LayoutHeld, hold?: HoldTool, lying?: THREE.Object3D) {
    const hand = tool?.hand === "off" ? "left_hand" : "right_hand";
    if (tool && hold && !mesh.children.some((child) => child.userData.heldId === tool.id)) this.brought = hold(mesh, tool);
    const others = mesh.children.filter((child) => child.userData.heldId && child.userData.heldId !== tool?.id && child.userData.limb === hand);
    this.hidden = tool ? [...others, ...(lying ? [lying] : [])].filter((object) => object.visible) : [];
    for (const object of this.hidden) object.visible = false;
    this.rest = mesh.geometry;
    mesh.geometry = this.rest.clone();
    this.worn = mesh.children.filter((child) => child.userData.limb)
      .map((child) => ({ mesh: child, limb: child.userData.limb as FigureLimb, matrix: child.matrix.clone() }));
  }

  /** The figure in a person's group, ready to move; undefined for a body without the human skeleton. */
  static of(group: THREE.Object3D, tool?: LayoutHeld, hold?: HoldTool, lying?: THREE.Object3D): MovingFigure | undefined {
    const mesh = group.children.find((child): child is THREE.Mesh => child instanceof THREE.Mesh && Boolean(child.userData.frames));
    const limbs = mesh?.geometry.userData.limbs as LimbRange[] | undefined;
    return mesh && limbs?.length ? new MovingFigure(mesh, mesh.userData.frames as BodyFrames, limbs, tool, hold, lying) : undefined;
  }

  /** The figure with the movements laid one over another; the last is the one the tool is for. */
  pose(layers: readonly MotionLayer[]): void {
    const at = limbMatrices(this.frames, layers);
    const from = { position: this.rest.getAttribute("position"), normal: this.rest.getAttribute("normal") };
    const to = { position: this.mesh.geometry.getAttribute("position"), normal: this.mesh.geometry.getAttribute("normal") };
    const v = new THREE.Vector3();
    for (const { limb, start, count } of this.limbs) {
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
    const { motion, t, ease } = layers[layers.length - 1];
    const points = this.tool && motion.parts.find((part) => part.part === "tool");
    for (const { mesh, limb, matrix } of this.worn) {
      mesh.matrix.multiplyMatrices(at[limb], matrix);
      if (points && mesh.userData.heldId === this.tool?.id && (limb === "right_hand" || limb === "left_hand")) {
        mesh.matrix.premultiply(toolTurn(this.frames, at, limb, mesh.userData.toward, partAt(points.keys, motion.period, t), ease));
      }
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
    for (const object of this.hidden) object.visible = true;
    for (const mesh of this.brought) {
      mesh.removeFromParent();
      if (!mesh.userData.keptGeometry) mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    }
  }
}

/**
 * One movement of a person's. `start` and `end`, milliseconds in the frames' own time, are known from the first frame
 * drawn of it. `level` is how far it has come in, 0 to 1, beginning at `from`.
 */
interface Acting { motion: ActionMotion; tool?: LayoutHeld; duration: number; from: number; level: number; start?: number; end?: number; stopped?: boolean }

/** What a person is doing: the gait they travel by, and what they do over it. */
interface Person { gait?: Acting; act?: Acting; figure?: MovingFigure }

/** How somebody was found after the scene changed: where they were, somewhere else in the room, or not as they were. */
export type Found = "put" | "moved" | "gone";

/** Everyone in the drawn room who is doing something. */
export class FigureActions {
  private readonly people = new Map<string, Person>();
  /** What is drawn in the room, by id, as last told. */
  private things = new Map<string, THREE.Object3D>();

  /** `hold` draws a tool in a hand; without it none is drawn. */
  constructor(private readonly hold?: HoldTool) {}

  /**
   * Begins an action, in place of the person's last one. A gait takes the place of the last gait and goes on under the
   * action. One sent without a movement changes nothing, but for a journey's end (`travel`), which ends the gait.
   */
  begin(action: RoomAction, things: Map<string, THREE.Object3D>): void {
    this.things = things;
    const { motion, tool } = action;
    const person = this.people.get(action.id) ?? {};
    if (!motion) {
      if (action.action === "travel" && person.gait) person.gait.stopped = true;
      return;
    }
    // From one gait to the next the legs do not stop. A gait comes to rest once the journey is over, an action by its end.
    const from = (motion.moving && person.gait?.level) || 0;
    const duration = motion.moving ? action.seconds * 1000 + EASE_MS : Math.max(MOMENT_MS, action.seconds * 1000);
    const acting: Acting = { motion, tool, duration, from, level: from };
    if (motion.moving) {
      person.gait = acting;
    } else {
      person.act = acting;
      person.figure?.release();
      person.figure = undefined;
    }
    person.figure ??= this.figure(action.id, person);
    if (person.figure) this.people.set(action.id, person);
    else this.people.delete(action.id);
  }

  private figure(id: string, { act }: Person): MovingFigure | undefined {
    const group = this.things.get(id);
    return group && MovingFigure.of(group, act?.tool, this.hold, act?.tool && this.things.get(act.tool.id));
  }

  end(id: string): void {
    this.people.get(id)?.figure?.release();
    this.people.delete(id);
  }

  /** Puts every figure at rest before the scene is changed; `resume` goes on with those it finds. */
  pause(): void {
    for (const person of this.people.values()) {
      person.figure?.release();
      person.figure = undefined;
    }
  }

  /** Goes on after a pause. Whoever has moved has left the work they were at, but takes their gait and a moment's gesture along. */
  resume(things: Map<string, THREE.Object3D>, found: (id: string) => Found): void {
    this.things = things;
    for (const [id, person] of this.people) {
      const how = found(id);
      if (how === "moved" && person.act && person.act.duration > MOMENT_MS) person.act = undefined;
      if (how !== "gone" && (person.gait || person.act)) person.figure = this.figure(id, person);
      if (!person.figure) this.people.delete(id);
    }
  }

  /** Draws everyone as they are at `time`; true asks for another frame. */
  step(time: number): boolean {
    for (const [id, person] of this.people) {
      const layers: MotionLayer[] = [];
      for (const which of ["gait", "act"] as const) {
        const acting = person[which];
        if (!acting) continue;
        acting.start ??= time;
        acting.end ??= acting.start + acting.duration;
        if (acting.stopped) {
          acting.end = Math.min(acting.end, time + acting.level * EASE_MS);
          acting.stopped = false;
        }
        acting.level = Math.min(1, acting.from + (time - acting.start) / EASE_MS, (acting.end - time) / EASE_MS);
        if (time >= acting.end) {
          person[which] = undefined;
          if (which === "act" && person.gait) {
            // The tool goes with the work it was for.
            person.figure?.release();
            person.figure = this.figure(id, person);
          }
          continue;
        }
        const { motion } = acting;
        layers.push({ motion, t: (time - acting.start) / 1000 + (motion.start ?? 0) * motion.period, ease: THREE.MathUtils.smoothstep(acting.level, 0, 1) });
      }
      if (layers.length) person.figure?.pose(layers);
      else this.end(id);
    }
    return this.people.size > 0;
  }

  get size(): number {
    return this.people.size;
  }
}
