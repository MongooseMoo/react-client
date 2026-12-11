import { type FigureOptions, type FigureParams, figureParams } from "../avatar/figure";
import { isLayoutPose, type LayoutFormPart, type LayoutShape, type LayoutThing, type RoomLayout } from "../gmcp/Room";
import { type FigureFrames, sentFrames } from "./bodyFrames";
import TABLE from "./bodyFrames.moo.sample.json";
import { isPerson, placeThings } from "./roomLayout";

/**
 * Body frames as the MOO sends them, for tests that draw figures without a game behind them. `bodyFrames.moo.sample.json`
 * is `$mw_body:frame_parts($mw_body:body_frames(1.75, build, age, posture, plan), 0)` for the human figure (every build,
 * ages 8, 15 and 30), the shark head (every build) and each other humanoid plan in `$mw_body.plan_shapes`, in the three
 * postures, read live 2026-12-11 (de Leva 1996 proportions; from a checkpoint, as `generate_json` of the table). Every length in body_frames is proportional to the height, so a figure's frames are
 * the 1.75 m ones scaled.
 */
const FRAMES = TABLE as unknown as Record<string, LayoutFormPart[]>;

/** The table's key for a figure: its plan, build, age band (from its head's share of the height) and posture. */
function key(p: FigureParams): string | undefined {
  if (p.plan.kind !== "human" && p.plan.kind !== "humanoid") return undefined;
  const plan = p.plan.kind === "humanoid" ? p.plan.name : "";
  const ownBuild = p.plan.kind === "human" || p.plan.covers === "head";
  const share = p.headHeight / p.height;
  const age = p.plan.kind === "human" ? (share > 1 / 6.3 ? 8 : share > 1 / 7.1 ? 15 : 30) : 30;
  return `${plan}|${ownBuild ? p.build : "average"}|${age}|${p.posture}`;
}

/** The MOO's frames for `p`, or undefined for a plan with none (an animal, an unknown plan). Throws for a figure the table lacks. */
export function mooFrames(p: FigureParams): FigureFrames | undefined {
  const k = key(p);
  if (k === undefined) return undefined;
  const parts = FRAMES[k];
  if (!parts) throw new Error(`no MOO frames for ${k}: add it to bodyFrames.moo.sample.json`);
  const H = Math.min(4, Math.max(0.5, p.height));
  const s = H / 1.75;
  const scaled = parts.map((part) => ({ ...part, center: part.center.map((n) => n * s), size: part.size.map((n) => n * s) }) as LayoutFormPart);
  return sentFrames(scaled, 0, H, p.posture);
}

/** `figureParams` with the frames the MOO would send for that figure: what a test draws. */
export function framedParams(appearance: unknown, options: FigureOptions): FigureParams {
  const p = figureParams(appearance, options);
  const frames = mooFrames(p);
  return frames ? figureParams(appearance, { ...options, frames }) : p;
}

/**
 * `p`'s frames as the MOO sends them on the wire: the table's parts for its figure, scaled to its height, centred in a
 * box `boxHeight` tall. Undefined for a plan with none.
 */
export function mooParts(p: FigureParams, boxHeight: number): LayoutFormPart[] | undefined {
  const k = key(p);
  if (k === undefined) return undefined;
  const parts = FRAMES[k];
  if (!parts) throw new Error(`no MOO frames for ${k}: add it to bodyFrames.moo.sample.json`);
  const s = Math.min(4, Math.max(0.5, p.height)) / 1.75;
  return parts.map((part) => ({ ...part, center: [part.center[0] * s, part.center[1] * s, part.center[2] * s - boxHeight / 2], size: part.size.map((n) => n * s) }) as LayoutFormPart);
}

/** A stand's `frames`: its neutral figure's (1.75 m, average, standing) in a 1.75 m box, as `$appearance:stand` sends them. */
export const STAND_FRAMES = mooParts(figureParams({ build: "average" }, { height: 1.75 }), 1.75) as LayoutFormPart[];

/** Each person already given a body form, so an unchanged person stays the same object, as an unchanged body does in the game. */
const FORMED = new WeakMap<LayoutThing, LayoutThing>();

/** A Room.Layout person given the body form the MOO sends for their appearance, height and posture; anything else unchanged. */
export function withBodyForm(thing: LayoutThing): LayoutThing {
  if (!isPerson(thing) || thing.form_parts) return thing;
  const formed = FORMED.get(thing) ?? formBody(thing);
  FORMED.set(thing, formed);
  return formed;
}

function formBody(thing: LayoutThing): LayoutThing {
  const pose = isLayoutPose(thing.pose) ? thing.pose : undefined;
  const box = thing.shapes.find((s): s is Extract<LayoutShape, { box: unknown }> => "box" in s)?.box;
  const boxHeight = pose?.dimensions_m[2] ?? (box ? box[2][1] - box[2][0] : 1.75);
  const appearance = thing.appearance;
  const visible = pose?.posture ? { ...(typeof appearance === "object" && appearance !== null ? appearance : {}), posture: pose.posture } : appearance;
  const parts = mooParts(figureParams(visible, { height: pose?.figure_height_m ?? boxHeight }), boxHeight);
  return parts ? { ...thing, form_parts: parts } : thing;
}

/** `placeThings` over a layout whose people carry their body forms, as the game sends them. */
export const placeFramed = (layout: RoomLayout) => placeThings({ ...layout, things: layout.things.map(withBodyForm) });
