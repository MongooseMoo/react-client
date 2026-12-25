import * as THREE from "three";
import type { RoomAction } from "../gmcp/Room";
import { type BodyFrames, frameEnd } from "./bodyFrames";
import type { FigureLimb, LimbRange } from "./figureMesh";

/**
 * Moves a drawn figure as its person acts (Room.Action): arms, head and upper body turn about the joints of the body
 * frames the game sent, and what is worn or held on a limb goes with it. The figure returns to rest at the end.
 */

/** Joint turns, radians. Arms: raised forward, raised out to the side, bent at the elbow. */
interface Joints {
  rightUp?: number; rightOut?: number; rightBend?: number;
  leftUp?: number; leftOut?: number; leftBend?: number;
  /** The upper body bent forward at the waist, the head bent forward, and the head turned to its left. */
  lean?: number; nod?: number; look?: number;
}

/** A motion: the joints `t` seconds in. */
type Motion = (t: number) => Joints;

const wave = (t: number, hz: number) => Math.sin(2 * Math.PI * hz * t);

/** Raised slowly, brought down fast: 1 at the top, 0 at the strike, a stroke every `period` seconds. */
const stroke = (t: number, period: number) => {
  const at = (t % period) / period;
  return at < 0.7 ? Math.sin((at / 0.7) * (Math.PI / 2)) : 1 - (at - 0.7) / 0.3;
};

export const MOTIONS = {
  wave: (t) => ({ rightOut: 2.4 + 0.25 * wave(t, 2), rightBend: 0.4 }),
  bow: () => ({ lean: 0.8, nod: 0.3 }),
  nod: (t) => ({ nod: 0.18 + 0.18 * wave(t, 1.6) }),
  shake: (t) => ({ look: 0.45 * wave(t, 1.6) }),
  point: () => ({ rightUp: 1.5 }),
  salute: () => ({ rightUp: 0.5, rightOut: 1.3, rightBend: 2.2 }),
  clap: (t) => ({ rightUp: 0.7, leftUp: 0.7, rightBend: 0.9, leftBend: 0.9, rightOut: -0.12 + 0.12 * wave(t, 3), leftOut: -0.12 + 0.12 * wave(t, 3) }),
  cheer: (t) => ({ rightOut: 2.6 + 0.2 * wave(t, 2), leftOut: 2.6 + 0.2 * wave(t, 2) }),
  shrug: () => ({ rightOut: 0.35, leftOut: 0.35, rightBend: 1.1, leftBend: 1.1, nod: 0.1 }),
  /** Any other gesture: the head alone, so nothing is claimed that was not said. */
  slight: (t) => ({ nod: 0.1 + 0.05 * wave(t, 1) }),
  cast: (t) => ({ rightUp: 1.4 + 0.1 * wave(t, 1.5), leftUp: 0.8, leftBend: 0.8, lean: 0.08 }),
  /** Both hands swing a tool from overhead: a pick, an axe. */
  swing: (t) => { const up = stroke(t, 1.4); return { rightUp: 0.8 + 1.7 * up, leftUp: 0.8 + 1.7 * up, rightBend: 0.4, leftBend: 0.4, lean: 0.35 * (1 - up) }; },
  /** One hand strikes a piece on a bench. */
  hammer: (t) => { const up = stroke(t, 0.8); return { rightUp: 0.5 + 0.9 * up, rightBend: 0.7 + 0.5 * up, leftUp: 0.5, leftBend: 0.9, nod: 0.25 }; },
  /** Back and forth along a cut. */
  saw: (t) => ({ rightUp: 0.5 + 0.3 * wave(t, 1.3), rightBend: 0.9 - 0.4 * wave(t, 1.3), leftUp: 0.5, leftBend: 0.9, nod: 0.25 }),
  /** Bent over, one hand after the other: picking, gathering, digging out by hand. */
  reach: (t) => ({ lean: 0.6, rightUp: 1 + 0.3 * wave(t, 0.8), leftUp: 1 - 0.3 * wave(t, 0.8), rightBend: 0.3, leftBend: 0.3 }),
  /** Both arms swept from side to side: a net through water. */
  sweep: (t) => ({ lean: 0.35, rightUp: 0.9, leftUp: 0.9, rightOut: 0.35 * wave(t, 0.5), leftOut: -0.35 * wave(t, 0.5) }),
  /** Hands busy in front: stirring, fitting, sewing, any other step at a station. */
  hands: (t) => ({ rightUp: 0.6 + 0.12 * wave(t, 1), rightOut: 0.12 * Math.cos(2 * Math.PI * t), rightBend: 1, leftUp: 0.45, leftBend: 1.1, nod: 0.25 }),
} satisfies Record<string, Motion>;

export type MotionName = keyof typeof MOTIONS;

const SOCIAL: Readonly<Record<string, MotionName>> = {
  wave: "wave", hail: "wave", greet: "wave", bow: "bow", curtsey: "bow", curtsy: "bow", nod: "nod", agree: "nod",
  disagree: "shake", point: "point", beckon: "point", salute: "salute", clap: "clap", applaud: "clap", cheer: "cheer", shrug: "shrug",
};
const WORK: Readonly<Record<string, MotionName>> = {
  ground_mining: "swing", felling: "swing", netting: "sweep",
  crop_harvest: "reach", fieldcraft_gather: "reach", hive_harvest: "reach", collect_product: "reach", butchering: "saw",
};
/** The step names of the MOO's `$craft.step_plans`; the rest are hands at work. */
const CRAFT: Readonly<Record<string, MotionName>> = { hammer: "hammer", cut: "saw", deburr: "saw", finish: "saw", polish: "saw" };

/** The motion that shows an action; one not known here gets its kind's plain one. */
export function motionFor(action: Pick<RoomAction, "action" | "name">): MotionName {
  if (action.action === "social") return SOCIAL[action.name] ?? "slight";
  if (action.action === "ability") return "cast";
  if (action.action === "work") return WORK[action.name] ?? "hands";
  if (action.action === "craft") return CRAFT[action.name] ?? "hands";
  return "slight";
}

/** How long a momentary action is shown, milliseconds, and how long the figure takes to and from its rest. */
export const MOMENT_MS = 1600;
export const EASE_MS = 200;

const about = (at: THREE.Vector3, axis: THREE.Vector3, angle: number) => new THREE.Matrix4()
  .makeTranslation(at.x, at.y, at.z)
  .multiply(new THREE.Matrix4().makeRotationAxis(axis, angle))
  .multiply(new THREE.Matrix4().makeTranslation(-at.x, -at.y, -at.z));

/** Where each limb goes from rest, in the figure's own frame. */
export function limbMatrices(frames: BodyFrames, joints: Joints): Record<FigureLimb, THREE.Matrix4> {
  const j = (name: keyof Joints) => joints[name] ?? 0;
  const { x: left, z: up } = frames.torso;
  const raise = left.clone().negate();
  const out = new THREE.Vector3().crossVectors(up, left).normalize();
  const trunk = about(frames.torso.origin, left, j("lean"));
  const head = trunk.clone().multiply(about(frames.head.origin, up, j("look"))).multiply(about(frames.head.origin, left, j("nod")));
  const arm = (side: "right" | "left") => {
    const upperFrame = frames[`${side}_upper_arm`];
    const shoulder = frameEnd(upperFrame);
    const outward = side === "right" ? out : out.clone().negate();
    const upper = trunk.clone().multiply(about(shoulder, outward, j(`${side}Out`))).multiply(about(shoulder, raise, j(`${side}Up`)));
    return { upper, fore: upper.clone().multiply(about(upperFrame.origin, raise, j(`${side}Bend`))) };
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

  pose(joints: Joints): void {
    const at = limbMatrices(this.frames, joints);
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

interface Acting { motion: MotionName; duration: number; start?: number; figure?: MovingFigure }

/** Everyone in the drawn room who is doing something. */
export class FigureActions {
  private readonly acting = new Map<string, Acting>();

  /** Begins an action, in place of the person's last one. */
  begin(action: RoomAction, things: Map<string, THREE.Object3D>): void {
    this.end(action.id);
    const group = things.get(action.id);
    const figure = group && MovingFigure.of(group);
    if (!figure) return;
    this.acting.set(action.id, { motion: motionFor(action), duration: Math.max(MOMENT_MS, action.seconds * 1000), figure });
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
      const joints: Joints = MOTIONS[acting.motion](elapsed / 1000);
      acting.figure?.pose(Object.fromEntries(Object.entries(joints).map(([name, angle]) => [name, angle * ease])));
    }
    return this.acting.size > 0;
  }

  get size(): number {
    return this.acting.size;
  }
}
