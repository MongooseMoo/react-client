import { useMapStore } from "../stores/mapStore";
import { useRoomStore } from "../stores/roomStore";
import { useSessionStore } from "../stores/sessionStore";
import { inbound } from "../protocol/messages";
import { gmcpJsonMessage } from "./messages";
import { GMCPMessage, GMCPPackage } from "./package";

// More detailed Room.Info structure based on IRE docs
export class GMCPMessageRoomInfo extends GMCPMessage {
  num: number = 0; // Docs say number
  name: string = "";
  area: string = "";
  environment?: string;
  coords?: string; // "area,X,Y,Z,building"
  map?: string; // "url X Y"
  details?: string[]; // ["shop", "bank"]
  exits?: { [key: string]: number }; // {"n": 12344, "se": 12336}
  /** Mongoose addition: under the same keys as `exits`, each exit's earcon, placed at its doorway. */
  earcons?: { [key: string]: unknown };
  /**
   * Mongoose addition: under the same keys as `exits`, the way each exit faces ("north", "up"),
   * from the direction stored on the exit. Exits that face no way ("in", a named door) are absent.
   */
  directions?: { [key: string]: string };
}

/** A Room.Layout point or extent: metres, room-local MOO frame (x east, y north, z up). */
export type LayoutVector = [number, number, number];

/** Native body attitude, in MOO w,x,y,z order. Gaze is separate. */
export type LayoutQuaternion = [number, number, number, number];

export interface LayoutPose {
  centre_m: LayoutVector;
  dimensions_m: LayoutVector;
  body_quaternion: LayoutQuaternion;
  /** No custom collision shapes: draw the intrinsic box through its body pose. */
  box: boolean;
  /** Native unposed stature for the existing person figure, when supplied. */
  figure_height_m?: number;
  /** Native physical posture, available even without an appearance record. */
  posture?: "standing" | "sitting" | "reclining";
}

export interface LayoutFront {
  axis: LayoutVector;
  yaw: number;
  direction: string;
}

export interface LayoutRelation { kind: string; target: string; text: string }

export interface LayoutDrawerItem {
  id: string;
  lifetime: string;
  name: string;
  command: string;
}

export interface LayoutFitting extends LayoutDrawerItem {
  opened: boolean;
  contents: LayoutDrawerItem[];
}

/**
 * A hinge turns its part `position` radians about `axis` through `origin` (right-hand rule); a slide moves it
 * `position` metres along `axis`. Axis and origin are host-local, like a part's centre and basis.
 */
export interface LayoutJoint {
  type: "hinge" | "slide";
  axis: LayoutVector;
  /** Hinges only: the pivot, metres. */
  origin?: LayoutVector;
  /** Radians for a hinge, metres for a slide. */
  range: [number, number];
  position: number;
}

export type LayoutPartShape = "box" | "cylinder" | "sphere" | "capsule" | "cone" | "lathe" | "extrude" | "sweep" | "loft" | "mesh";

/** A loft's cross-section: `outline` (fractions of the box across x and y, anticlockwise) at height fraction `z`. */
export interface LayoutLoftSection {
  z: number;
  outline: Array<[number, number]>;
}

/**
 * One authored part, in metres, relative to the centre and axes of the host's pose. Every shape fills the box
 * `center`/`size`/`basis`: its axis is basis column 3, from -size[2]/2 (bottom) to +size[2]/2 (top), and a round
 * shape's cross-section is an ellipse size[0] x size[1] across.
 */
export interface LayoutFormPart {
  shape: LayoutPartShape;
  center: LayoutVector;
  size: LayoutVector;
  basis?: [LayoutVector, LayoutVector, LayoutVector];
  /** Cone only: top diameter over bottom diameter, 0 (a point) to 1. */
  top?: number;
  /** Lathe only: `[r, z]` pairs revolved about the axis; r a fraction of the half-extent, z of the height from the bottom. */
  profile?: Array<[number, number]>;
  /**
   * Wall thickness in metres along basis 1, 2, 3: hollow. Box, cylinder, cone, lathe and extrude are open at the top;
   * a sweep is a tube open at both ends; a loft is a shell.
   */
  wall?: LayoutVector;
  /** Box only: the edge radius, metres. */
  round?: number;
  /** Cylinder, cone, sphere, capsule and lathe: `[start, sweep]` radians about the axis from basis 1 toward basis 2. */
  arc?: [number, number];
  /** Extrude: the outline, 3 to 128 `[x, y]` fractions of the box, a simple anticlockwise polygon, through the box's height. */
  outline?: Array<[number, number]>;
  /** Extrude: `[inset, depth]` metres, a chamfer round the outline on both faces. */
  bevel?: [number, number];
  /** Sweep: the centre line, 2 to 32 `[x, y, z]` fractions of the box. */
  path?: LayoutVector[];
  /** Sweep: the section's half-thickness at each path point, metres (its half-width is that times `aspect`). */
  radius?: number[];
  /** Sweep: the section's width over its thickness (1 when absent). */
  aspect?: number;
  /** Sweep and loft: a curve through the points or sections instead of straight runs. */
  smooth?: boolean;
  /** Loft: 2 to 16 sections, `z` rising, each outline with the same number of points. */
  sections?: LayoutLoftSection[];
  /** Loft: which ends are closed ("both" when absent). */
  caps?: "both" | "none" | "top" | "bottom";
  /** Loft: openings `[s0, s1, i0, i1]`, the skin between sections s0 and s1 and points i0 to i1 (wrapping when i0 > i1). */
  holes?: Array<[number, number, number, number]>;
  /** Mesh: the triangles' file, `https://mongoose.world/cad/mesh/<16 lowercase hex>.json` (content-addressed). */
  mesh?: string;
  /** Mesh: how many triangles the file holds, 1 to 20000. */
  tris?: number;
  /** Mesh: 4 to 64 `[x, y, z]` fractions of the box whose convex hull is drawn until the file arrives (or if it fails). */
  hull?: LayoutVector[];
  /** How the part moves. With a joint, `center` and `basis` are its rest pose and `position` says where it is now. */
  joint?: LayoutJoint;
  role?: string;
  label?: string;
  /** MOO palette entry for this part. The renderer reads its validated hex value. */
  colour?: unknown;
  /** What the part is made of, `{species, family}` and its measured look. Read through `partMaterial`; anything malformed there is ignored. */
  material?: unknown;
  fitting?: LayoutFitting;
  /** `true` on the part its thing's light comes from (a lamp's bulb, a screen's picture). Read through `partEmits`. */
  emits?: unknown;
}

/** Whether a part is where its thing's light comes from: `emits` is exactly `true`; anything else is not. */
export function partEmits(part: LayoutFormPart): boolean {
  return part.emits === true;
}

/** A part's material: its species (`steel`, `oak`), that species' family (`metal`, `wood`) and its measured look. */
export interface LayoutPartMaterial {
  species: string;
  family: string;
  look?: MaterialLook;
}

/** A part's `material` when it is well formed (two non-empty names), else undefined: the part is drawn without it. */
export function partMaterial(part: LayoutFormPart): LayoutPartMaterial | undefined {
  const m = part.material;
  if (!(record(m) && typeof m.species === "string" && m.species.trim() !== "" && typeof m.family === "string" && m.family.trim() !== "")) return undefined;
  const look = materialLook(m);
  return { species: m.species, family: m.family, ...(look ? { look } : {}) };
}

/**
 * A species' measured look, as `$gmcp_room:layout_material` adds it to every thing and part material from
 * `$material_engine:optics`: `colour` the sRGB hex of its linear colour, whose photopic luminance is `reflectance`;
 * `response` how its surface takes the light (a classification by kind); `f0` its reflectance at normal incidence
 * where it has one (metals and clear dielectrics); `attenuation_colour` (sRGB hex) the colour white light takes after
 * `attenuation_m` metres inside it, where it has them (three.js's attenuationColor and attenuationDistance).
 */
export interface MaterialLook {
  colour: string;
  response: FinishResponse;
  reflectance: number;
  f0?: number;
  attenuation_colour?: string;
  attenuation_m?: number;
}

const hexColour = (value: unknown): value is string => typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value);

/**
 * A material record's measured look when it carries one whole (`#rrggbb` colour, a known response, reflectance in
 * 0..1), else undefined: the material has no measured look. An `f0` outside 0..1, an `attenuation_colour` that is
 * not `#rrggbb` or an `attenuation_m` that is not a positive finite number is left out; the rest is kept.
 */
export function materialLook(m: unknown): MaterialLook | undefined {
  if (!record(m) || !hexColour(m.colour) || !RESPONSES.includes(m.response as FinishResponse) || !fraction(m.reflectance)) return undefined;
  return {
    colour: m.colour,
    response: m.response as FinishResponse,
    reflectance: m.reflectance,
    ...(fraction(m.f0) ? { f0: m.f0 } : {}),
    ...(hexColour(m.attenuation_colour) ? { attenuation_colour: m.attenuation_colour } : {}),
    ...(finite(m.attenuation_m) && m.attenuation_m > 0 ? { attenuation_m: m.attenuation_m } : {}),
  };
}

/** A light source's shape: a point, a spotlight (a cone along `dir`), or an area (a glowing disk of `radius`). */
export type LayoutLightShape = "point" | "spot" | "area";

/** `things[].light`: what a thing emits, in physical units. */
export interface LayoutLightSource {
  /** Luminous flux, lumens. */
  lumens: number;
  /** Correlated colour temperature, kelvin. */
  cct: number;
  shape: LayoutLightShape;
  /** The emitter's radius, metres. */
  radius?: number;
  /** A spotlight's full cone angle, degrees (above 0, at most 360). */
  cone_deg?: number;
  /** A spotlight's direction, a unit vector in the room's frame. */
  dir?: LayoutVector;
  on: boolean;
}

/** The sun or the Moon as the room has it: `dir` a unit vector toward it (room frame), `lux` its direct normal illuminance. */
export interface LayoutSkyBody {
  dir: LayoutVector;
  lux: number;
  cct: number;
}

/** Daylight reaching the room. */
export interface LayoutSky {
  sun?: LayoutSkyBody;
  moon?: LayoutSkyBody;
  /** Illuminance from the sky alone (no sun or Moon disc) on a level surface, lux. */
  diffuse_lux: number;
  /** The sky's colour temperature, kelvin. */
  cct: number;
  /** How much of the sky is cloud, 0 to 1, and its kind where the weather tells it: `St`, `Ns` or `Sc,Cu`. */
  clouds?: { cover: number; kind?: string };
  /** The planets, moons and near stars to be seen. Sent (even empty) with every sky whose bodies the MOO can tell. */
  bodies?: LayoutSkyThing[];
  /** The fixed stars to be seen, brightest first: `[east, north, up, visual magnitude, kelvin]`. */
  stars?: LayoutStar[];
}

/** A planet, moon or near star: where it stands, how wide and how bright it is, and either its own colour or where its light comes from. */
export interface LayoutSkyThing {
  name: string;
  dir: LayoutVector;
  diameter_deg: number;
  /** Visual magnitude: brighter is lower. */
  magnitude: number;
  /** Its own light's colour, kelvin, when it shines by itself. */
  cct?: number;
  /** The unit vector from it toward the star that lights it: which side of its disc is bright. */
  lit_dir?: LayoutVector;
}

export type LayoutStar = [number, number, number, number, number];

/** What is falling and blowing in the room now (`Room.Layout` `weather`). Read through `roomWeather`. */
export interface LayoutWeather {
  /** Millimetres of water an hour. */
  rain_mm_h?: number;
  snow_mm_h?: number;
  /** The air's velocity at head height, metres a second, `[east, north]`. */
  wind?: [number, number];
  /** The share of light fog takes from a sight line, per metre: exp(-fog_per_m r) of it comes through r metres. */
  fog_per_m?: number;
  /** The same for smoke. */
  smoke_per_m?: number;
}

/** Light coming in through one opening from a neighbouring room: the opening as a disk of `radius` at `at`, glowing along `dir`. */
export interface LayoutOpeningLight {
  /** The opening's middle, room frame, metres. */
  at: LayoutVector;
  /** The way it faces, a unit vector into the room. */
  dir: LayoutVector;
  lumens: number;
  radius: number;
}

/** The room's top-level `light`. */
export interface LayoutRoomLight {
  /** Illuminance at the room's centre at floor height, lux. */
  lux: number;
  /** Present only when daylight reaches the room. */
  sky?: LayoutSky;
  /** Present only when a neighbouring room's light comes in. */
  openings?: LayoutOpeningLight[];
  /** The builder's own light from no source, lux, even everywhere. Present only when there is some. */
  fill_lux?: number;
}

const nonNegative = (value: unknown): value is number => finite(value) && value >= 0;
const kelvin = (value: unknown): value is number => finite(value) && value > 0;
const skyBody = (value: unknown): value is LayoutSkyBody =>
  record(value) && unit(value.dir) && nonNegative(value.lux) && kelvin(value.cct);
const skyThing = (value: unknown): value is LayoutSkyThing =>
  record(value) && typeof value.name === "string" && unit(value.dir) && nonNegative(value.diameter_deg) && finite(value.magnitude) &&
  (value.cct === undefined || kelvin(value.cct)) && (value.lit_dir === undefined || unit(value.lit_dir));
const star = (value: unknown): value is LayoutStar =>
  Array.isArray(value) && value.length === 5 && value.every(finite) && kelvin(value[4]);
const openingLight = (value: unknown): value is LayoutOpeningLight =>
  record(value) && vector(value.at) && unit(value.dir) && nonNegative(value.lumens) && nonNegative(value.radius);

/** One named colour: its palette name and its sRGB `#rrggbb`. */
export interface LayoutColour {
  name: string;
  hex: string;
}

/** A thing's `colours`, each entry kept only when it has a non-empty `name` and a `#rrggbb` `hex`; [] when none. */
export function thingColours(thing: LayoutThing): LayoutColour[] {
  const sent = thing.colours;
  if (!Array.isArray(sent)) return [];
  return sent.filter((c): c is LayoutColour => record(c) && typeof c.name === "string" && c.name.trim() !== "" && hexColour(c.hex))
    .map((c) => ({ name: c.name, hex: c.hex }));
}

/** A thing's `light` when it is well formed, else undefined: the thing then gives no light. */
export function thingLight(thing: LayoutThing): LayoutLightSource | undefined {
  const l = thing.light;
  if (!record(l) || !nonNegative(l.lumens) || !kelvin(l.cct) || typeof l.on !== "boolean") return undefined;
  if (l.shape !== "point" && l.shape !== "spot" && l.shape !== "area") return undefined;
  if (l.radius !== undefined && !nonNegative(l.radius)) return undefined;
  if (l.shape === "spot" && !(finite(l.cone_deg) && l.cone_deg > 0 && l.cone_deg <= 360 && unit(l.dir))) return undefined;
  return {
    lumens: l.lumens, cct: l.cct, shape: l.shape, on: l.on,
    ...(l.radius !== undefined ? { radius: l.radius } : {}),
    ...(l.shape === "spot" ? { cone_deg: l.cone_deg as number, dir: l.dir as LayoutVector } : {}),
  };
}

export type FinishSlot = "floor" | "wall" | "ceiling";
/** How a finish takes the light. */
export type FinishResponse = "matte" | "satin" | "gloss" | "metal" | "glass";
const RESPONSES: readonly FinishResponse[] = ["matte", "satin", "gloss", "metal", "glass"];

/** One surface's finish: its name always; its sRGB colour (`#rrggbb`) and response where the MOO knows them. */
export interface LayoutFinish {
  name: string;
  colour?: string;
  response?: FinishResponse;
  /** The colour name it is painted or dyed, when it is; `colour` is then the paint's. */
  paint?: string;
}

/**
 * A slot's finish when it is well formed (a non-empty name), else undefined. A colour that is not `#rrggbb` or a
 * response the client does not know is left out; the name is kept.
 */
export function roomFinish(layout: RoomLayout, slot: FinishSlot): LayoutFinish | undefined {
  const f = layout.finishes?.[slot];
  if (!record(f) || typeof f.name !== "string" || f.name.trim() === "") return undefined;
  return {
    name: f.name,
    ...(typeof f.colour === "string" && /^#[0-9a-fA-F]{6}$/.test(f.colour) ? { colour: f.colour } : {}),
    ...(RESPONSES.includes(f.response as FinishResponse) ? { response: f.response as FinishResponse } : {}),
    ...(typeof f.paint === "string" && f.paint.trim() ? { paint: f.paint } : {}),
  };
}

/** Whether a side has nothing there: the finish `open` (open air, a missing wall or roof). */
export function sideOpen(layout: RoomLayout, slot: FinishSlot): boolean {
  return roomFinish(layout, slot)?.name === "open";
}

/** How a material's surface is built at the millimetre scale: `surface.kind` on the wire. */
export type SurfaceKind =
  | "smooth" | "wood_grain" | "brushed" | "cast" | "woven" | "knit" | "leather_grain"
  | "granular" | "veined" | "fibrous" | "crystalline" | "liquid" | "cellular";
export const SURFACE_KINDS: readonly SurfaceKind[] = [
  "smooth", "wood_grain", "brushed", "cast", "woven", "knit", "leather_grain",
  "granular", "veined", "fibrous", "crystalline", "liquid", "cellular",
];

/**
 * A material's `surface`, as `$gmcp_room:layout_material` and `$surfaces:room_finishes` send it from
 * `$material_engine.profiles[species].surface` (docs/room-layout.md, "surface"): the kind of its microstructure, the
 * pattern's spacing `feature_m` and height `relief_m` in metres, its three.js perceptual `roughness`, the fractional
 * spreads of roughness and colour across it, and for brushed metal `anisotropy`, the ratio of the GGX alphas across
 * and along the lines.
 */
export interface MaterialSurface {
  kind: SurfaceKind;
  feature_m: number;
  relief_m: number;
  roughness: number;
  roughness_spread: number;
  colour_spread: number;
  anisotropy?: number;
}

/**
 * The `surface` of a material record or a room finish when it is whole (a known kind, `feature_m` in 0..1 m, `relief_m`
 * in 0..0.1 m, the roughness and both spreads in 0..1), else undefined: the material is drawn plain, without detail. An
 * `anisotropy` outside 1..100 is left out; the rest is kept.
 */
export function materialSurface(m: unknown): MaterialSurface | undefined {
  if (!record(m)) return undefined;
  const s = m.surface;
  if (!record(s) || !SURFACE_KINDS.includes(s.kind as SurfaceKind)) return undefined;
  if (!fraction(s.feature_m) || !finite(s.relief_m) || s.relief_m < 0 || s.relief_m > 0.1) return undefined;
  if (!fraction(s.roughness) || !fraction(s.roughness_spread) || !fraction(s.colour_spread)) return undefined;
  return {
    kind: s.kind as SurfaceKind,
    feature_m: s.feature_m,
    relief_m: s.relief_m,
    roughness: s.roughness,
    roughness_spread: s.roughness_spread,
    colour_spread: s.colour_spread,
    ...(finite(s.anisotropy) && s.anisotropy >= 1 && s.anisotropy <= 100 ? { anisotropy: s.anisotropy } : {}),
  };
}

/** A room finish's `surface` (`materialSurface`), or undefined when the slot or its surface is missing or malformed. */
export function finishSurface(layout: RoomLayout, slot: FinishSlot): MaterialSurface | undefined {
  return roomFinish(layout, slot) ? materialSurface(layout.finishes?.[slot]) : undefined;
}

/** The room's `light` when it is well formed, else undefined. A malformed `sky` or opening is dropped; the rest is kept. */
export function roomLight(layout: RoomLayout): LayoutRoomLight | undefined {
  const l = layout.light;
  if (!record(l) || !nonNegative(l.lux)) return undefined;
  const openings = Array.isArray(l.openings) ? l.openings.filter(openingLight) : [];
  const rest = {
    lux: l.lux,
    ...(openings.length ? { openings } : {}),
    ...(nonNegative(l.fill_lux) && l.fill_lux > 0 ? { fill_lux: l.fill_lux } : {}),
  };
  const s = l.sky;
  if (!(record(s) && nonNegative(s.diffuse_lux) && kelvin(s.cct) &&
    (s.sun === undefined || skyBody(s.sun)) && (s.moon === undefined || skyBody(s.moon)))) return rest;
  return {
    ...rest,
    sky: {
      diffuse_lux: s.diffuse_lux, cct: s.cct,
      ...(s.sun !== undefined ? { sun: s.sun as LayoutSkyBody } : {}),
      ...(s.moon !== undefined ? { moon: s.moon as LayoutSkyBody } : {}),
      ...(record(s.clouds) && fraction(s.clouds.cover)
        ? { clouds: { cover: s.clouds.cover, ...(typeof s.clouds.kind === "string" ? { kind: s.clouds.kind } : {}) } } : {}),
      ...(Array.isArray(s.bodies) ? { bodies: s.bodies.filter(skyThing) } : {}),
      ...(Array.isArray(s.stars) ? { stars: s.stars.filter(star) } : {}),
    },
  };
}

/** The room's `weather`, each part kept only when it is well formed; empty when dry and still. */
export function roomWeather(layout: RoomLayout): LayoutWeather {
  const w = layout.weather;
  if (!record(w)) return {};
  return {
    ...(nonNegative(w.rain_mm_h) && w.rain_mm_h > 0 ? { rain_mm_h: w.rain_mm_h } : {}),
    ...(nonNegative(w.snow_mm_h) && w.snow_mm_h > 0 ? { snow_mm_h: w.snow_mm_h } : {}),
    ...(Array.isArray(w.wind) && w.wind.length === 2 && w.wind.every(finite) ? { wind: w.wind as [number, number] } : {}),
    ...(nonNegative(w.fog_per_m) && w.fog_per_m > 0 ? { fog_per_m: w.fog_per_m } : {}),
    ...(nonNegative(w.smoke_per_m) && w.smoke_per_m > 0 ? { smoke_per_m: w.smoke_per_m } : {}),
  };
}

export interface LayoutBody {
  id: string;
  lifetime: string;
  pose: LayoutPose;
  shapes: LayoutShape[];
  front?: LayoutFront;
  relation?: LayoutRelation;
  form_parts?: LayoutFormPart[];
  pool?: unknown;
  deposits?: unknown;
  damage?: unknown;
  glow?: unknown;
}

/** How a body moves in an action, fitted to that body by the game. */
export interface ActionMotion {
  /** Seconds one round takes; 0 for a pose held. */
  period: number;
  /** The share of the round it begins at: a gait's, so a foot lands as its step is heard. */
  start?: number;
  /** 1 for a gait: it goes on while the body travels, under anything else the person does. */
  moving?: number;
  /** 1 to pass through the keys rather than come to rest at each. */
  flow?: number;
  parts: Array<{
    /** A hand, a foot, `torso`, `head`, `hips`, `body` or `tool`; a part not known here is left at rest. */
    part: string;
    /**
     * Shares of the period, rising from 0, and where the part is then. A hand: where its middle goes, metres in the
     * body's own frame as `form_parts` has it, with the trunk at rest, on the floor. Torso and head: radians bent
     * forward, turned and tilted to the wearer's left. A foot: where its ankle goes, as a hand's middle. `hips`: how
     * far the whole figure is shifted, metres. `body`: the whole figure's lean about the hips, radians. The tool: the direction it points from the hand, same frame.
     */
    keys: Array<[number, LayoutVector]>;
    /**
     * A body drawn from its own form: `part` is a role in its `form_parts`, turned about this hinge, a point of the
     * part's own unit box (-0.5 to 0.5). A key is then how far from rest: a rotation vector in the body's own frame,
     * the axis its direction and the radians its length.
     */
    at?: LayoutVector;
    /** The role that carries it: it goes where that part goes before it turns. */
    on?: string;
    /** Roles that move as one with it. */
    with?: string[];
  }>;
}

/** What a person this player can see is doing, sent once as it begins (Room.Action). */
export interface RoomAction {
  num: number;
  room_lifetime: string;
  /** The person, by the id and lifetime Room.Layout gives them. */
  id: string;
  lifetime: string;
  /** The kind: social, ability, craft, work or travel (without a movement, the journey's end); a kind not known here is still an action. */
  action: string;
  /** Which one of that kind (wave, stir, felling); empty when the kind is all this player may know. */
  name: string;
  /** How long it goes on; 0 for a moment. */
  seconds: number;
  /** What it is done to, when this player can see that too. */
  target?: string;
  /** Without one the game has not said how the body moves, and nothing is drawn moving. */
  motion?: ActionMotion;
  /** What it is done with, drawn in the hand while it lasts. */
  tool?: LayoutHeld;
}

/** `Room.Weather`: the weather over the room changed; its new `weather` and `light`, as Room.Layout carries them. */
export interface RoomWeatherUpdate {
  num: number;
  room_lifetime: string;
  weather: unknown;
  light: unknown;
}

/** One doorway you can see through: the next room, drawn with its floor's middle at `at` in this room's metres. */
export interface LayoutBeyond {
  /** The doorway's name, as in `RoomLayout.exits`. */
  exit: string;
  at: LayoutVector;
  /** The next room as its own Room.Layout; its things are only those in sight from where you stand. */
  layout: RoomLayout;
}

/** `Room.Beyond`: what you see through the open doorways of the room you are in. */
export interface RoomBeyondUpdate {
  num: number;
  room_lifetime: string;
  beyond: LayoutBeyond[];
}

export interface RoomLayoutUpdate {
  num: number;
  room_lifetime: string;
  bodies: LayoutBody[];
  /** What lies on the room's own surfaces now, when that is what changed. */
  deposits?: unknown;
}

/** A world box `[[x0,x1],[y0,y1],[z0,z1]]` or a sphere `[[cx,cy,cz], r]`. */
export type LayoutShape =
  | { box: [[number, number], [number, number], [number, number]] }
  | { sphere: [LayoutVector, number] };

export interface LayoutExit {
  /** `exit:title()`, the same key Room.Info `exits` uses. */
  name: string;
  /** Destination object number. */
  to: number;
  /** Doorway centre point. */
  at: LayoutVector;
  /** Doorway width along its wall. */
  width: number;
  height_m?: number;
  open_fraction?: number;
  /** Whether the opening has a door or hatch leaf. */
  leaf?: 0 | 1;
  /** Unit vector out of the room the exit faces (x east, y north, z up); `[]` when it faces no way. */
  facing?: LayoutVector | [];
}

export interface LayoutThing {
  /** `tostr(obj)`, the same id Client.Spatial uses. */
  id: string;
  name: string;
  kind: "player" | "person" | "object";
  fixed: boolean;
  mounted: boolean;
  shapes: LayoutShape[];
  lifetime?: string;
  pose?: LayoutPose;
  front?: LayoutFront;
  relation?: LayoutRelation;
  state?: { opened?: boolean; lit?: boolean; mode?: string };
  /** The light it gives, `LayoutLightSource`. Read through `thingLight`; anything malformed there gives no light. */
  light?: unknown;
  form_parts?: LayoutFormPart[];
  /** Acoustic snapshot origin; never a physical drawing position. */
  origin?: LayoutVector;
  /** Registered `$` names of the thing's ancestors, nearest first (`table`, `furniture`, `thing`). */
  classes?: string[];
  /** Capability names the thing declares (`furniture_seating`, `support_surface`). */
  capabilities?: string[];
  /** What it is made of: species with their fractions of the whole; `[]` when it declares none. */
  material?: LayoutMaterial[];
  /**
   * Its authored visible colours, `[{name, hex}, …]`, first the main one; absent when it has none. Read through
   * `thingColours`; a malformed entry is dropped.
   */
  colours?: unknown;
  /**
   * People only (`player`, `person`): how they look to this recipient. Absent when the character has
   * no appearance record. Nothing here is checked by the decoder, so every field may be missing or wrong.
   */
  appearance?: LayoutAppearance;
  /** Liquid standing on the floor, `LayoutPool`. Read through `thingPool`. */
  pool?: unknown;
  /** What lies on its surfaces, `LayoutDeposit[]`. Read through `thingDeposits`. */
  deposits?: unknown;
  /** How battered it is, `LayoutDamage`; absent when it is whole. Read through `thingDamage`. */
  damage?: unknown;
  /** The light it gives off because it is hot, `LayoutHeat`. Read through `thingHeat`. */
  glow?: unknown;
  /** A stand: drawn as a neutral figure wearing and holding these, in place of its own form. */
  stand?: LayoutStand;
}

/** What a liquid lying on the floor looks like (`things[].pool`). Read through `thingPool`. */
export interface LayoutPool {
  /** The round spill, `[x, y, radius]` in room metres. Absent when it covers the whole floor. */
  circle?: [number, number, number];
  depth_m: number;
  /** The share of it that is ice, 0 to 1. */
  frozen: number;
  /** How it runs, metres a second. Absent when it stands still. */
  current?: LayoutVector;
  /** What it is, by mass, most first, each with its measured look (`materialLook`). */
  components: LayoutMaterial[];
  /** Its own colour, when it is not clear. */
  colour?: LayoutColour;
}

/** A thing's `pool`; undefined when it has none, or one without a depth. A malformed part of it is left out. */
export function thingPool(thing: LayoutThing): LayoutPool | undefined {
  const p = thing.pool;
  if (!record(p) || !finite(p.depth_m) || p.depth_m <= 0) return undefined;
  const c = p.circle;
  const round = vector(c) && c[2] > 0;
  // A circle that cannot be read is not a flooded floor.
  if (c !== undefined && !round) return undefined;
  return {
    depth_m: p.depth_m,
    frozen: fraction(p.frozen) ? p.frozen : 0,
    components: Array.isArray(p.components) ? p.components.filter((m): m is LayoutMaterial => record(m) && typeof m.species === "string") : [],
    ...(round ? { circle: c } : {}),
    ...(vector(p.current) ? { current: p.current } : {}),
    ...(record(p.colour) && typeof p.colour.name === "string" && hexColour(p.colour.hex) ? { colour: { name: p.colour.name, hex: p.colour.hex } } : {}),
  };
}

/** One film, dusting, frosting or spill lying on a surface (`deposits`). */
export interface LayoutDeposit {
  /** The patch's corners, room metres: flat along `normal`. */
  lo: LayoutVector;
  hi: LayoutVector;
  /** The way the surface faces: a unit vector along an axis. */
  normal: LayoutVector;
  phase: "liquid" | "solid";
  thickness_m: number;
  /** The share of the surface it hides, 0 to 1. */
  hides: number;
  /** What it is, by mass, each with its measured look (`materialLook`). */
  components: LayoutMaterial[];
}

function depositList(value: unknown): LayoutDeposit[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((d) => record(d) && vector(d.lo) && vector(d.hi) && vector(d.normal) && nonNegative(d.thickness_m) &&
    fraction(d.hides) && (d.phase === "liquid" || d.phase === "solid")
    ? [{
      lo: d.lo, hi: d.hi, normal: d.normal, phase: d.phase, thickness_m: d.thickness_m, hides: d.hides,
      components: Array.isArray(d.components) ? d.components.filter((m): m is LayoutMaterial => record(m) && typeof m.species === "string") : [],
    }]
    : []);
}

/** What lies on a thing; one that cannot be read is left out. */
export const thingDeposits = (thing: LayoutThing): LayoutDeposit[] => depositList(thing.deposits);
/** What lies on the room's own floor and walls. */
export const roomDeposits = (layout: RoomLayout): LayoutDeposit[] => depositList(layout.deposits);

/** How battered a thing is (`things[].damage`). */
export interface LayoutDamage {
  /** The MOO's word for it, "" when only a part is hurt. */
  state: string;
  /** The share of what it can take that it has taken, 0 to 1. */
  fraction: number;
  /** The same, of what it took as heat and light. */
  burnt: number;
  /** Each hurt part's own share, by its role in `form_parts`. */
  parts: Record<string, number>;
}

/** A thing's damage; undefined when it is whole or it cannot be read. A malformed part of it is left out. */
export function thingDamage(thing: LayoutThing): LayoutDamage | undefined {
  const d = thing.damage;
  if (!record(d) || !fraction(d.fraction)) return undefined;
  return {
    state: typeof d.state === "string" ? d.state : "",
    fraction: d.fraction,
    burnt: fraction(d.burnt) ? d.burnt : 0,
    parts: record(d.parts) ? Object.fromEntries(Object.entries(d.parts).filter((e): e is [string, number] => fraction(e[1]))) : {},
  };
}

/** What a hot thing's surface shines with (`things[].glow`). */
export interface LayoutHeat {
  kelvin: number;
  /** cd/m^2. */
  luminance: number;
}

/** A thing's glow; undefined when it is too cool to have one. */
export function thingHeat(thing: LayoutThing): LayoutHeat | undefined {
  const g = thing.glow;
  return record(g) && kelvin(g.kelvin) && nonNegative(g.luminance) && g.luminance > 0 ? { kelvin: g.kelvin, luminance: g.luminance } : undefined;
}

/** A named palette colour: the word the MOO uses for it and its `#rrggbb` value. */
export interface LayoutColour {
  name: string;
  hex: string;
}

/** One visible mark on a part of the body not covered by clothing. */
export interface LayoutMark {
  kind: string;
  area: string;
}

/** The body frames a worn part can be authored in (docs/room-layout.md, "Body frames"). */
export const FRAME_NAMES = [
  "head", "neck", "torso", "waist",
  "left_upper_arm", "right_upper_arm", "left_forearm", "right_forearm", "left_hand", "right_hand",
  "left_thigh", "right_thigh", "left_shin", "right_shin", "left_foot", "right_foot",
] as const;
export type FrameName = (typeof FRAME_NAMES)[number];

/** A worn part: `center`, `size` and `basis` are in units of its body `frame`, not metres. */
export interface LayoutFramePart extends LayoutFormPart {
  frame: FrameName;
}

/** One worn garment: the body areas it covers (head, neck, torso, arms, hands, waist, legs, feet) and its layer, higher outside. */
export interface LayoutGarment {
  name: string;
  areas: string[];
  layer: number;
  colour?: LayoutColour;
  /** Its construction's parts fitted to the body, each in its own frame. */
  form_parts?: LayoutFramePart[];
}

/** A thing in a hand, drawn rigid at its real size with its grip in the hand. */
export interface LayoutHeld {
  hand: "main" | "off";
  name: string;
  id: string;
  lifetime: string;
  /** Its box, metres. */
  size: LayoutVector;
  /** Where the hand closes on it, in its own frame (metres), and the grip's long axis (a unit vector). */
  grip: { center: LayoutVector; axis: LayoutVector };
  /** Its parts, metres, relative to its own box's centre. */
  form_parts: LayoutFormPart[];
}

/** What a stand (an armour stand, a rack's figure) wears and holds, drawn on a neutral figure. */
export interface LayoutStand {
  garments: LayoutGarment[];
  held?: LayoutHeld[];
  /** The stand's figure's body frames, one part per frame, centred in a 1.75 m box (bodyFrames.ts `sentFrames`). */
  frames?: LayoutFormPart[];
}

/** `things[].appearance` in Room.Layout (see docs/room-layout.md). Every key is optional. */
export interface LayoutAppearance {
  /** The shortest phrase that tells this person from the others present, computed by the server for this recipient. */
  label?: string;
  posture?: "standing" | "sitting" | "reclining";
  /** Species or body plan, and traits such as `tail`, `wings`, `antlers`. */
  body_plan?: string;
  traits?: string[];
  /**
   * A whole-body form's own look: `kind` (`skin`, `fur`, `hide`, `feathers`, `scales`, `crystal`) and one to three
   * colours, main first. Never sent for a character in no form.
   */
  covering?: { kind?: string; colours?: LayoutColour[] };
  /** One of the game's builds: average, slender, thin, athletic, muscular, curvy, stocky, chunky, pudgy, dumpy. */
  build?: string;
  age_years?: number;
  skin?: LayoutColour;
  /** Absent when bald or covered. */
  hair?: { length_cm?: number; texture?: string; style?: string; name?: string; hex?: string };
  /** `length_cm`: how long a beard is, from the game's beard length bands. */
  facial_hair?: { kind?: string; length_cm?: number; name?: string; hex?: string };
  eyes?: LayoutColour;
  face?: { shape?: string; nose?: string; lips?: string; brows?: string; ears?: string };
  /** Small features by key: `freckles`, `glasses`, … */
  features?: string[];
  /** A form hides the face; hair, eyes and face are then the form's. */
  face_hidden?: boolean;
  marks?: LayoutMark[];
  garments?: LayoutGarment[];
  /** What is in the hands. Checked on arrival: an entry the client cannot draw is dropped. */
  held?: LayoutHeld[];
}

/**
 * One component of a thing's material: the stored component map, which may carry more keys (`phase`,
 * `frozen_fraction`…), and its species' measured look (`colour`, `response`, `reflectance`, `f0`). Read the look
 * through `materialLook`.
 */
export interface LayoutMaterial {
  species: string;
  fraction: number;
  colour?: unknown;
  response?: unknown;
  reflectance?: unknown;
  f0?: unknown;
  attenuation_colour?: unknown;
  attenuation_m?: unknown;
  /** How far it stretches before it breaks, as a share of its length; absent when nobody measured it. */
  ductility?: unknown;
  /** How its surface is built at the millimetre scale. Read through `materialSurface`. */
  surface?: unknown;
}

/** Mongoose `Room.Layout`: the inside of a spatial room, drawn by the client. See docs/room-layout.md. */
export interface RoomLayout {
  num: number;
  room_lifetime?: string;
  /** Each surface's finish, `LayoutFinish`. Read through `roomFinish`; a malformed one is treated as not sent. */
  finishes?: Partial<Record<FinishSlot, unknown>>;
  /** The light in the room, `LayoutRoomLight`. Read through `roomLight`; absent or malformed, the room has none on the wire. */
  light?: unknown;
  /** What falls and blows in the room, `LayoutWeather`. Read through `roomWeather`. */
  weather?: unknown;
  /** What lies on the room's own surfaces, `LayoutDeposit[]`. Read through `roomDeposits`. */
  deposits?: unknown;
  /** `room:dimensions()`: width (east-west), depth (north-south), height. The room spans ±width/2, ±depth/2. */
  size: LayoutVector;
  floor_outline?: [number, number][];
  exits: LayoutExit[];
  things: LayoutThing[];
  /** Each distinct part list in the room, once. A thing whose `form` is `i` has `forms[i]` as its `form_parts`. */
  forms?: LayoutFormPart[][];
}

export interface RoomPlayer {
  name: string;
  fullname: string;
}

const roomInfo = gmcpJsonMessage<"Info", GMCPMessageRoomInfo>("Info");
const roomWrongDir = gmcpJsonMessage<"WrongDir", string>("WrongDir");
const roomPlayers = gmcpJsonMessage<"Players", RoomPlayer[]>("Players");
const roomAddPlayer = gmcpJsonMessage<"AddPlayer", RoomPlayer>("AddPlayer");
const roomRemovePlayer = gmcpJsonMessage<"RemovePlayer", string>("RemovePlayer");
const roomLayout = gmcpJsonMessage<"Layout", RoomLayout>("Layout");
const roomLayoutUpdate = gmcpJsonMessage<"LayoutUpdate", unknown>("LayoutUpdate");
const roomAction = gmcpJsonMessage<"Action", unknown>("Action");

const roomWeatherUpdate = gmcpJsonMessage<"Weather", unknown>("Weather");
const roomBeyondUpdate = gmcpJsonMessage<"Beyond", unknown>("Beyond");

const record = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const finite = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
const vector = (value: unknown): value is LayoutVector =>
  Array.isArray(value) && value.length === 3 && value.every(finite);
const namedTarget = (value: unknown): value is LayoutDrawerItem =>
  record(value) && typeof value.id === "string" && /^#\d+$/.test(value.id) &&
  typeof value.name === "string" && typeof value.lifetime === "string" && !!value.lifetime &&
  typeof value.command === "string";

const unit = (value: unknown): value is LayoutVector => vector(value) && Math.abs(Math.hypot(...value) - 1) < 0.001;
const fraction = (value: unknown): value is number => finite(value) && value >= 0 && value <= 1;
const SHAPES: readonly LayoutPartShape[] = ["box", "cylinder", "sphere", "capsule", "cone", "lathe", "extrude", "sweep", "loft", "mesh"];
/** Where a mesh part's triangles are fetched from: content-addressed by 16 lowercase hex digits. */
export const MESH_URL = /^https:\/\/mongoose\.world\/cad\/mesh\/[0-9a-f]{16}\.json$/;
/** The most triangles a mesh part may have. */
export const MESH_MOST_TRIS = 20000;
/** The shapes made by turning an outline about the axis, which may be cut to an `arc`. */
const TURNED: readonly LayoutPartShape[] = ["cylinder", "sphere", "capsule", "cone", "lathe"];

const fractionPair = (value: unknown): value is [number, number] => Array.isArray(value) && value.length === 2 && value.every(fraction);
const fractionPoints = (value: unknown, least: number, most: number): value is Array<[number, number]> =>
  Array.isArray(value) && value.length >= least && value.length <= most && value.every(fractionPair);

/** Twice the signed area of a closed outline: positive when it runs anticlockwise. */
export function outlineArea(points: Array<[number, number]>): number {
  let twice = 0;
  for (let i = 0; i < points.length; i++) {
    const [x0, y0] = points[i], [x1, y1] = points[(i + 1) % points.length];
    twice += x0 * y1 - x1 * y0;
  }
  return twice;
}

/** Whether no two edges of a closed outline cross or touch, other than neighbours at their shared corner. */
export function simpleOutline(points: Array<[number, number]>): boolean {
  const n = points.length;
  const side = (a: number[], b: number[], c: number[]) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
  const within = (a: number[], b: number[], c: number[]) =>
    Math.min(a[0], b[0]) <= c[0] && c[0] <= Math.max(a[0], b[0]) && Math.min(a[1], b[1]) <= c[1] && c[1] <= Math.max(a[1], b[1]);
  for (let i = 0; i < n; i++) {
    const a = points[i], b = points[(i + 1) % n];
    if (a[0] === b[0] && a[1] === b[1]) return false;
    for (let j = i + 1; j < n; j++) {
      if (j === i + 1 || (i === 0 && j === n - 1)) continue;
      const c = points[j], d = points[(j + 1) % n];
      const [s1, s2, s3, s4] = [side(a, b, c), side(a, b, d), side(c, d, a), side(c, d, b)];
      if (s1 !== s2 && s3 !== s4) return false;
      if ((s1 === 0 && within(a, b, c)) || (s2 === 0 && within(a, b, d)) || (s3 === 0 && within(c, d, a)) || (s4 === 0 && within(c, d, b))) return false;
    }
  }
  return true;
}

/**
 * A hollow extrude's cavity outline: the anticlockwise `points` (metres) set in by a wall `wx` across x and `wy`
 * across y. In units of the wall (x / wx, y / wy) every edge moves 1 to its left and each corner goes where its two
 * moved edges meet, an exact mitre, as the MOO's `$blueprint:outline_inset` measures it. Undefined when the wall
 * does not fit: a corner turning right back, an edge that would shrink away or turn round, or an inset outline that
 * crosses itself or has no area.
 */
export function wallInset(points: Array<[number, number]>, wx: number, wy: number): Array<[number, number]> | undefined {
  const scaled = points.map(([x, y]): [number, number] => [x / wx, y / wy]);
  const n = scaled.length;
  const inner: Array<[number, number]> = [];
  for (let i = 0; i < n; i++) {
    const [ax, ay] = scaled[(i + n - 1) % n], [bx, by] = scaled[i], [cx, cy] = scaled[(i + 1) % n];
    const l1 = Math.hypot(bx - ax, by - ay), l2 = Math.hypot(cx - bx, cy - by);
    if (!(l1 > 0 && l2 > 0)) return undefined;
    // Left (inward) of an anticlockwise edge.
    const n1 = [(ay - by) / l1, (bx - ax) / l1], n2 = [(by - cy) / l2, (cx - bx) / l2];
    const along = 1 + n1[0] * n2[0] + n1[1] * n2[1];
    if (along <= 1e-9) return undefined;
    inner.push([bx + (n1[0] + n2[0]) / along, by + (n1[1] + n2[1]) / along]);
  }
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    if ((inner[j][0] - inner[i][0]) * (scaled[j][0] - scaled[i][0]) + (inner[j][1] - inner[i][1]) * (scaled[j][1] - scaled[i][1]) <= 0) {
      return undefined;
    }
  }
  if (!(outlineArea(inner) > 0) || !simpleOutline(inner)) return undefined;
  return inner.map(([u, v]) => [u * wx, v * wy]);
}

/** Why a hollow extrude's or sweep's `wall` (already a valid box-style wall) cannot be drawn; undefined when it can. */
function hollowProblem(value: Record<string, unknown>, shape: string, size: LayoutVector, wall: LayoutVector): string | undefined {
  if (shape === "extrude") {
    if (!(wall[0] > 0 && wall[1] > 0)) return 'an extrude\'s "wall" must be more than 0 across (along basis 1 and 2)';
    const outline = (value.outline as Array<[number, number]>).map(([x, y]): [number, number] => [x * size[0], y * size[1]]);
    if (!wallInset(outline, wall[0], wall[1])) {
      return '"wall" is too thick for the outline: set in by it, the outline would close up, turn back or cross itself';
    }
  }
  if (shape === "sweep") {
    const t = Math.min(...wall), r = Math.min(...(value.radius as number[])), aspect = (value.aspect as number | undefined) ?? 1;
    if (!(t > 0 && t < r && t < aspect * r)) {
      return `a sweep's "wall" (its thinnest, ${t}) must be more than 0 and less than its smallest radius (${r}) and that radius times its aspect (${aspect * r})`;
    }
  }
  return undefined;
}

const whole = (value: unknown): value is number => Number.isInteger(value);

/**
 * Why the fields of an extrude, sweep, loft or mesh, a box's `round` or a turned shape's `arc` cannot be drawn, as
 * docs/room-layout.md gives them; undefined when they can.
 */
function shapeFieldsProblem(value: Record<string, unknown>, shape: LayoutPartShape, size: LayoutVector): string | undefined {
  if (value.round !== undefined) {
    if (shape !== "box") return `"round" is only for a box, not a ${shape}`;
    if (!(finite(value.round) && value.round > 0 && value.round <= Math.min(...size) / 2 + 1e-9)) {
      return `"round" must be a positive number of metres, at most half the box's shortest side (${Math.min(...size) / 2})`;
    }
  }
  if (value.arc !== undefined) {
    if (!TURNED.includes(shape)) return `"arc" is only for ${TURNED.join(", ")}, not a ${shape}`;
    if (!(Array.isArray(value.arc) && value.arc.length === 2 && value.arc.every(finite) && value.arc[1] > 0 && value.arc[1] < 2 * Math.PI)) {
      return '"arc" must be [start, sweep] in radians, sweep more than 0 and less than a whole turn (2π)';
    }
  }
  if (value.smooth !== undefined && typeof value.smooth !== "boolean") return '"smooth" must be true or false';
  if (shape === "mesh") {
    if (value.wall !== undefined) return '"wall" is not for a mesh: its triangles are the whole surface';
    if (value.bevel !== undefined) return '"bevel" is only for an extrude, not a mesh';
    if (!(typeof value.mesh === "string" && MESH_URL.test(value.mesh))) {
      return '"mesh" must be the URL https://mongoose.world/cad/mesh/<16 lowercase hex digits>.json';
    }
    if (!(whole(value.tris) && value.tris >= 1 && value.tris <= MESH_MOST_TRIS)) return `"tris" must be a whole number from 1 to ${MESH_MOST_TRIS}`;
    const hull = value.hull;
    if (!(Array.isArray(hull) && hull.length >= 4 && hull.length <= 64 && hull.every((p) => vector(p) && p.every(fraction)))) {
      return '"hull" must be 4 to 64 [x, y, z] points, each from 0 to 1';
    }
    return undefined;
  }
  if (shape === "extrude") {
    if (!fractionPoints(value.outline, 3, 128)) return '"outline" must be 3 to 128 [x, y] pairs, each from 0 to 1';
    if (outlineArea(value.outline) <= 0) return '"outline" must run anticlockwise (it runs clockwise or has no area)';
    if (!simpleOutline(value.outline)) return '"outline" crosses or touches itself, or repeats a corner';
    const bevel = value.bevel;
    if (bevel !== undefined && !(Array.isArray(bevel) && bevel.length === 2 && bevel.every(finite) && bevel[0] >= 0 && bevel[1] >= 0 &&
      bevel[1] <= size[2] / 2 + 1e-9)) {
      return `"bevel" must be [inset, depth] in metres, neither negative, depth at most half the height (${size[2] / 2})`;
    }
    return undefined;
  }
  if (shape === "sweep") {
    const { path, radius, aspect } = value;
    if (!(Array.isArray(path) && path.length >= 2 && path.length <= 32 && path.every((p) => vector(p) && p.every(fraction)))) {
      return '"path" must be 2 to 32 [x, y, z] points, each from 0 to 1';
    }
    if (!(Array.isArray(radius) && radius.length === path.length && radius.every((r) => finite(r) && r > 0))) {
      return `"radius" must be one positive number of metres per path point (${path.length})`;
    }
    if (aspect !== undefined && !(finite(aspect) && aspect > 0)) return '"aspect" must be a positive number';
    return undefined;
  }
  if (shape === "loft") {
    const { sections, caps, holes } = value;
    if (!Array.isArray(sections) || sections.length < 2 || sections.length > 16) return '"sections" must be 2 to 16 sections';
    for (const [i, s] of sections.entries()) {
      if (!(record(s) && fraction(s.z) && fractionPoints(s.outline, 3, 48))) {
        return `section ${i} must be {"z": 0 to 1, "outline": 3 to 48 [x, y] pairs from 0 to 1}`;
      }
      if (outlineArea(s.outline) < -1e-9) return `section ${i}'s outline runs clockwise; it must run anticlockwise`;
    }
    const n = sections[0].outline.length;
    for (const [i, s] of sections.entries()) {
      if (s.outline.length !== n) return `section ${i} has ${s.outline.length} points; every section must have ${n}, as section 0 does`;
      if (i > 0 && !(s.z > sections[i - 1].z)) return `section ${i}'s z (${s.z}) must be above section ${i - 1}'s (${sections[i - 1].z})`;
    }
    if (caps !== undefined && !(caps === "both" || caps === "none" || caps === "top" || caps === "bottom")) {
      return '"caps" must be "both", "none", "top" or "bottom"';
    }
    if (holes !== undefined && !(Array.isArray(holes) && holes.every((h) => Array.isArray(h) && h.length === 4 && h.every(whole) &&
      h[0] >= 0 && h[0] < h[1] && h[1] < sections.length && h[2] >= 0 && h[2] < n && h[3] >= 0 && h[3] < n && h[2] !== h[3]))) {
      return `each of "holes" must be [s0, s1, i0, i1], whole numbers, 0 <= s0 < s1 <= ${sections.length - 1}, i0 and i1 from 0 to ${n - 1} and different`;
    }
  }
  return undefined;
}

/** Why a form part cannot be drawn (docs/room-layout.md), in words for the person who wrote it; undefined when it can. */
export function formPartProblem(value: unknown): string | undefined {
  if (!record(value)) return "a part must be an object";
  if (!vector(value.center)) return '"center" must be three numbers';
  if (!vector(value.size) || !value.size.every((n) => n > 0)) return '"size" must be three positive numbers';
  const shape = value.shape;
  if (typeof shape !== "string" || !SHAPES.includes(shape as LayoutPartShape)) {
    return `"shape" ${JSON.stringify(shape)} is not one the client draws (${SHAPES.join(", ")})`;
  }
  if (shape === "cone" && !fraction(value.top)) return 'a cone needs "top", from 0 to 1';
  if (shape === "lathe" && !(Array.isArray(value.profile) && value.profile.length >= 2 &&
    value.profile.every((point: unknown) => Array.isArray(point) && point.length === 2 && point.every(fraction)))) {
    return 'a lathe needs "profile", at least two [r, z] pairs, each from 0 to 1';
  }
  const fields = shapeFieldsProblem(value, shape as LayoutPartShape, value.size);
  if (fields) return fields;
  if (value.wall !== undefined) {
    const [a, b, c] = value.size;
    const closed = shape === "sphere" || shape === "capsule";
    if (!vector(value.wall) || !value.wall.every((n) => n >= 0) || 2 * value.wall[0] >= a || 2 * value.wall[1] >= b ||
      (closed ? 2 : 1) * value.wall[2] >= c) {
      return `"wall" must be three numbers of metres, none negative, leaving room inside the part (less than half its width and depth, and ${closed ? "half" : "all"} of its height)`;
    }
    const hollow = hollowProblem(value, shape, value.size, value.wall);
    if (hollow) return hollow;
  }
  if (value.basis !== undefined && !(Array.isArray(value.basis) && value.basis.length === 3 && value.basis.every(unit))) {
    return '"basis" must be three unit vectors';
  }
  const joint = value.joint;
  if (joint !== undefined && !(record(joint) && (joint.type === "hinge" || joint.type === "slide") && unit(joint.axis) &&
    (joint.type === "slide" || vector(joint.origin)) && pair(joint.range) && finite(joint.position) &&
    joint.position >= joint.range[0] - 1e-9 && joint.position <= joint.range[1] + 1e-9)) {
    return '"joint" must be a hinge (with "origin") or a slide, with a unit "axis", "range" [min, max] and a "position" inside it';
  }
  if (value.role !== undefined || value.label !== undefined) {
    if (typeof value.role !== "string" || !value.role.trim() || /[\r\n\0]/.test(value.role) ||
      typeof value.label !== "string" || !value.label.trim()) {
      return 'a part with a "role" or "label" needs both, as non-empty text on one line';
    }
  }
  const fitting = value.fitting;
  if (fitting === undefined) return undefined;
  if (!record(fitting) || !namedTarget(fitting) || typeof fitting.opened !== "boolean" || !Array.isArray(fitting.contents) ||
    !((!fitting.command || fitting.command === `${fitting.opened ? "close" : "open"} ${fitting.id}`) &&
      (fitting.opened || fitting.contents.length === 0) && fitting.contents.every((item: unknown) =>
        namedTarget(item) && (!item.command || item.command === `get ${item.id} from ${fitting.id}`)))) {
    return '"fitting" must name its object (id, name, lifetime, command), whether it is opened, and its contents (none while closed)';
  }
  return undefined;
}

/** Why a part list cannot be drawn: its first part the client cannot draw, by number and role, and why. */
export function formPartsProblem(value: unknown, frames = false): string | undefined {
  if (!Array.isArray(value)) return '"form_parts" must be a list';
  for (const [i, part] of value.entries()) {
    const problem = formPartProblem(part) ??
      (frames && !FRAME_NAMES.includes((part as { frame?: unknown }).frame as FrameName)
        ? `"frame" ${JSON.stringify((part as { frame?: unknown }).frame)} is not a body frame (${FRAME_NAMES.join(", ")})`
        : undefined);
    if (problem) return `part ${i}${record(part) && typeof part.role === "string" ? ` (${part.role})` : ""}: ${problem}`;
  }
  return undefined;
}

const validFormParts = (value: unknown): value is LayoutFormPart[] => formPartsProblem(value) === undefined;
const validFrameParts = (value: unknown): value is LayoutFramePart[] => formPartsProblem(value, true) === undefined;

/** Why a held thing cannot be drawn (docs/room-layout.md, "Body frames"); undefined when it can. */
export function heldProblem(value: unknown): string | undefined {
  if (!record(value)) return "a held thing must be an object";
  if (value.hand !== "main" && value.hand !== "off") return '"hand" must be "main" or "off"';
  if (typeof value.name !== "string") return '"name" must be text';
  if (typeof value.id !== "string" || !/^#\d+$/.test(value.id)) return '"id" must be an object number such as "#123"';
  if (typeof value.lifetime !== "string" || !value.lifetime) return '"lifetime" must be non-empty text';
  if (!vector(value.size) || !value.size.every((n) => n > 0)) return '"size" must be three positive numbers';
  if (!record(value.grip) || !vector(value.grip.center) || !unit(value.grip.axis)) return '"grip" must be {"center": three numbers, "axis": a unit vector}';
  if (Array.isArray(value.form_parts) && value.form_parts.length === 0) return '"form_parts" must hold at least one part';
  return formPartsProblem(value.form_parts);
}

/**
 * Why worn and held things on a person's `appearance` or a thing's `stand` would not be drawn, one line each: a
 * garment whose parts the client cannot draw (it is then coloured by area), a held thing it leaves out, a stand it
 * cannot read. Empty when everything is drawn.
 */
export function wornProblems(thing: Pick<LayoutThing, "appearance" | "stand">): string[] {
  const out: string[] = [];
  const check = (worn: unknown, whose: string) => {
    if (!record(worn)) return;
    if (Array.isArray(worn.garments)) {
      for (const [i, g] of worn.garments.entries()) {
        if (!record(g) || g.form_parts === undefined) continue;
        const problem = formPartsProblem(g.form_parts, true);
        if (problem) out.push(`${whose} garment ${i}${typeof g.name === "string" ? ` (${g.name})` : ""}: parts not drawn, coloured by area: ${problem}`);
      }
    }
    if (worn.held !== undefined && !Array.isArray(worn.held)) out.push(`${whose} "held" must be a list`);
    for (const [i, held] of (Array.isArray(worn.held) ? worn.held : []).entries()) {
      const problem = heldProblem(held);
      if (problem) out.push(`${whose} held ${i}${record(held) && typeof held.name === "string" ? ` (${held.name})` : ""}: not drawn: ${problem}`);
    }
  };
  check(thing.appearance, "appearance");
  if (thing.stand !== undefined) {
    if (!record(thing.stand) || !Array.isArray(thing.stand.garments)) out.push('"stand" not drawn: it must be {"garments": [...], "held"?: [...], "frames"?: [...]}');
    else {
      check(thing.stand, "stand");
      const problem = thing.stand.frames === undefined ? "no frames sent" : formPartsProblem(thing.stand.frames);
      if (problem) out.push(`stand figure not drawn: ${problem}`);
    }
  }
  return out;
}

/**
 * Worn and held things as the client can draw them: a garment whose parts it cannot draw keeps the garment without
 * its parts (it is then coloured by area), and a held thing it cannot draw is left out. Nothing else is checked.
 */
function wornAndHeld<T>(value: T): T {
  if (!record(value)) return value;
  const out: Record<string, unknown> = { ...value };
  if (Array.isArray(value.garments)) {
    out.garments = value.garments.map((g: unknown) => {
      if (!record(g) || g.form_parts === undefined || validFrameParts(g.form_parts)) return g;
      const { form_parts: _dropped, ...rest } = g;
      return rest;
    });
  }
  if (value.held !== undefined) out.held = Array.isArray(value.held) ? value.held.filter((held) => heldProblem(held) === undefined) : undefined;
  return out as T;
}

/** A thing as the client draws it: parts it cannot draw dropped, a stand it cannot read dropped, the person kept. */
function drawableThing(thing: LayoutThing, forms: (LayoutFormPart[] | undefined)[]): LayoutThing {
  const { form, ...out } = thing as LayoutThing & { form?: number };
  if (form !== undefined) out.form_parts = forms[form];
  else if (thing.form_parts !== undefined && !validFormParts(thing.form_parts)) out.form_parts = undefined;
  if (thing.appearance !== undefined) out.appearance = wornAndHeld(thing.appearance);
  if (thing.stand !== undefined) out.stand = record(thing.stand) && Array.isArray(thing.stand.garments) ? wornAndHeld(thing.stand) : undefined;
  return out;
}

/**
 * A received Room.Layout as the views draw it: a thing whose part list holds a part the client cannot draw has none,
 * and worn and held things it cannot draw are dropped as `wornProblems` says. Things that share one of the layout's
 * `forms` get that same list as their own `form_parts`; each list is checked once.
 */
export function drawableLayout(data: RoomLayout): RoomLayout {
  const { forms = [], ...layout } = data;
  const drawable = forms.map((parts) => (validFormParts(parts) ? parts : undefined));
  return { ...layout, things: data.things.map((thing) => drawableThing(thing, drawable)) };
}
const pair = (value: unknown): value is [number, number] =>
  Array.isArray(value) && value.length === 2 && value.every(finite) && value[1] >= value[0];
const shape = (value: unknown): value is LayoutShape => record(value) && (
  (Array.isArray(value.box) && value.box.length === 3 && value.box.every(pair)) ||
  (Array.isArray(value.sphere) && value.sphere.length === 2 && vector(value.sphere[0]) && finite(value.sphere[1]) && value.sphere[1] > 0)
);

export function isLayoutPose(pose: unknown): pose is LayoutPose {
  if (!record(pose)) return false;
  const q = pose.body_quaternion;
  return vector(pose.centre_m) && vector(pose.dimensions_m) && pose.dimensions_m.every((n) => n >= 0) &&
    typeof pose.box === "boolean" && Array.isArray(q) && q.length === 4 && q.every(finite) &&
    Number.isFinite(Math.hypot(...q)) && Math.hypot(...q) > 0 &&
    (pose.figure_height_m === undefined || (finite(pose.figure_height_m) && pose.figure_height_m > 0)) &&
    (pose.posture === undefined || pose.posture === "standing" || pose.posture === "sitting" || pose.posture === "reclining");
}

function body(value: unknown): value is LayoutBody {
  return record(value) && typeof value.id === "string" && typeof value.lifetime === "string" && isLayoutPose(value.pose) &&
    Array.isArray(value.shapes) && value.shapes.every(shape) &&
    (value.form_parts === undefined || validFormParts(value.form_parts)) &&
    (value.front === undefined || (record(value.front) && vector(value.front.axis) &&
      finite(value.front.yaw) && typeof value.front.direction === "string")) &&
    (value.relation === undefined || (record(value.relation) && typeof value.relation.kind === "string" &&
      typeof value.relation.target === "string" && typeof value.relation.text === "string"));
}

function layoutUpdate(value: unknown): value is RoomLayoutUpdate {
  return record(value) && finite(value.num) && typeof value.room_lifetime === "string" &&
    Array.isArray(value.bodies) && value.bodies.every(body);
}

const actionMotion = (value: unknown): value is ActionMotion =>
  record(value) && finite(value.period) && value.period >= 0 && (value.start === undefined || (finite(value.start) && value.start >= 0 && value.start < 1)) &&
  (value.moving === undefined || finite(value.moving)) && (value.flow === undefined || finite(value.flow)) && Array.isArray(value.parts) && value.parts.length > 0 &&
  value.parts.every((row) => record(row) && typeof row.part === "string" && (row.at === undefined || vector(row.at)) && (row.on === undefined || typeof row.on === "string") &&
    (row.with === undefined || (Array.isArray(row.with) && row.with.every((role) => typeof role === "string"))) && Array.isArray(row.keys) && row.keys.length > 0 &&
    row.keys.every((key, i, keys) => Array.isArray(key) && key.length === 2 && finite(key[0]) && key[0] >= 0 && key[0] < 1 &&
      (i === 0 || key[0] > keys[i - 1][0]) && vector(key[1])));

function roomActionData(value: unknown): value is RoomAction {
  return record(value) && finite(value.num) && typeof value.room_lifetime === "string" &&
    typeof value.id === "string" && typeof value.lifetime === "string" &&
    typeof value.action === "string" && typeof value.name === "string" &&
    finite(value.seconds) && value.seconds >= 0 && (value.target === undefined || typeof value.target === "string") &&
    (value.motion === undefined || actionMotion(value.motion));
}

const weatherUpdate = (value: unknown): value is RoomWeatherUpdate =>
  record(value) && finite(value.num) && typeof value.room_lifetime === "string" && record(value.weather) && record(value.light);

const beyondUpdate = (value: unknown): value is RoomBeyondUpdate =>
  record(value) && finite(value.num) && typeof value.room_lifetime === "string" && Array.isArray(value.beyond) &&
  value.beyond.every((entry) => record(entry) && typeof entry.exit === "string" && vector(entry.at) && record(entry.layout) &&
    finite(entry.layout.num) && vector(entry.layout.size) && Array.isArray(entry.layout.things) && Array.isArray(entry.layout.exits));

const GMCPRoomBase = GMCPPackage.with({
  packageName: "Room",
  messages: [
    inbound(roomInfo),
    inbound(roomWrongDir),
    inbound(roomPlayers),
    inbound(roomAddPlayer),
    inbound(roomRemovePlayer),
    inbound(roomLayout),
    inbound(roomLayoutUpdate),
    inbound(roomAction),
    inbound(roomWeatherUpdate),
    inbound(roomBeyondUpdate),
  ] as const,
});

export class GMCPRoom extends GMCPRoomBase {
  /** 2: takes each distinct part list once, in a layout's `forms`. */
  override readonly packageVersion = 2;
  public name: string = "";
  public id: string = "";
  public exits: string[] = [];
  public people: string[] = [];

  constructor(client: ConstructorParameters<typeof GMCPRoomBase>[0]) {
    super(client);
    this.on("info", (data) => this.handleInfo(data));
    this.on("wrongDir", (data) => this.handleWrongDir(data));
    this.on("players", (data) => this.handlePlayers(data));
    this.on("addPlayer", (data) => this.handleAddPlayer(data));
    this.on("removePlayer", (data) => this.handleRemovePlayer(data));
    this.on("layout", (data) => useRoomStore.getState().setRoomLayout(drawableLayout(data)));
    this.on("layoutUpdate", (data) => {
      if (layoutUpdate(data)) useRoomStore.getState().updateRoomLayout(data);
    });
    this.on("action", (data) => {
      if (roomActionData(data)) {
        const { tool, ...action } = data;
        // A tool that cannot be drawn is left out; the body still moves.
        useRoomStore.getState().setRoomAction(tool === undefined || heldProblem(tool) ? action : { ...action, tool });
      }
    });
    this.on("weather", (data) => {
      if (weatherUpdate(data)) useRoomStore.getState().setRoomWeather(data);
    });
    this.on("beyond", (data) => {
      if (!beyondUpdate(data)) return;
      useRoomStore.getState().setRoomBeyond({ ...data, beyond: data.beyond.map((entry) => ({ ...entry, layout: drawableLayout(entry.layout) })) });
    });
  }

  handleInfo(data: GMCPMessageRoomInfo): void {
    this.name = data.name;
    this.id = data.num.toString(); // Store as string if needed elsewhere
    useSessionStore.getState().setRoomId(this.id);
    // setRoomInfo replaces the room and clears the player list for the new room.
    useRoomStore.getState().setRoomInfo(data);
    // TODO: Update other room properties (exits, area, etc.) based on data
    console.log("Received Room.Info:", data);
  }

  handleWrongDir(direction: string): void {
    console.log(`Received Room.WrongDir: ${direction}`);
    // TODO: Indicate failed movement attempt in UI?
  }

  handlePlayers(players: RoomPlayer[]): void {
    console.log("Received Room.Players:", players);
    useRoomStore.getState().setRoomPlayers(players);
  }

  handleAddPlayer(player: RoomPlayer): void {
    console.log("Received Room.AddPlayer:", player);
    useRoomStore.getState().addPlayer(player);
  }

  handleRemovePlayer(playerName: string): void {
    // playerName is the ID (name property of RoomPlayer)
    // Docs example shows just the name string
    console.log("Received Room.RemovePlayer:", playerName);
    useRoomStore.getState().removePlayer(playerName);
  }

  override reset(): void {
    this.name = "";
    this.id = "";
    this.exits = [];
    this.people = [];
    useRoomStore.getState().reset();
    useMapStore.getState().reset();
  }
}
