import * as THREE from "three";
import type { FigureParams } from "../avatar/figure";
import { FRAME_NAMES, type FrameName, type LayoutFormPart, type LayoutVector } from "../gmcp/Room";

/**
 * Body frames: one box per segment of a person's figure, where the game puts it (docs/room-layout.md, "A person's
 * body form"). The MOO owns them: a person's body form sends one part per frame, and a dress stand sends its neutral
 * figure's (`sentFrames` reads either). `figureParts` and `humanoidParts` draw from them, and worn and held things are
 * placed in them.
 *
 * Everything here is in the figure's own frame, the frame `figureParts` builds in: origin on the floor between the
 * feet, facing +y, z up, the wearer's right +x. (The person's body frame on the wire faces -y with the wearer's left
 * +x: the figure is the body frame turned half round, so the axes below, the wearer's left and back, are the same
 * directions in both.)
 *
 * A frame is a box: `origin` its lower end, unit axes `x` (the wearer's left), `y` (backward) and `z` (along the
 * segment from its lower joint to its upper one; the foot's up from the sole, the hand's from the fingertips up to the
 * wrist), and `size` its width (along x), depth (y) and length (z), metres. A point (u, v, t) in frame units sits at
 * origin + u*size.x*x + v*size.y*y + t*size.z*z; u and v run -0.5 to 0.5 across the segment, t 0 to 1 along it.
 */
export interface BodyFrame {
  origin: THREE.Vector3;
  x: THREE.Vector3;
  y: THREE.Vector3;
  z: THREE.Vector3;
  size: THREE.Vector3;
}

export type BodyFrames = Record<FrameName, BodyFrame>;

/** A figure's frames as it is built (before a reclining figure is laid down) and, reclining, how it is laid down. */
export interface FigureFrames {
  frames: BodyFrames;
  /** On the back: how high it lies. */
  reclineLift?: number;
  /** On the front, on all fours or seated behind the spot: the elements of the matrix that takes the trunk, built upright over the spot, to where the game has it. */
  lay?: number[];
}

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** The upper end of a frame: origin + length along z. */
export const frameEnd = (f: BodyFrame): THREE.Vector3 => f.origin.clone().addScaledVector(f.z, f.size.z);

/**
 * How a reclining figure is laid down from as it is built. On its front or on all fours by its own `lay`; else on the
 * back: head toward -y, face up, centred on the spot, the hips `reclineLift` above the floor (the MOO rests the lowest
 * part on the floor; 0.13 of the height in 1.75 m without one).
 */
export function reclineMatrix(p: Pick<FigureParams, "height" | "reclineLift" | "lay">): THREE.Matrix4 {
  if (p.lay) return new THREE.Matrix4().fromArray(p.lay);
  const lift = p.reclineLift ?? 0.13 * (p.height / 1.75);
  return new THREE.Matrix4().makeTranslation(0, p.height / 2, lift).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
}

/** The part of a person's body form that is a frame: the head's skull and the torso's trunk; the rest are the frame's own role. */
const FRAME_PART_ROLE: Partial<Record<FrameName, string>> = { head: "head/skull", torso: "torso/trunk" };

/** The part of `parts` that is the body frame `name`. */
export const framePart = (parts: readonly LayoutFormPart[], name: FrameName): LayoutFormPart | undefined =>
  parts.find((part) => part.role === (FRAME_PART_ROLE[name] ?? name)) ?? parts.find((part) => part.role === name);

/**
 * A figure's body frames from the parts the MOO sends for them (a person's body form, or a stand's `frames`): one
 * part per frame (role the frame's name, or the head's skull and the torso's trunk), `center` and `size` in metres
 * from the centre of a box `boxHeight` tall standing on the floor, unit `basis` columns, in the body frame (front -y,
 * the wearer's left +x), in the figure's posture. Returns the frames as the figure is built (before a reclining figure
 * is laid down) and, reclining, what `reclineMatrix` lays it down with; undefined unless every frame is sent.
 * `height` is the figure's standing height.
 */
export function sentFrames(
  parts: readonly LayoutFormPart[] | undefined,
  boxHeight: number,
  height: number,
  posture: FigureParams["posture"],
): FigureFrames | undefined {
  if (!parts?.length) return undefined;
  // The body frame turned half round into the figure's own frame, on the box's floor.
  const turn = (a: LayoutVector, lift = 0) => v(-a[0], -a[1], a[2] + lift);
  const frames = {} as BodyFrames;
  for (const name of FRAME_NAMES) {
    const part = framePart(parts, name);
    if (!part?.basis) return undefined;
    const [x, y, z] = part.basis.map((a) => turn(a));
    const size = v(...part.size);
    frames[name] = { origin: turn(part.center, boxHeight / 2).addScaledVector(z, -size.z / 2), x, y, z, size };
  }
  if (posture !== "reclining") {
    // Built with the trunk over the spot: seated on the floor to scoot, it is behind it.
    const { y } = frames.waist.origin;
    if (Math.abs(y) < 1e-3) return { frames };
    const lay = new THREE.Matrix4().makeTranslation(0, y, 0);
    moveFrames(frames, lay.clone().invert());
    return { frames, lay: [...lay.elements] };
  }
  if (frames.torso.y.z > 0) {
    // Its back is up: on its front or on all fours. Built with the trunk upright, the hips at their standing height.
    const { torso, waist, left_thigh: thigh, left_shin: shin, left_foot: foot } = frames;
    const upright = new THREE.Matrix4().makeBasis(v(-1, 0, 0), v(0, -1, 0), v(0, 0, 1)).setPosition(0, 0, thigh.size.z + shin.size.z + foot.size.z);
    const lay = new THREE.Matrix4().makeBasis(torso.x, torso.y, torso.z).setPosition(waist.origin).multiply(upright.invert());
    moveFrames(frames, lay.clone().invert());
    return { frames, lay: [...lay.elements] };
  }
  // Laid down, (x, y, z) went to (x, -z + height/2, y + lift); the hip joint (a thigh's upper end) is on the figure's
  // middle (y 0) as built, so it lies at the lift.
  const reclineLift = frameEnd(frames.left_thigh).z;
  const up = (a: THREE.Vector3) => a.set(a.x, a.z, -a.y);
  for (const f of Object.values(frames)) {
    f.origin.set(f.origin.x, f.origin.z - reclineLift, height / 2 - f.origin.y);
    for (const a of [f.x, f.y, f.z]) up(a);
  }
  return { frames, reclineLift };
}

/** Moves `frames` themselves by a rigid matrix. */
function moveFrames(frames: BodyFrames, m: THREE.Matrix4): void {
  for (const f of Object.values(frames)) {
    f.origin.applyMatrix4(m);
    for (const a of [f.x, f.y, f.z]) a.transformDirection(m);
  }
}

/** A copy of `frames`, so a caller may move it without moving the figure's own. */
function copyFrames(frames: BodyFrames): BodyFrames {
  const out = {} as BodyFrames;
  for (const name of FRAME_NAMES) {
    const f = frames[name];
    out[name] = { origin: f.origin.clone(), x: f.x.clone(), y: f.y.clone(), z: f.z.clone(), size: f.size.clone() };
  }
  return out;
}

/** The frames as the figure is drawn in its own frame, in its posture: standing, sitting or reclining. Undefined without frames. */
export function figureFrames(p: FigureParams): BodyFrames | undefined {
  if (!p.frames) return undefined;
  const frames = copyFrames(p.frames);
  if (p.posture !== "reclining" && !p.lay) return frames;
  moveFrames(frames, reclineMatrix(p));
  return frames;
}

/** The matrix taking frame units (u, v, t) to the figure's own frame. */
export function frameMatrix(f: BodyFrame): THREE.Matrix4 {
  return new THREE.Matrix4().makeBasis(f.x.clone().multiplyScalar(f.size.x), f.y.clone().multiplyScalar(f.size.y), f.z.clone().multiplyScalar(f.size.z)).setPosition(f.origin);
}
