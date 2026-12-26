import * as THREE from "three";
import { colourHex, hexToNumber } from "../avatar/colour";
import { type FigureParams, type Footprint, figureParams, UNCOLOURED_GARMENT, wornParts } from "../avatar/figure";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { type FinishResponse, type FinishSlot, isLayoutPose, type LayoutFormPart, FRAME_NAMES, type FrameName, type LayoutFramePart, type LayoutHeld, type LayoutPose, type LayoutStand, type LayoutThing, type LayoutVector, finishSurface, materialLook, type MaterialLook, materialSurface, type MaterialSurface, partEmits, partMaterial, type RoomLayout, roomFinish, roomLight, roomWeather, sideOpen, thingColours, thingLight } from "../gmcp/Room";
import { type BodyFrame, type BodyFrames, figureFrames, frameMatrix, sentFrames } from "./bodyFrames";
import { ownForm } from "./formFigure";
import { FigureCache, figureMesh, headOutline, limbOfFrame, standParts } from "./figureMesh";
import { CREASE_DEGREES, extrudeGeometry, loftGeometry, roundedBoxGeometry, sweepGeometry } from "./partShapes";
import { followMeshFile, meshPartGeometry } from "./meshFiles";
import { adaptedColour } from "./chromaticAdaptation";
import { kelvinColour, luminance } from "./lightColour";
import { emitterLuminance, ev100, FILL_LUX, meteredLuminance, placedLights, roomExposure } from "./lightUnits";
import { moveThingLights, type RoomLights, roomLights } from "./roomLighting";
import { applySurface, markSurfaceGrain, thingSurface } from "./roomSurface";
import { poolMeshes } from "./pools";
import { clearLayered, type Layered, layMatter } from "./matter";
import { glowStrength } from "./heat";

export { FigureCache };
import {
  type Bounds,
  type Box,
  exitWall,
  floorOutline,
  outlineDoor,
  isPerson,
  mainComponent,
  partProfile,
  posedPart,
  type PlacedThing,
  scaleBarLength,
  thingForm,
  type Wall,
} from "./roomLayout";

/** Steps round a round part. */
const PART_SEGMENTS = 32;
/** A turn in a round part's outline sharper than this is drawn as an edge, not shaded round. */
const CREASE = Math.cos((CREASE_DEGREES * Math.PI) / 180);

/**
 * A form part's surface in its unit box (-0.5 to 0.5 on each axis, its axis along z), for the mesh's
 * basis-and-size matrix to stretch into place: a box, a box with rounded edges, an open box with floor and four
 * walls, a round part's outline (`partProfile`) revolved about z (or the `arc` of it), an extrude, a sweep or a
 * loft (partShapes.ts), or a mesh's own triangles (its hull until its file arrives: see `followMeshFile`).
 * `userData.open` marks an open skin, seen from both sides.
 */
export function partGeometry(part: LayoutFormPart): THREE.BufferGeometry {
  if (part.shape === "mesh") return meshPartGeometry(part);
  if (part.shape === "extrude") return extrudeGeometry(part);
  if (part.shape === "sweep") return sweepGeometry(part);
  if (part.shape === "loft") return loftGeometry(part);
  if (part.shape === "box" && part.round) return roundedBoxGeometry(part);
  const profile = partProfile(part);
  if (profile) return revolve(profile, part.arc);
  if (!part.wall) return new THREE.BoxGeometry(1, 1, 1);
  const tx = part.wall[0] / part.size[0], ty = part.wall[1] / part.size[1], tz = part.wall[2] / part.size[2];
  const slabs = ([
    [-0.5, 0.5, -0.5, 0.5, -0.5, -0.5 + tz],
    [-0.5, -0.5 + tx, -0.5, 0.5, -0.5 + tz, 0.5],
    [0.5 - tx, 0.5, -0.5, 0.5, -0.5 + tz, 0.5],
    [-0.5 + tx, 0.5 - tx, -0.5, -0.5 + ty, -0.5 + tz, 0.5],
    [-0.5 + tx, 0.5 - tx, 0.5 - ty, 0.5, -0.5 + tz, 0.5],
  ] as const).filter(([x0, x1, y0, y1, z0, z1]) => x1 > x0 && y1 > y0 && z1 > z0)
    .map(([x0, x1, y0, y1, z0, z1]) => new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  const open = mergeGeometries(slabs);
  for (const slab of slabs) slab.dispose();
  return open;
}

/**
 * Puts a part's mesh where its joint has it at `position` (the joint's own unless given), in its host's frame.
 * The matrix is set whole: nested rotations and unequal scales can produce non-orthogonal edges.
 */
function placePart(mesh: THREE.Mesh, part: LayoutFormPart, position = part.joint?.position ?? 0): void {
  const { center, basis } = posedPart(part, position);
  mesh.matrix.makeBasis(new THREE.Vector3(...basis[0]), new THREE.Vector3(...basis[1]), new THREE.Vector3(...basis[2]))
    .scale(new THREE.Vector3(...part.size)).setPosition(...center);
  mesh.userData.jointAt = position;
}

/** How long a jointed part takes to swing or slide to its new position, milliseconds. */
export const JOINT_ANIMATION_MS = 250;

/** How long a moved part swings for: none when the system asks for reduced motion, else JOINT_ANIMATION_MS. */
export function jointSwingMs(matchMedia: ((query: string) => { matches: boolean }) | undefined): number {
  return matchMedia?.("(prefers-reduced-motion: reduce)").matches ? 0 : JOINT_ANIMATION_MS;
}

/** Each jointed part's drawn position, by thing and role (or drawer), so a rebuilt scene can move on from it. */
export function jointPositions(room: RoomScene): Map<string, number> {
  const at = new Map<string, number>();
  room.root.traverse((object) => {
    if (object.userData.joint) at.set(object.userData.joint.key, object.userData.jointAt);
  });
  return at;
}

/**
 * Swings or slides each jointed part of `room` from where it was drawn before (`before`, from `jointPositions`)
 * to its position now over `duration` ms. Step before drawing; true asks for another frame.
 * Parts that were not drawn before, or have not moved, stay put; a zero duration moves nothing.
 */
export function animateJoints(
  room: RoomScene,
  before: Map<string, number>,
  duration = JOINT_ANIMATION_MS,
): ((time: number) => boolean) | null {
  if (!before.size || duration <= 0) return null;
  const moving: Array<{ mesh: THREE.Mesh; part: LayoutFormPart; from: number; to: number }> = [];
  room.root.traverse((object) => {
    const joint = object.userData.joint as { key: string; part: LayoutFormPart } | undefined;
    const from = joint && before.get(joint.key);
    if (!joint || from === undefined || !(object instanceof THREE.Mesh)) return;
    const to = joint.part.joint?.position ?? 0;
    if (from !== to) moving.push({ mesh: object, part: joint.part, from, to });
  });
  if (!moving.length) return null;
  let start: number | undefined;
  const step = (time: number) => {
    start ??= time;
    const t = Math.min(1, (time - start) / duration);
    // Eased in and out.
    const eased = t * t * (3 - 2 * t);
    for (const { mesh, part, from, to } of moving) {
      placePart(mesh, part, from + (to - from) * eased);
      mesh.updateMatrixWorld(true);
    }
    return t < 1;
  };
  for (const { mesh, part, from } of moving) {
    placePart(mesh, part, from);
    mesh.updateMatrixWorld(true);
  }
  return step;
}

/**
 * `[rx, ry, z]` points revolved about z, with an elliptic cross-section where rx and ry differ: all the way round, or
 * through an `arc` `[start, sweep]` radians from +x toward +y (angles on the circle the ellipse is stretched from),
 * closed on both cut faces. The outline always begins and ends on the axis, so with the axis it bounds a cut face.
 */
function revolve(profile: Array<[number, number, number]>, arc?: [number, number]): THREE.BufferGeometry {
  if (!arc) return revolveWhole(profile);
  const [start, sweep] = arc;
  const segments = Math.max(2, Math.ceil((PART_SEGMENTS * sweep) / (2 * Math.PI)));
  const turned = turn(creased(profile), segments, start, sweep);
  turned.deleteAttribute("uv");
  const pieces = [turned, cutFace(profile, start, -1), cutFace(profile, start + sweep, 1)];
  const geometry = mergeGeometries(pieces);
  for (const piece of pieces) piece.dispose();
  return geometry;
}

/** A profile with each sharp turn's point repeated, so each side of the edge gets its own normal. */
function creased(profile: Array<[number, number, number]>): Array<[number, number, number]> {
  const path: Array<[number, number, number]> = [];
  profile.forEach((point, i) => {
    path.push(point);
    const before = profile[i - 1], after = profile[i + 1];
    if (!before || !after) return;
    const a = [point[0] - before[0], point[2] - before[2]], b = [after[0] - point[0], after[2] - point[2]];
    const la = Math.hypot(a[0], a[1]), lb = Math.hypot(b[0], b[1]);
    if (la > 0 && lb > 0 && (a[0] * b[0] + a[1] * b[1]) / (la * lb) < CREASE) path.push(point);
  });
  return path;
}

/** `path` turned about z through `length` radians from `start` (from +x toward +y) in `segments` steps, stretched to its ellipses. */
function turn(path: Array<[number, number, number]>, segments: number, start = 0, length = 2 * Math.PI): THREE.BufferGeometry {
  // LatheGeometry turns about y from its +z; a quarter turn about x puts that axis on z with the height kept, and its
  // angle then runs from +y: a quarter turn behind ours.
  const geometry = new THREE.LatheGeometry(path.map(([r, , z]) => new THREE.Vector2(r / 2, z)), segments, start + Math.PI / 2, length)
    .rotateX(Math.PI / 2);
  const position = geometry.getAttribute("position");
  for (let k = 0; k < position.count; k++) {
    const [rx, ry] = path[k % path.length];
    if (rx > 0) position.setY(k, (position.getY(k) * ry) / rx);
  }
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * The flat face where an arc is cut at `angle`: the profile with the axis bounding it, facing back round the turn
 * (`facing` -1, the start) or on round it (1, the end).
 */
function cutFace(profile: Array<[number, number, number]>, angle: number, facing: -1 | 1): THREE.BufferGeometry {
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const points = profile
    .map(([rx, ry, z]) => ({ at: new THREE.Vector3((rx / 2) * cos, (ry / 2) * sin, z), flat: new THREE.Vector2(Math.hypot(rx * cos, ry * sin) / 2, z) }))
    .filter((p, i, all) => p.flat.distanceTo(all[(i + 1) % all.length].flat) > 1e-9);
  const outward = new THREE.Vector3(-sin, cos, 0).multiplyScalar(facing);
  const positions: number[] = [];
  const normals: number[] = [];
  const ab = new THREE.Vector3(), ac = new THREE.Vector3(), n = new THREE.Vector3();
  for (const triangle of THREE.ShapeUtils.triangulateShape(points.map((p) => p.flat), [])) {
    let [a, b, c] = triangle.map((i) => points[i].at);
    n.crossVectors(ab.subVectors(b, a), ac.subVectors(c, a));
    if (n.dot(outward) < 0) [b, c] = [c, b];
    n.crossVectors(ab.subVectors(b, a), ac.subVectors(c, a)).normalize();
    for (const p of [a, b, c]) {
      positions.push(p.x, p.y, p.z);
      normals.push(n.x, n.y, n.z);
    }
  }
  const face = new THREE.BufferGeometry();
  face.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  face.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  face.setIndex(positions.map((_, i) => i).slice(0, positions.length / 3));
  return face;
}

/** `[rx, ry, z]` points revolved all the way about z, with an elliptic cross-section where rx and ry differ. */
function revolveWhole(profile: Array<[number, number, number]>): THREE.BufferGeometry {
  // A sharp turn keeps an edge: its point is repeated so each side gets its own normal.
  const path = creased(profile);
  // Its seam where it always was (LatheGeometry's own start).
  const geometry = turn(path, PART_SEGMENTS, -Math.PI / 2);
  // The first and last rings of the turn are the same points: shade them alike so no seam shows.
  const normal = geometry.getAttribute("normal");
  const seam = new THREE.Vector3(), other = new THREE.Vector3();
  for (let j = 0; j < path.length; j++) {
    const last = PART_SEGMENTS * path.length + j;
    seam.fromBufferAttribute(normal, j).add(other.fromBufferAttribute(normal, last)).normalize();
    normal.setXYZ(j, seam.x, seam.y, seam.z);
    normal.setXYZ(last, seam.x, seam.y, seam.z);
  }
  return geometry;
}

/**
 * The Room.Layout room as a three.js scene, built from `placeThings` output.
 * The scene uses the MOO frame as it is (x east, y north, z up, metres; the
 * camera's up is +z), so no coordinate is converted. Things are drawn by what
 * they are (`thingForm`) and coloured by their main material.
 */

export type CameraMode = "dollhouse" | "eyes";

/** A thing or part whose material has no measured look (or that sends no material) is drawn in this, plain. */
export const NEUTRAL = 0xb8b2a6;

/**
 * How a surface takes the light. `clearcoat` is a thin glossy layer over it (varnish, glaze), `sheen` the soft
 * edge light of fabric, `opacity` below 1 lets what is behind show through, `transmission` lets light pass through it
 * refracted by `ior` (glass, water, ice: three.js's physical transmission). A surface that lets light through casts no
 * shadow. Nothing glows of itself: only a thing that sends a light (`thingLight`) emits.
 */
export interface Surface {
  roughness: number;
  metalness: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  sheen?: number;
  opacity?: number;
  transmission?: number;
  ior?: number;
  /** For a transmissive surface: the colour (sRGB) white light takes after `attenuationDistance` metres inside it. */
  attenuationColour?: number;
  attenuationDistance?: number;
}

/** Everything without a measured look: matte, as every surface was before materials were sent. */
export const PLAIN_SURFACE: Surface = { roughness: 0.8, metalness: 0.05 };

/**
 * A surface by its sent `response`, for a room finish or a material's measured look. The MOO sends the word, not
 * numbers; these are the client's rendering of each word: matte rough, satin half, gloss smooth under a clear coat,
 * metal a metal, glass transmissive.
 */
export const RESPONSE_SURFACES: Readonly<Record<FinishResponse, Surface>> = {
  matte: { roughness: 0.9, metalness: 0 },
  satin: { roughness: 0.5, metalness: 0 },
  gloss: { roughness: 0.15, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 },
  metal: { roughness: 0.3, metalness: 1 },
  glass: { roughness: 0.02, metalness: 0, transmission: 1, ior: 1.5 },
};

/** How a thing or part is drawn: its colour (sRGB, as a number) and how its surface takes the light. */
export interface Look {
  colour: number;
  surface: Surface;
}

export const NEUTRAL_LOOK: Look = { colour: NEUTRAL, surface: PLAIN_SURFACE };

/** three.js's physical material takes an index of refraction from 1 to 2.333. */
const MAX_IOR = 2.333;

/**
 * A material's measured look as drawn. Its `response` picks the surface (`RESPONSE_SURFACES`).
 * - A metal's colour is its specular colour at normal incidence: the sent colour (whose luminance is `reflectance`,
 *   for steel and aluminium measured off finished, rough surfaces) scaled in linear light so its luminance is `f0`.
 * - A glass (clear dielectric: glass, water, a gas) sends the colour of its surface reflection, which the physical
 *   material already makes from its index of refraction; the body itself is drawn clear, its index of refraction
 *   from `f0` (Fresnel at normal incidence: n = (1 + sqrt f0) / (1 - sqrt f0)), tinted inside by
 *   `attenuation_colour` over `attenuation_m` where they are sent (coffee, wine, tinted glass).
 * - Anything else is drawn in its sent colour.
 */
export function measuredLook(look: MaterialLook): Look {
  const surface = RESPONSE_SURFACES[look.response];
  if (look.response === "glass") {
    const r = look.f0 === undefined ? undefined : Math.sqrt(look.f0);
    return { colour: 0xffffff, surface: {
      ...surface,
      ...(r === undefined ? {} : { ior: Math.min(MAX_IOR, (1 + r) / (1 - r)) }),
      ...(look.attenuation_colour ? { attenuationColour: hexToNumber(look.attenuation_colour) } : {}),
      ...(look.attenuation_m ? { attenuationDistance: look.attenuation_m } : {}),
    } };
  }
  if (look.response === "metal" && look.f0 !== undefined && look.reflectance > 0) {
    const c = new THREE.Color(look.colour).multiplyScalar(look.f0 / look.reflectance);
    return { colour: new THREE.Color(Math.min(1, c.r), Math.min(1, c.g), Math.min(1, c.b)).getHex(), surface };
  }
  return { colour: hexToNumber(look.colour), surface };
}

/** A thing's look: its largest material's measured look, else NEUTRAL_LOOK. */
export function thingLook(thing: LayoutThing): Look {
  const component = mainComponent(thing);
  const look = component ? materialLook(component) : undefined;
  return look ? measuredLook(look) : NEUTRAL_LOOK;
}

/**
 * The look of a thing drawn without form parts: its first authored colour (`thingColours`) over its material's
 * measured colour, the material's surface kept; else `thingLook`. A thing with form parts is coloured by its parts.
 */
export function wholeThingLook(thing: LayoutThing): Look {
  const look = thingLook(thing);
  const [first] = thingColours(thing);
  return first ? { colour: hexToNumber(first.hex), surface: look.surface } : look;
}

/**
 * A form part's look. A part made of something draws as its material's measured look (NEUTRAL_LOOK when that has
 * none); a part that sends no material draws as `fallback` (the thing's look; a garment's colour for a worn part).
 * A sent part `colour` wins over the colour either way.
 */
export function partLook(part: LayoutFormPart, fallback: Look): Look {
  const material = partMaterial(part);
  const base = material ? (material.look ? measuredLook(material.look) : NEUTRAL_LOOK) : fallback;
  const hex = colourHex(part.colour);
  return hex ? { colour: hexToNumber(hex), surface: base.surface } : base;
}

/**
 * How far light travels inside a part, as three.js's `thickness` (in the mesh's own units, which three.js scales by
 * the mesh's matrix). A part's mesh is its unit box stretched by `size`, so 1 is the part's own extent: through its
 * thinnest axis, its smallest dimension (a pane is thin, a cup of coffee deep). A hollow part's light crosses only its
 * wall: its thinnest wall over that axis's size.
 */
export function partThickness(part: LayoutFormPart): number {
  const wall = part.wall;
  if (!wall) return 1;
  return Math.min(...wall.map((w, i) => w / part.size[i]).filter((t) => t > 0), 1);
}

/** How far light travels inside a thing drawn at its real size (its boxes): its smallest dimension, metres. */
const boundsThickness = (b: Bounds): number => Math.max(0.01, Math.min(b.x1 - b.x0, b.y1 - b.y0, b.z1 - b.z0));

export const PERSON_COLOUR = 0x4ade80;
export const YOU_COLOUR = 0x5ba0ff;
export const DOORWAY_COLOUR = 0xfb923c;
const FLOOR_COLOUR = 0x34343f;
const WALL_COLOUR = 0xd9d4ca;
const CEILING_COLOUR = 0xc8c4bb;
const FRAME_COLOUR = 0x3a2a1a;
/** A door's knob: drawn by the client, not sent, so it has no material of its own. */
const KNOB_COLOUR = 0xc9a648;
const SCREEN_COLOUR = 0x101014;

/** Wall thickness, outside the room's box. */
export const WALL_THICKNESS = 0.08;
/** How high a wall facing the dollhouse camera stays, so it does not hide the room. */
export const CUT_WALL_HEIGHT = 0.3;
export const DEFAULT_EYE_HEIGHT = 1.6;
/** Vertical fields of view, degrees: the dollhouse, and your eyes (about what a person takes in without turning). */
export const DOLLHOUSE_FOV = 50;
export const EYES_FOV = 70;

export interface RoomSceneInput {
  layout: RoomLayout;
  placed: PlacedThing[];
  youId: string;
  /** Figure geometries kept across rebuilds; without one, every figure is built afresh and freed with the scene. */
  figures?: FigureCache;
  /** Drawn at this exposure instead of the room's own: a room seen from another (`nextRoom.ts`). */
  exposure?: number;
}

const hexString = (colour: number) => `#${colour.toString(16).padStart(6, "0")}`;

export interface RoomScene {
  root: THREE.Group;
  /** Each wall's group, origin on the floor, so scaling z cuts it low. */
  walls: Record<Wall, THREE.Group>;
  ceiling: THREE.Mesh;
  /** The doorway openings and floor hatches; each has `userData.exit`, the exit's name. */
  exits: THREE.Object3D[];
  /** Each thing's and arrival's group by id; `userData.form` says how it was drawn. */
  things: Map<string, THREE.Group>;
  /**
   * What each thing's or arrival's label sits just above on screen: a person's head outline,
   * the middle of a thing's top. The first point is where the label hangs.
   */
  labelPoints: Map<string, THREE.Vector3[]>;
  /** The room's lights from the wire (`roomLights`), and the sky dome when daylight reaches it. */
  lights: RoomLights;
  /** This room's exposure (`roomExposure`), already applied to its lights and glows (pre-exposure). */
  exposure: number;
  /** Each person's head as drawn (everything above the chin: hair, hat, antlers), as its box's eight corners. */
  heads: Map<string, THREE.Vector3[]>;
  /**
   * Each person's floor ring, shown by `updateTinyMarkers` while their figure is too small to find in the picture. The
   * rings sit outside the things' groups, so no ray cast at the things meets one and no figure's drawn box includes one.
   */
  markers: Map<string, THREE.Mesh>;
  /** Each pool on the floor by its thing's id (`updateRoomPools`), and what they were drawn from. */
  pools: Map<string, THREE.Mesh>;
  poolsAs: string;
  /** What lies on the things and the room itself, and the things' damage and heat (`updateRoomMatter`). */
  matter: Map<string, Layered>;
  /** What is seen through the doorways (`showNextRooms`), inside `root`; shown from your eyes only. */
  next?: THREE.Group;
}

/** The box round a figure geometry's vertices above `chin`, worked out once per geometry. */
function headBox(geometry: THREE.BufferGeometry, chin: number): THREE.Box3 {
  const kept = geometry.userData.headBox as { chin: number; box: THREE.Box3 } | undefined;
  if (kept && kept.chin === chin) return kept.box;
  const box = new THREE.Box3();
  const position = geometry.getAttribute("position");
  const v = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i);
    if (v.z >= chin) box.expandByPoint(v);
  }
  // Nothing above the chin (an animal fitted lower than its box): the whole figure counts as its head.
  if (box.isEmpty() && position.count > 0) box.setFromBufferAttribute(position as THREE.BufferAttribute);
  geometry.userData.headBox = { chin, box };
  return box;
}

const boxCorners = (b: THREE.Box3): THREE.Vector3[] =>
  [0, 1, 2, 3, 4, 5, 6, 7].map((i) => new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z));

/** How rough a crystal body's surface is (a figure's is 0.8): low enough for a sheen on its faces. */
export const CRYSTAL_ROUGHNESS = 0.35;

/** Builds meshes, sharing one material per colour within a scene. */
class Builder {
  private materials = new Map<string, THREE.Material>();

  /**
   * `exposure` is the room's (`roomExposure`): glows are stored pre-exposed, as every light is (`roomLights`), and in
   * the colour the eye sees them after `adaptation` (`RoomLights.adaptation`).
   */
  constructor(private figures?: FigureCache, private exposure = 1, private adaptation = new THREE.Matrix3()) {}

  /**
   * A surface in `colour` that takes the light as `surface` (PLAIN_SURFACE when none is given). `opacity`
   * overrides the surface's. `glow` makes it emit: luminance in cd/m^2 in a linear colour of luminance 1, for a thing
   * that sends a light (`emitter`, marked `userData.emitter`) or a running screen. A see-through surface shows both its
   * faces and casts no shadow (`userData.castsShadow`); `doubleSided` shows both faces of an open skin, whose inside is
   * seen through its openings. `thickness` is how far light travels inside a transmissive surface, in the mesh's own
   * units (`partThickness`, `boundsThickness`; 0.01 when not given). Every surface is lit and mirrored by the room's captured light
   * (`captureRoomLight`), set after the scene is built. `detail` is the material's sent microstructure, drawn by
   * `applySurface` (roomSurface.ts); a mesh drawn with it is marked by `markSurfaceGrain` once the scene is built.
   */
  material(colour: number, options: { opacity?: number; surface?: Surface; glow?: Glow; doubleSided?: boolean; thickness?: number; detail?: MaterialSurface } = {}): THREE.Material {
    const surface = options.surface ?? PLAIN_SURFACE;
    const opacity = options.opacity ?? surface.opacity;
    const glow = options.glow;
    const thickness = surface.transmission ? options.thickness ?? 0.01 : 0;
    const key = `${colour}:${opacity ?? 1}:${JSON.stringify(surface)}:${thickness}:${glow ? `${glow.colour}:${glow.luminance}:${glow.emitter}` : ""}:${options.doubleSided ? 2 : 1}:${JSON.stringify(options.detail ?? null)}`;
    let material = this.materials.get(key);
    if (!material) {
      const emitted = glow && adaptedColour(this.adaptation, glow.colour);
      const params: THREE.MeshStandardMaterialParameters = {
        color: colour,
        roughness: surface.roughness,
        metalness: surface.metalness,
        transparent: opacity !== undefined,
        opacity: opacity ?? 1,
        emissive: emitted ? new THREE.Color().setRGB(...emitted, THREE.LinearSRGBColorSpace) : 0x000000,
        emissiveIntensity: glow && emitted ? glowStrength(emitted, glow.luminance, this.exposure) : 1,
        depthWrite: opacity === undefined,
      };
      material = surface.clearcoat || surface.sheen || surface.transmission || options.detail?.anisotropy
        ? new THREE.MeshPhysicalMaterial({
          ...params,
          clearcoat: surface.clearcoat ?? 0,
          clearcoatRoughness: surface.clearcoatRoughness ?? 0,
          sheen: surface.sheen ?? 0,
          sheenRoughness: 0.8,
          sheenColor: new THREE.Color(colour).lerp(new THREE.Color(0xffffff), 0.3),
          transmission: surface.transmission ?? 0,
          ior: surface.ior ?? 1.5,
          thickness,
          attenuationColor: new THREE.Color(surface.attenuationColour ?? 0xffffff),
          attenuationDistance: surface.attenuationDistance ?? Infinity,
        })
        : new THREE.MeshStandardMaterial(params);
      if (glow?.emitter) material.userData.emitter = true;
      if (options.doubleSided || ((surface.opacity !== undefined || surface.transmission) && options.opacity === undefined)) {
        material.side = THREE.DoubleSide;
        // A see-through thing's base, or an open skin's inside, may lie in the floor's (or a shelf's) plane: pulled a
        // hair toward the camera, it wins over that face instead of striping with it. The selection glow's offset is
        // larger still.
        material.polygonOffset = true;
        material.polygonOffsetFactor = -1;
        material.polygonOffsetUnits = -1;
      }
      material.userData.castsShadow = opacity === undefined && !surface.transmission;
      if (options.detail) applySurface(material as THREE.MeshStandardMaterial, options.detail);
      this.materials.set(key, material);
    }
    return material;
  }

  /** A box between two corners, no side thinner than 1 cm. */
  box(b: Bounds, material: THREE.Material, part: string): THREE.Mesh {
    const size = (lo: number, hi: number) => Math.max(0.01, hi - lo);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(size(b.x0, b.x1), size(b.y0, b.y1), size(b.z0, b.z1)), material);
    mesh.position.set((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2);
    mesh.userData.part = part;
    return mesh;
  }

  sphere(centre: LayoutVector, r: number, material: THREE.Material, part: string): THREE.Mesh {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(Math.max(0.01, r), 24, 16), material);
    mesh.position.set(centre[0], centre[1], centre[2]);
    mesh.userData.part = part;
    return mesh;
  }

  /**
   * One material for every figure: each part's colour is in the geometry's vertex colours. A body with a crystal
   * covering gets a second, glossy one with flat shading, so its cut faces catch the light as crystal does.
   */
  figureMaterial(crystal = false): THREE.Material {
    const key = crystal ? "figure-crystal" : "figure";
    let material = this.materials.get(key);
    if (!material) {
      material = crystal
        ? new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: CRYSTAL_ROUGHNESS, metalness: 0, flatShading: true })
        : new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.8, metalness: 0.05 });
      this.materials.set(key, material);
    }
    return material;
  }

  /** A thing's or a living body's form, each part a mesh in its own frame (`center` from the middle of its box). */
  formParts(of: LayoutThing): THREE.Mesh[] {
    const parts = of.form_parts ?? [];
    const meshes: THREE.Mesh[] = [];
    const thing = thingLook(of);
    // A lit thing glows from the parts that say they emit, when any does; else, as before, all over.
    const glow = thingGlow(of);
    const emitting = parts.some(partEmits);
    for (const part of parts) {
      const { role, fitting } = part;
      const look = partLook(part, thing);
      // A drawer's face without a colour of its own is a shade darker than what it is made of, so it shows.
      const colour = fitting && !colourHex(part.colour) ? new THREE.Color(look.colour).multiplyScalar(0.78).getHex() : look.colour;
      const geometry = partGeometry(part);
      // An open skin (a loft with an opening and no wall) shows its inside through the opening.
      const material = this.material(colour, { surface: look.surface, doubleSided: geometry.userData.open === true, glow: !emitting || partEmits(part) ? glow : undefined, thickness: partThickness(part), detail: materialSurface(part.material) });
      const mesh = new THREE.Mesh(geometry, material);
      followMeshFile(mesh, part);
      mesh.userData.part = fitting?.name ?? role ?? "form";
      mesh.userData.role = role;
      mesh.matrixAutoUpdate = false;
      placePart(mesh, part);
      if (part.joint && (role || fitting?.lifetime)) {
        const key = JSON.stringify([of.id, of.lifetime, role, fitting?.lifetime, part.joint.type]);
        mesh.userData.joint = { key, part };
      }
      if (fitting) mesh.userData.fitting = fitting.lifetime;
      if (role && of.lifetime) mesh.userData.inspect = [of.id, of.lifetime, role];
      meshes.push(mesh);
    }
    return meshes;
  }

  /**
   * A person from the floor (z0) to z1 at (x, y), drawn from their appearance
   * (or, without one, the same figure in `base`), facing `facing`, on the body
   * frames their body form sends (`formParts`, `sentFrames`). Returns the mesh
   * and the points its label sits above: the head's outline (`headOutline`).
   */
  person(
    appearance: unknown,
    x: number,
    y: number,
    z0: number,
    z1: number,
    base: number,
    pose?: LayoutPose,
    footprint?: Footprint,
    formParts?: LayoutFormPart[],
  ): { mesh: THREE.Mesh; label: THREE.Vector3[]; head: THREE.Vector3[]; animal: boolean } {
    const visible = pose?.posture ? {
      ...(typeof appearance === "object" && appearance !== null && !Array.isArray(appearance) ? appearance : {}),
      posture: pose.posture,
    } : appearance;
    // The box across and front to back: the pose's own when it has one, else the room-frame box (a figure without a
    // pose faces south, so its width and depth are the box's x and y).
    const across = pose ? { width: pose.dimensions_m[0], depth: pose.dimensions_m[1] } : footprint;
    const height = pose?.figure_height_m ?? pose?.dimensions_m[2] ?? (z1 - z0);
    const options = { height, base: hexString(base), footprint: across };
    // The frames are read in the posture the figure is drawn in (the pose's, else the appearance's).
    const posture = figureParams(visible, options).posture;
    const params = figureParams(visible, { ...options, frames: sentFrames(formParts, pose?.dimensions_m[2] ?? (z1 - z0), height, posture) });
    const crystal = params.plan.kind === "humanoid" && params.plan.covering === "crystal";
    const mesh = figureMesh(params, x, y, z0, undefined, this.figureMaterial(crystal), this.figures);
    if (pose) {
      const q = bodyQuaternion(pose);
      mesh.quaternion.premultiply(q);
      const offset = new THREE.Vector3(0, 0, -pose.dimensions_m[2] / 2).applyQuaternion(q);
      mesh.position.fromArray(pose.centre_m).add(offset);
    }
    const worn = this.wear(mesh, params, visible);
    mesh.userData.frames = figureFrames(params);
    mesh.userData.reclining = params.posture === "reclining";
    mesh.updateMatrixWorld(true);
    const chin = params.top - params.headHeight * 1.05;
    const outline = headOutline(mesh.geometry, chin);
    const toWorld = (p: THREE.Vector3) => p.clone().applyMatrix4(mesh.matrixWorld);
    const head = headBox(mesh.geometry, chin).clone();
    // A helm or a hat drawn from parts stands above the head: the label and a zoom onto the head go over it too.
    const above: THREE.Vector3[] = [];
    for (const part of worn) {
      const box = new THREE.Box3().setFromBufferAttribute(part.geometry.getAttribute("position") as THREE.BufferAttribute).applyMatrix4(part.matrix);
      if (box.max.z < chin) continue;
      head.union(box);
      above.push(...boxCorners(box).filter((p) => p.z >= chin));
    }
    return { mesh, label: [...outline, ...above].map(toWorld), head: boxCorners(head).map(toWorld), animal: params.plan.kind === "animal" };
  }

  /**
   * What a figure (`mesh`, built from `params`) wears and holds, from `worn` (an appearance or a stand: `garments` and
   * `held`), as meshes added to it in its own frame: each garment's parts mapped from its body frames' units onto this
   * figure, and each held thing rigid at its size with its grip in the hand. Returns the meshes added. Nothing is
   * added for a body plan without the human skeleton. The figure's geometry stays the cached one.
   */
  wear(figure: THREE.Object3D, params: FigureParams, worn: unknown): THREE.Mesh[] {
    const frames = figureFrames(params);
    if (!frames) return [];
    const added: THREE.Mesh[] = [];
    wornParts(worn).forEach((garment, rank) => {
      // Each garment further out than the one under it, so the outer layer is the one seen where two meet.
      const grown = 1 + LAYER_GAP * rank;
      const byFrame = new Map<FrameName, THREE.Mesh[]>();
      for (const part of garment.parts as LayoutFramePart[]) {
        const frame = frames[part.frame];
        const at = frameMatrix({ ...frame, size: frame.size.clone().multiply(new THREE.Vector3(grown, grown, 1)) });
        const mesh = this.wornPart(figure, part, at, garment.colour, `worn ${garment.name}`);
        mesh.userData.limb = limbOfFrame(part.frame);
        byFrame.set(part.frame, [...(byFrame.get(part.frame) ?? []), mesh]);
        added.push(mesh);
      }
      for (const [name, meshes] of byFrame) aboveFloor(meshes, frames[name], LIMB_FRAMES.has(name));
    });
    for (const held of heldThings(worn)) {
      added.push(...this.hold(figure, frames, held, params.posture === "reclining"));
    }
    return added;
  }

  /** One thing in a figure's hand, as meshes added to the figure in its own frame. The main hand is the right. */
  hold(figure: THREE.Object3D, frames: BodyFrames, held: LayoutHeld, reclining: boolean): THREE.Mesh[] {
    const limb = held.hand === "main" ? "right_hand" : "left_hand";
    const meshes = held.form_parts.map((part) => this.wornPart(figure, part, new THREE.Matrix4(), UNCOLOURED_GARMENT, `held ${held.name}`));
    const toward = holdThing(meshes, held, frames[limb], reclining);
    for (const mesh of meshes) Object.assign(mesh.userData, { limb, heldId: held.id, toward });
    return meshes;
  }

  /** One worn or held part on a figure: its unit box placed as `placePart` places a thing's, then by `at`. */
  private wornPart(figure: THREE.Object3D, part: LayoutFormPart, at: THREE.Matrix4, colour: string, name: string): THREE.Mesh {
    const look = partLook(part, { colour: hexToNumber(colour), surface: PLAIN_SURFACE });
    const mesh = new THREE.Mesh(partGeometry(part), this.material(look.colour, { surface: look.surface, thickness: partThickness(part), detail: materialSurface(part.material) }));
    mesh.userData.part = name;
    mesh.matrixAutoUpdate = false;
    placePart(mesh, part);
    mesh.matrix.premultiply(at);
    followMeshFile(mesh, part);
    figure.add(mesh);
    return mesh;
  }

  /**
   * A stand standing on its group's origin, turned as a person without a facing is: a plain
   * figure of the neutral body (1.75 m, average build, standing) on a post, wearing and holding `stand`'s things by
   * the same path as a person.
   */
  stand(stand: unknown): THREE.Group {
    const sent = (stand as Partial<LayoutStand> | undefined)?.frames;
    const frames = sentFrames(Array.isArray(sent) ? sent : undefined, STAND_HEIGHT, STAND_HEIGHT, "standing");
    const params = figureParams({ build: "average" }, { height: STAND_HEIGHT, frames });
    const group = new THREE.Group();
    group.rotation.z = Math.PI;
    group.userData.part = "stand";
    const material = this.material(STAND_COLOUR);
    // Without frames sent there is no figure to draw or dress.
    for (const part of params.frames ? standParts(params) : []) {
      const mesh = new THREE.Mesh(part.geometry, material);
      mesh.userData.part = "stand";
      group.add(mesh);
    }
    this.wear(group, params, stand);
    return group;
  }
}

/** How much wider and deeper each garment drawn from parts is than the one under it: 3%. */
export const LAYER_GAP = 0.03;
/** A stand's figure: the neutral body's height, metres. */
export const STAND_HEIGHT = 1.75;
/** A stand's own colour: plain pale wood. */
export const STAND_COLOUR = 0xb59a72;

/** The frames of the limbs: a part fitted to one may be turned about the limb's length to keep it off the floor. */
const LIMB_FRAMES: ReadonlySet<FrameName> = new Set(FRAME_NAMES.filter((name) => /_(upper_arm|forearm|hand|thigh|shin|foot)$/.test(name)));
/** How far above the floor a held thing's lowest point stays, metres. */
export const HELD_CLEARANCE = 0.02;
/** How far below level a held thing's long end points, radians, when the floor allows. */
export const HELD_DROP = Math.PI / 4;

/** The lowest (`sign` 1) or highest (-1) point of `meshes` as drawn (their vertices through their matrices), in their parent's frame. */
function extremeZ(meshes: THREE.Mesh[], sign = 1): number {
  const v = new THREE.Vector3();
  let out = Number.POSITIVE_INFINITY;
  for (const mesh of meshes) {
    const position = mesh.geometry.getAttribute("position");
    for (let i = 0; i < position.count; i++) out = Math.min(out, sign * v.fromBufferAttribute(position, i).applyMatrix4(mesh.matrix).z);
  }
  return sign * out;
}

/**
 * Keeps one garment's parts on one frame off the floor (z = 0 in the figure's own frame, the floor in every posture).
 * Parts on a limb are first turned together about the limb's length by the least angle that clears (a shield on a
 * lying person's forearm comes to lie over the arm, face up); anything still below is pressed flat against the floor
 * from its top (a pack under a lying person's back). Parts above the floor are left as they are.
 */
function aboveFloor(meshes: THREE.Mesh[], frame: BodyFrame, limb: boolean): void {
  if (extremeZ(meshes) >= -1e-9) return;
  const base = meshes.map((mesh) => mesh.matrix.clone());
  const set = (m: THREE.Matrix4) => {
    meshes.forEach((mesh, i) => {
      mesh.matrix.multiplyMatrices(m, base[i]);
    });
  };
  if (limb) {
    const toAxis = new THREE.Matrix4().makeTranslation(frame.origin.x, frame.origin.y, frame.origin.z);
    const fromAxis = new THREE.Matrix4().makeTranslation(-frame.origin.x, -frame.origin.y, -frame.origin.z);
    for (let degrees = 2; degrees <= 180; degrees += 2) {
      for (const sign of [1, -1]) {
        set(toAxis.clone().multiply(new THREE.Matrix4().makeRotationAxis(frame.z, (sign * degrees * Math.PI) / 180)).multiply(fromAxis));
        if (extremeZ(meshes) >= -1e-9) return;
      }
    }
    set(new THREE.Matrix4());
  }
  const top = extremeZ(meshes, -1);
  const low = extremeZ(meshes);
  // Wholly below the floor (it never is for a part on a body): laid flat on it.
  if (top <= 0) {
    set(new THREE.Matrix4().makeScale(1, 1, 0).setPosition(0, 0, 0.001));
    return;
  }
  set(new THREE.Matrix4().makeTranslation(0, 0, top).multiply(new THREE.Matrix4().makeScale(1, 1, top / (top - low))).multiply(new THREE.Matrix4().makeTranslation(0, 0, -top)));
}

/**
 * Places a held thing's part meshes (each already placed in the thing's own frame) in `hand`. The grip lies across the
 * palm, the thing's long end (the longer side from `grip.center` along `grip.axis`) pointing forward and HELD_DROP below
 * level, its thinnest side across (an edge leads), raised toward level until it is HELD_CLEARANCE above the floor.
 * Reclining, it lies flat on the floor beside the hand, its long end toward the feet. Returns the way the long end points.
 */
function holdThing(meshes: THREE.Mesh[], held: LayoutHeld, hand: BodyFrame, reclining: boolean): THREE.Vector3 {
  const own = meshes.map((mesh) => mesh.matrix.clone());
  const grip = new THREE.Vector3(...held.grip.center);
  const axis = new THREE.Vector3(...held.grip.axis).normalize();
  // Which way along the grip is longer: the parts' vertices furthest each way.
  let ahead = 0;
  let behind = 0;
  const v = new THREE.Vector3();
  meshes.forEach((mesh, k) => {
    const position = mesh.geometry.getAttribute("position");
    for (let i = 0; i < position.count; i++) {
      const along = v.fromBufferAttribute(position, i).applyMatrix4(own[k]).sub(grip).dot(axis);
      ahead = Math.max(ahead, along);
      behind = Math.max(behind, -along);
    }
  });
  if (behind > ahead) axis.negate();
  // Its thinnest side square to the grip, from its box.
  const [thinnest] = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)]
    .map((side, i) => ({ side, size: held.size[i] }))
    .filter(({ side }) => Math.abs(side.dot(axis)) < 0.9)
    .sort((a, b) => a.size - b.size);
  const thin = thinnest.side.clone().addScaledVector(axis, -thinnest.side.dot(axis)).normalize();
  const middle = hand.origin.clone().addScaledVector(hand.z, hand.size.z / 2);
  // The turn taking the long end to `toward`, the thin side as near `across` as it goes.
  const turned = (toward: THREE.Vector3, across: THREE.Vector3) => {
    const q = new THREE.Quaternion().setFromUnitVectors(axis, toward);
    const now = thin.clone().applyQuaternion(q);
    const want = across.clone().addScaledVector(toward, -across.dot(toward)).normalize();
    const roll = Math.atan2(now.clone().cross(want).dot(toward), now.dot(want));
    return new THREE.Quaternion().setFromAxisAngle(toward, roll).multiply(q);
  };
  const place = (at: THREE.Vector3, q: THREE.Quaternion) => {
    const m = new THREE.Matrix4().compose(at, q, new THREE.Vector3(1, 1, 1)).multiply(new THREE.Matrix4().makeTranslation(-grip.x, -grip.y, -grip.z));
    meshes.forEach((mesh, k) => {
      mesh.matrix.multiplyMatrices(m, own[k]);
    });
  };
  if (reclining) {
    // Beside the hand, out from the body by the hand's width, on the floor, toward the feet (the figure's +y lying down).
    const q = turned(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1));
    const at = middle.clone().setX(middle.x + Math.sign(middle.x) * hand.size.x);
    place(at, q);
    at.z -= extremeZ(meshes) - 0.001;
    place(at, q);
    return new THREE.Vector3(0, 1, 0);
  }
  // Forward is the figure's +y in its own frame, down its -z, across its x.
  for (let drop = HELD_DROP; ; drop = Math.max(0, drop - Math.PI / 180)) {
    const toward = new THREE.Vector3(0, Math.cos(drop), -Math.sin(drop));
    place(middle, turned(toward, new THREE.Vector3(1, 0, 0)));
    if (drop === 0 || extremeZ(meshes) >= HELD_CLEARANCE) return toward;
  }
}

/** The held things a decoded appearance or stand carries (`appearance.held`, checked by the Room.Layout decoder). */
function heldThings(worn: unknown): LayoutHeld[] {
  const held = typeof worn === "object" && worn !== null ? (worn as { held?: unknown }).held : undefined;
  return Array.isArray(held) ? (held as LayoutHeld[]) : [];
}

export function bodyQuaternion(pose: LayoutPose): THREE.Quaternion {
  const [w, x, y, z] = pose.body_quaternion;
  return new THREE.Quaternion(x, y, z, w).normalize();
}

const centre = (b: Bounds) => [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2] as const;

/** How a surface emits: luminance in cd/m^2 in a linear colour of luminance 1; `emitter` for a sent light's glow. */
interface Glow {
  colour: [number, number, number];
  luminance: number;
  emitter: boolean;
}

/** How a thing glows: a thing sending a light that is on, at its emitter's luminance in the light's colour. */
function thingGlow(thing: LayoutThing): Glow | undefined {
  const light = thingLight(thing);
  if (!light?.on || light.lumens <= 0) return undefined;
  return { colour: kelvinColour(light.cct), luminance: emitterLuminance(light), emitter: true };
}

/** The parts of one thing that is not a person, by its form. `screenGlow` is a running screen's luminance, cd/m^2. */
function thingMeshes(builder: Builder, placed: PlacedThing, screenGlow: number): THREE.Mesh[] {
  const { thing, bounds: b } = placed;
  const { colour, surface: look } = wholeThingLook(thing);
  const glow = thingGlow(thing);
  const detail = thingSurface(thing);
  const surface = builder.material(colour, { surface: look, glow, thickness: boundsThickness(b), detail });
  const w = b.x1 - b.x0;
  const d = b.y1 - b.y0;
  const h = b.z1 - b.z0;
  switch (thingForm(thing)) {
    case "table": {
      const top = Math.min(0.05, h * 0.15);
      const leg = Math.min(0.06, Math.min(w, d) / 5);
      const ix = Math.min(w * 0.08, 0.05);
      const iy = Math.min(d * 0.08, 0.05);
      const legs = [
        [b.x0 + ix, b.y0 + iy],
        [b.x1 - ix - leg, b.y0 + iy],
        [b.x0 + ix, b.y1 - iy - leg],
        [b.x1 - ix - leg, b.y1 - iy - leg],
      ].map(([x, y]) => builder.box({ x0: x, x1: x + leg, y0: y, y1: y + leg, z0: b.z0, z1: b.z1 - top }, surface, "leg"));
      return [builder.box({ ...b, z0: b.z1 - top }, surface, "top"), ...legs];
    }
    case "seat": {
      const seat = builder.box({ ...b, z1: b.z0 + h * 0.45 }, surface, "seat");
      const front = thing.front?.axis;
      if (!front || Math.hypot(front[0], front[1]) < 1e-6) return [seat];
      const norm = Math.hypot(front[0], front[1]);
      const fx = front[0] / norm, fy = front[1] / norm;
      const thickness = Math.min(w, d) * 0.22;
      const reach = (Math.abs(fx) * w + Math.abs(fy) * d) / 2 - thickness / 2;
      const width = Math.abs(fy) * w + Math.abs(fx) * d;
      const back = builder.box({ x0: -width / 2, x1: width / 2, y0: -thickness / 2, y1: thickness / 2, z0: b.z0, z1: b.z1 }, surface, "back");
      back.rotation.z = Math.atan2(-fx, fy);
      back.position.x = (b.x0 + b.x1) / 2 - fx * reach;
      back.position.y = (b.y0 + b.y1) / 2 - fy * reach;
      return [seat, back];
    }
    case "shelf": {
      const shelves: THREE.Mesh[] = [builder.box(b, surface, "body")];
      const line = builder.material(new THREE.Color(colour).multiplyScalar(0.55).getHex(), { surface: look, detail });
      for (let z = b.z0 + 0.35; z < b.z1 - 0.1; z += 0.35) {
        shelves.push(
          builder.box({ x0: b.x0 - 0.008, x1: b.x1 + 0.008, y0: b.y0 - 0.008, y1: b.y1 + 0.008, z0: z, z1: z + 0.02 }, line, "shelf"),
        );
      }
      return shelves;
    }
    case "picture": {
      // A dark frame, and the picture itself standing just proud of it on both faces.
      const thinX = w <= d;
      const mx = thinX ? -0.006 : w * 0.12;
      const my = thinX ? d * 0.12 : -0.006;
      const mz = h * 0.12;
      return [
        builder.box(b, builder.material(FRAME_COLOUR), "frame"),
        builder.box({ x0: b.x0 + mx, x1: b.x1 - mx, y0: b.y0 + my, y1: b.y1 - my, z0: b.z0 + mz, z1: b.z1 - mz }, surface, "picture"),
      ];
    }
    case "screen":
      // A running screen glows: by its own sent light where it has one, else at the room's metered luminance
      // (Frostbite p.87 sets an emissive relative to the current exposure), so it reads as on at any light level.
      return [builder.box(b, builder.material(SCREEN_COLOUR, {
        glow: glow ?? (thing.state?.mode === "running" ? { colour: SCREEN_GLOW, luminance: screenGlow, emitter: false } : undefined),
      }), "screen")];
    case "door": {
      // The leaf, and a knob near its free end on the side facing the middle of the room.
      const alongX = w >= d;
      const [cx, cy] = centre(b);
      const knobZ = Math.min(b.z0 + 0.95, b.z1 - 0.05);
      const knob: LayoutVector = alongX
        ? [b.x0 + w * 0.85, cy + (cy > 0 ? -1 : 1) * (d / 2 + 0.03), knobZ]
        : [cx + (cx > 0 ? -1 : 1) * (w / 2 + 0.03), b.y0 + d * 0.85, knobZ];
      return [builder.box(b, surface, "leaf"), builder.sphere(knob, 0.03, builder.material(KNOB_COLOUR, { surface: RESPONSE_SURFACES.metal }), "knob")];
    }
    case "flat":
      return [builder.box({ ...b, z1: b.z0 + Math.min(h, 0.05) }, surface, "block")];
    case "box":
      return collisionMeshes(builder, placed);
  }
}

/** Custom native world shapes stay in their supplied frame. */
function collisionMeshes(builder: Builder, placed: PlacedThing): THREE.Mesh[] {
  const look = wholeThingLook(placed.thing);
  const material = builder.material(look.colour, { surface: look.surface, glow: thingGlow(placed.thing), thickness: boundsThickness(placed.bounds), detail: thingSurface(placed.thing) });
  return placed.footprints.map((f) => f.type === "circle"
    ? builder.sphere([f.cx, f.cy, (f.bounds.z0 + f.bounds.z1) / 2], f.r, material, "sphere")
    : builder.box(f.bounds, material, "box"));
}


/** One wall's solid pieces around its doorways, and the doorways as orange openings. An open side has no solid pieces. */
function buildWall(builder: Builder, layout: RoomLayout, wall: Wall, exits: THREE.Object3D[],
  edge?: { index: number; length: number },
): THREE.Group {
  const [w, d, h] = layout.size;
  const t = WALL_THICKNESS;
  const alongX = wall === "north" || wall === "south";
  // Walls along x run past the corners to close them.
  const [lo, hi] = edge ? [0, edge.length] : alongX ? [-w / 2 - t, w / 2 + t] : [-d / 2, d / 2];
  const piece = (a: number, b: number, z0: number, z1: number): Bounds => {
    if (edge) return { x0: a, x1: b, y0: -t, y1: 0, z0, z1 };
    if (wall === "north") return { x0: a, x1: b, y0: d / 2, y1: d / 2 + t, z0, z1 };
    if (wall === "south") return { x0: a, x1: b, y0: -d / 2 - t, y1: -d / 2, z0, z1 };
    if (wall === "east") return { x0: w / 2, x1: w / 2 + t, y0: a, y1: b, z0, z1 };
    return { x0: -w / 2 - t, x1: -w / 2, y0: a, y1: b, z0, z1 };
  };
  const group = new THREE.Group();
  group.name = `${wall} wall`;
  group.userData.wall = wall;
  group.userData.finish = roomFinish(layout, "wall")?.name;
  const solid = finishMaterial(builder, layout, "wall", WALL_COLOUR);
  const open = sideOpen(layout, "wall");
  const doorway = builder.material(DOORWAY_COLOUR, { opacity: 0.55 });
  const sillMaterial = builder.material(DOORWAY_COLOUR);

  const openings = layout.exits
    .flatMap((exit) => {
      if (edge) {
        const along = outlineDoor(layout, exit);
        return along?.index === edge.index ? [{ exit, a: along.start, b: along.end }] : [];
      }
      if (exitWall(exit, layout.size) !== wall) return [];
      const c = alongX ? exit.at[0] : exit.at[1];
      return { exit, a: Math.max(lo, c - exit.width / 2), b: Math.min(hi, c + exit.width / 2) };
    })
    .sort((p, q) => p.a - q.a);

  let from = lo;
  for (const { exit, a, b } of openings) {
    if (!open && a > from) group.add(builder.box(piece(from, a, 0, h), solid, "wall"));
    const measured = typeof exit.height_m === "number" && Number.isFinite(exit.height_m) && exit.height_m > 0;
    const bottom = measured ? THREE.MathUtils.clamp(exit.at[2], 0, h) : 0;
    const doorTop = measured ? Math.min(h, bottom + exit.height_m!) : Math.min(2.05, h * 0.85);
    if (!open && bottom > 0) group.add(builder.box(piece(a, b, 0, bottom), solid, "below sill"));
    if (!open && h > doorTop) group.add(builder.box(piece(a, b, doorTop, h), solid, "lintel"));
    const fraction = exit.leaf === 1 ? exit.open_fraction : undefined;
    const closed = fraction === 0;
    const surface = !measured ? doorway : builder.material(closed ? 0x93a4b8 : 0x8cccc1, {
      opacity: closed ? 0.34 : fraction && fraction > 0 && fraction < 1 ? 0.18 : 0.035,
    });
    const opening = builder.box(piece(a, b, bottom, doorTop), surface, "doorway");
    opening.userData.exit = exit.name;
    group.add(opening);
    exits.push(opening);
    // An orange threshold on the floor, so the doorway shows even where its wall is cut low.
    const sill = piece(a, b, bottom, bottom + 0.012);
    const reach = 0.15;
    if (edge) sill.y1 += reach;
    else if (wall === "north") sill.y0 -= reach;
    else if (wall === "south") sill.y1 += reach;
    else if (wall === "east") sill.x0 -= reach;
    else if (wall === "west") sill.x1 += reach;
    const threshold = builder.box(sill, sillMaterial, "threshold");
    threshold.userData.exit = exit.name;
    group.add(threshold);
    exits.push(threshold);
    from = Math.max(from, b);
  }
  if (!open && hi > from) group.add(builder.box(piece(from, hi, 0, h), solid, "wall"));
  return group;
}

/**
 * A room surface in its sent finish's colour and response, else `fallback`, matte, as before finishes had colours;
 * with its sent microstructure where it has one.
 */
function finishMaterial(builder: Builder, layout: RoomLayout, slot: FinishSlot, fallback: number): THREE.Material {
  const finish = roomFinish(layout, slot);
  const detail = finishSurface(layout, slot);
  return builder.material(finish?.colour ? hexToNumber(finish.colour) : fallback, {
    ...(finish?.response ? { surface: RESPONSE_SURFACES[finish.response] } : {}),
    ...(detail ? { detail } : {}),
  });
}

/** A running screen's glow colour: the old fixed tint's hue (linear), scaled to luminance 1. */
const SCREEN_GLOW: [number, number, number] = (() => {
  const c = new THREE.Color(0x0a1020);
  const y = luminance([c.r, c.g, c.b]);
  return [c.r / y, c.g / y, c.b / y];
})();

export function buildRoomScene({ layout, placed, youId, figures, exposure: from }: RoomSceneInput): RoomScene {
  // Pre-exposure (Frostbite, Lagarde and de Rousiers 2014, section 5.1): every light and glow is stored multiplied by
  // the room's exposure, so what the scene writes into its half-float target (`roomPost`) sits near display range
  // instead of in cd/m^2, which a bare bulb (about 150,000 cd/m^2) overflows. The renderer's own exposure stays 1.
  const exposure = from ?? roomExposure(roomLight(layout));
  const [w, d] = layout.size;
  const root = new THREE.Group();
  const exits: THREE.Object3D[] = [];

  const lights = roomLights(layout, placed, exposure);
  const builder = new Builder(figures, exposure, lights.adaptation);
  for (const object of lights.objects) root.add(object);
  // Frostbite p.87: L = 2^(EV100 - 3), the luminance a meter reads at this exposure.
  const screenGlow = 2 ** (ev100(meteredLuminance(lights.light?.lux ?? FILL_LUX)) - 3);

  const floor = builder.box({ x0: -w / 2, x1: w / 2, y0: -d / 2, y1: d / 2, z0: -0.02, z1: 0 }, finishMaterial(builder, layout, "floor", FLOOR_COLOUR), "floor");
  floor.userData.finish = roomFinish(layout, "floor")?.name;
  root.add(floor);
  // Seen only from your eyes; the dollhouse looks in from above.
  const ceiling = builder.box(
    { x0: -w / 2 - WALL_THICKNESS, x1: w / 2 + WALL_THICKNESS, y0: -d / 2 - WALL_THICKNESS, y1: d / 2 + WALL_THICKNESS, z0: layout.size[2], z1: layout.size[2] + 0.02 },
    finishMaterial(builder, layout, "ceiling", CEILING_COLOUR),
    "ceiling",
  );
  const outline = floorOutline(layout);
  if (outline) {
    const shape = new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)));
    for (const slab of [floor, ceiling]) {
      slab.geometry.dispose();
      slab.geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false });
      slab.position.z -= 0.01;
    }
  }
  ceiling.userData.finish = roomFinish(layout, "ceiling")?.name;
  // Under open sky the slab stays in the scene, for the view and the light bake to switch, and draws nothing.
  if (sideOpen(layout, "ceiling")) ceiling.material = new THREE.MeshBasicMaterial({ visible: false });
  root.add(ceiling);

  // Floor grid at the plan's scale-bar step, so both views measure alike.
  const step = scaleBarLength(w);
  const points: number[] = [];
  for (let x = Math.ceil(-w / 2 / step) * step; x < w / 2; x += step) {
    if (x > -w / 2) points.push(x, -d / 2, 0.002, x, d / 2, 0.002);
  }
  for (let y = Math.ceil(-d / 2 / step) * step; y < d / 2; y += step) {
    if (y > -d / 2) points.push(-w / 2, y, 0.002, w / 2, y, 0.002);
  }
  const grid = new THREE.BufferGeometry();
  grid.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  const gridLines = new THREE.LineSegments(grid, new THREE.LineBasicMaterial({ color: 0x9999aa, transparent: true, opacity: 0.18 }));
  gridLines.userData.part = "grid";
  gridLines.visible = !outline;
  root.add(gridLines);

  const walls = {} as Record<Wall, THREE.Group>;
  for (const wall of ["north", "south", "east", "west"] as const) {
    walls[wall] = outline ? new THREE.Group() : buildWall(builder, layout, wall, exits);
    root.add(walls[wall]);
  }

  if (outline) {
    outline.forEach(([x, y], index) => {
      const [ex, ey] = outline[(index + 1) % outline.length];
      const dx = ex - x;
      const dy = ey - y;
      const length = Math.hypot(dx, dy);
      if (!length) return;
      const segment = buildWall(builder, layout, "south", exits, { index, length });
      segment.position.set(x, y, 0);
      segment.rotation.z = Math.atan2(dy, dx);
      segment.userData.outward = new THREE.Vector3(dy / length, -dx / length, 0);
      const side = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "south" : "north") : (dy > 0 ? "east" : "west");
      segment.userData.wall = side;
      segment.userData.edge = index;
      walls[side].add(segment);
    });
  }

  // Exits not in a wall (hatches, ladders, stairs): an orange square where they are.
  for (const exit of layout.exits) {
    if (outline ? outlineDoor(layout, exit) : exitWall(exit, layout.size)) continue;
    const half = Math.max(exit.width, 0.4) / 2;
    const [x, y, z] = exit.at;
    const hatch = builder.box(
      { x0: x - half, x1: x + half, y0: y - half, y1: y + half, z0: z, z1: z + 0.02 },
      builder.material(DOORWAY_COLOUR, { opacity: 0.6 }),
      "hatch",
    );
    hatch.userData.exit = exit.name;
    root.add(hatch);
    exits.push(hatch);
  }

  const things = new Map<string, THREE.Group>();
  const labelPoints = new Map<string, THREE.Vector3[]>();
  const heads = new Map<string, THREE.Vector3[]>();
  for (const p of placed) {
    if (isPerson(p.thing)) continue;
    const group = new THREE.Group();
    group.name = p.thing.id;
    group.userData.thingId = p.thing.id;
    const [x, y] = centre(p.bounds);
    group.userData.form = thingForm(p.thing);
    const pose = p.thing.pose;
    if (p.thing.stand) {
      // A stand is drawn as its figure wearing what is on it, in place of its own form.
      group.userData.form = "stand";
      const figure = builder.stand(p.thing.stand);
      group.add(figure);
      if (isLayoutPose(pose)) {
        figure.position.z = -pose.dimensions_m[2] / 2;
        group.quaternion.copy(bodyQuaternion(pose));
        group.position.fromArray(pose.centre_m);
      } else figure.position.set(x, y, p.bounds.z0);
      group.updateMatrixWorld(true);
      const drawn = new THREE.Box3().setFromObject(group);
      labelPoints.set(p.thing.id, [new THREE.Vector3(x, y, Math.max(p.bounds.z1, drawn.max.z))]);
      root.add(group);
      things.set(p.thing.id, group);
      continue;
    }
    if (isLayoutPose(pose) && (pose.box || p.thing.form_parts?.length)) {
      const [w, d, h] = pose.dimensions_m;
      const local: PlacedThing = { ...p, bounds: { x0: -w / 2, x1: w / 2, y0: -d / 2, y1: d / 2, z0: -h / 2, z1: h / 2 } };
      if (p.thing.form_parts?.length) {
        for (const mesh of builder.formParts(p.thing)) group.add(mesh);
      } else if (thingForm(p.thing) === "box") {
        const look = wholeThingLook(p.thing);
        group.add(builder.box(local.bounds, builder.material(look.colour, { surface: look.surface, glow: thingGlow(p.thing), thickness: boundsThickness(local.bounds), detail: thingSurface(p.thing) }), "box"));
      }
      else for (const mesh of thingMeshes(builder, local, screenGlow)) group.add(mesh);
      group.quaternion.copy(bodyQuaternion(pose));
      group.position.fromArray(pose.centre_m);
    } else if (isLayoutPose(pose)) {
      for (const mesh of collisionMeshes(builder, p)) group.add(mesh);
    } else {
      for (const mesh of thingMeshes(builder, p, screenGlow)) group.add(mesh);
    }
    labelPoints.set(p.thing.id, [new THREE.Vector3(x, y, p.bounds.z1)]);
    root.add(group);
    things.set(p.thing.id, group);
  }
  // Things and people cast shadows and take them; the floor, walls and ceiling take them. Walls and ceiling cast none:
  // the wire gives no windows, so the sun and sky light reach in as the MOO says they do rather than being shut out.
  // Nothing see-through casts one, nor does a thing that sends a light: the light sits at its body's centre, inside
  // its own drawing.
  floor.receiveShadow = true;
  for (const object of [ceiling, ...Object.values(walls)]) object.traverse((o) => { o.receiveShadow = true; });
  const emitting = new Set(placedLights(placed).filter((l) => l.light.on).map((l) => l.thingId));
  for (const [id, group] of things) {
    setThingShadows(group, emitting.has(id));
  }
  markSurfaceGrain(root);
  root.updateMatrixWorld(true);
  const room: RoomScene = { root, walls, ceiling, exits, things, labelPoints, heads, markers: new Map<string, THREE.Mesh>(), lights, exposure, pools: new Map(), poolsAs: "", matter: new Map() };
  updateRoomPools(room, layout);
  updateRoomOccupants(room, placed, youId, figures);
  updateRoomMatter(room, layout);
  return room;
}

function setThingShadows(group: THREE.Group, emits: boolean): void {
  group.traverse(object => {
    if (!(object instanceof THREE.Mesh)) return;
    object.receiveShadow = true;
    object.castShadow = !emits && (object.material as THREE.Material).userData.castsShadow !== false;
  });
}

/**
 * Draws the pools on the floor as sent, when they are not drawn so already; returns whether it drew any anew. Apart from
 * the rest of the room, so that rain filling a puddle does not build the room and bake its light again.
 */
export function updateRoomPools(room: RoomScene, layout: RoomLayout, environment?: THREE.Texture): boolean {
  const as = JSON.stringify([layout.things.filter((t) => t.pool !== undefined).map((t) => [t.id, t.pool]), roomWeather(layout).rain_mm_h]);
  if (as === room.poolsAs) return false;
  room.poolsAs = as;
  for (const mesh of room.pools.values()) {
    disposeMeshes(mesh);
    mesh.removeFromParent();
  }
  room.pools = poolMeshes(layout);
  for (const mesh of room.pools.values()) {
    if (environment) (mesh.material as THREE.MeshPhysicalMaterial).envMap = environment;
    room.root.add(mesh);
    mesh.updateMatrixWorld(true);
  }
  return true;
}

/** Draws the dust, frost, dew and spills sent on what they lie on, and each thing's damage and heat, where that is not drawn so already; returns whether it was not. */
export function updateRoomMatter(room: RoomScene, layout: RoomLayout): boolean {
  const floor = room.root.children.filter((o) => o.userData.part === "floor");
  return layMatter(room.matter, layout, room.things, [...floor, room.ceiling, ...Object.values(room.walls)], { exposure: room.exposure, adaptation: room.lights.adaptation });
}

/** Reconcile the people excluded from the lighting capture. Unchanged IDs keep their meshes, markers and geometry. */
export function updateRoomOccupants(room: RoomScene, placed: PlacedThing[], youId: string, figures?: FigureCache, environment?: THREE.Texture, kept = new Set<string>()): void {
  let ring = room.markers.values().next().value?.geometry;
  const retained = new Set<THREE.BufferGeometry>();
  for (const [id, marker] of room.markers) {
    const group = room.things.get(id)!;
    if (kept.has(id)) {
      group.traverse(object => {
        if (object instanceof THREE.Mesh && object.userData.keptGeometry) retained.add(object.geometry);
      });
      continue;
    }
    disposeMeshes(group);
    group.removeFromParent();
    (marker.material as THREE.Material).dispose();
    marker.removeFromParent();
    room.markers.delete(id);
    room.things.delete(id);
    room.heads.delete(id);
    room.labelPoints.delete(id);
  }
  for (const p of placed) {
    if (!isPerson(p.thing) || kept.has(p.thing.id)) continue;
    const id = p.thing.id;
    // A person's materials leave with them. Figure geometry is shared through the room's cache.
    const builder = new Builder(figures, room.exposure, room.lights.adaptation);
    const group = new THREE.Group();
    group.name = id;
    group.userData.thingId = id;
    group.userData.form = "person";
    const [x, y] = centre(p.bounds);
    let label: THREE.Vector3[];
    let head: THREE.Vector3[];
    const pose = isLayoutPose(p.thing.pose) ? p.thing.pose : undefined;
    if (pose && ownForm(p.thing.form_parts)) {
      for (const mesh of builder.formParts(p.thing)) {
        // Its parts are its body: a click picks the animal, not a piece of it.
        delete mesh.userData.inspect;
        group.add(mesh);
      }
      group.quaternion.copy(bodyQuaternion(pose));
      group.position.fromArray(pose.centre_m);
      group.updateMatrixWorld(true);
      const drawn = new THREE.Box3().setFromObject(group);
      label = [new THREE.Vector3(...pose.centre_m).setZ(drawn.max.z)];
      head = boxCorners(drawn);
      group.userData.animal = true;
      group.userData.ownForm = true;
    } else {
      const person = builder.person(p.thing.appearance, x, y, p.bounds.z0, p.bounds.z1,
        id === youId ? YOU_COLOUR : PERSON_COLOUR, pose,
        { width: p.bounds.x1 - p.bounds.x0, depth: p.bounds.y1 - p.bounds.y0 }, p.thing.form_parts);
      ({ label, head } = person);
      group.userData.animal = person.animal;
      group.add(person.mesh);
    }
    setThingShadows(group, Boolean(thingLight(p.thing)?.on));
    if (environment) group.traverse(object => {
      if (object instanceof THREE.Mesh && object.material instanceof THREE.MeshStandardMaterial) object.material.envMap = environment;
    });
    markSurfaceGrain(group);
    room.things.set(id, group);
    room.labelPoints.set(id, label);
    room.heads.set(id, head);
    ring ??= new THREE.RingGeometry(MARKER_INNER, 1, 40);
    const marker = new THREE.Mesh(ring, new THREE.MeshBasicMaterial({ color: MARKER_COLOUR, transparent: true, opacity: 0, depthWrite: false }));
    marker.name = `marker ${id}`;
    marker.visible = false;
    room.markers.set(id, marker);
    room.root.add(group, marker);
    group.updateMatrixWorld(true);
  }
  if (!room.markers.size) ring?.dispose();
  figures?.sweep(retained);
}

/** Puts what a person works with in their hand (Room.Action `tool`), lit as the room is. Whoever asked frees it (`disposeMeshes`). */
export function holdTool(room: RoomScene, figure: THREE.Object3D, tool: LayoutHeld, environment?: THREE.Texture): THREE.Mesh[] {
  const meshes = new Builder(undefined, room.exposure, room.lights.adaptation)
    .hold(figure, figure.userData.frames as BodyFrames, tool, figure.userData.reclining === true);
  for (const mesh of meshes) {
    mesh.receiveShadow = true;
    mesh.castShadow = (mesh.material as THREE.Material).userData.castsShadow !== false;
    if (environment && mesh.material instanceof THREE.MeshStandardMaterial) mesh.material.envMap = environment;
    markSurfaceGrain(mesh);
  }
  return meshes;
}

/** A figure shorter than this on screen, CSS pixels, gets its floor ring; from MARKER_FULL_PX down the ring is at full strength. */
export const TINY_FIGURE_PX = 16;
const MARKER_FULL_PX = 10;
/** The ring's radius on screen, CSS pixels: round a figure a few pixels tall, about the size of a pick target (PICK_TOLERANCE). */
const MARKER_RADIUS_PX = 11;
/** The ring's inner radius as a share of its outer one: a line about 1.5 px wide. */
const MARKER_INNER = 0.86;
/** The person label's colour (`.rl3d-label-person` in RoomLayoutView.css); the view sets each ring to its own label's. */
const MARKER_COLOUR = 0xe8e8ed;

/** How strongly a figure `px` CSS pixels tall on screen is ringed: 1 up to MARKER_FULL_PX, fading to 0 at TINY_FIGURE_PX. */
export function markerOpacity(px: number): number {
  return Math.min(1, Math.max(0, (TINY_FIGURE_PX - px) / (TINY_FIGURE_PX - MARKER_FULL_PX)));
}

/**
 * Shows a thin ring on the floor round each person whose figure is drawn under TINY_FIGURE_PX tall in a `width` x
 * `height` Dollhouse picture (a song bird across the room), fading it out as the figure grows, so a sighted player can
 * find a figure at its true size; hides every ring in Your eyes. The figure itself is never enlarged.
 */
export function updateTinyMarkers(scene: RoomScene, camera: THREE.PerspectiveCamera, width: number, height: number, mode: CameraMode): void {
  const drawn = new THREE.Box3();
  const middle = new THREE.Vector3();
  for (const [id, marker] of scene.markers) {
    const group = scene.things.get(id);
    marker.visible = false;
    if (mode !== "dollhouse" || !group?.visible) continue;
    drawn.setFromObject(group);
    if (drawn.isEmpty()) continue;
    const seen = screenBox(boxCorners(drawn), camera, width, height);
    if (!seen) continue;
    const opacity = markerOpacity(seen.y1 - seen.y0);
    if (opacity === 0) continue;
    drawn.getCenter(middle);
    // Metres per CSS pixel at the figure's distance, so the ring is the same size on screen at any zoom.
    const perPixel = (2 * camera.position.distanceTo(middle) * Math.tan(((camera.fov / 2) * Math.PI) / 180)) / height;
    const footprint = Math.hypot(drawn.max.x - drawn.min.x, drawn.max.y - drawn.min.y) / 2;
    marker.scale.setScalar(Math.max(MARKER_RADIUS_PX * perPixel, footprint * 1.3));
    // Just above the floor under the figure, so the floor never hides it.
    marker.position.set(middle.x, middle.y, drawn.min.z + 0.003);
    (marker.material as THREE.MeshBasicMaterial).opacity = opacity;
    marker.visible = true;
  }
}

/**
 * Whether two `form_parts` lists hold the same parts. The game sends a moving body's parts afresh with each step; a
 * person's sit in their own frame and do not change as they walk, so they are compared by value, not by identity.
 */
function sameParts(a: LayoutFormPart[] | undefined, b: LayoutFormPart[] | undefined): boolean {
  return a === b || (a !== undefined && b !== undefined && JSON.stringify(a) === JSON.stringify(b));
}

/** Move existing rigid bodies without replacing meshes, materials or figure geometry. */
export function updateRoomBodies(room: RoomScene, before: PlacedThing[], after: PlacedThing[]): boolean {
  if (before.length !== after.length) return false;
  const changes: Array<{ old: PlacedThing; next: PlacedThing; delta: THREE.Matrix4 }> = [];
  for (let i = 0; i < before.length; i++) {
    const old = before[i];
    const next = after[i];
    if (old.thing === next.thing) continue;
    const a = old.thing.pose;
    const b = next.thing.pose;
    if (old.thing.id !== next.thing.id || old.thing.lifetime !== next.thing.lifetime || !room.things.has(next.thing.id) ||
      !isLayoutPose(a) || !isLayoutPose(b) || (!b.box && !isPerson(next.thing)) ||
      a.box !== b.box || a.figure_height_m !== b.figure_height_m || a.posture !== b.posture ||
      a.dimensions_m.some((n, axis) => n !== b.dimensions_m[axis]) ||
      old.thing.appearance !== next.thing.appearance || old.thing.stand !== next.thing.stand || old.thing.state !== next.thing.state || !sameParts(old.thing.form_parts, next.thing.form_parts) ||
      old.thing.light !== next.thing.light ||
      old.thing.material !== next.thing.material || old.thing.classes !== next.thing.classes ||
      JSON.stringify(old.thing.front?.axis) !== JSON.stringify(next.thing.front?.axis)) return false;
    const matrix = (pose: LayoutPose) => new THREE.Matrix4().compose(
      new THREE.Vector3(...pose.centre_m), bodyQuaternion(pose), new THREE.Vector3(1, 1, 1));
    changes.push({ old, next, delta: matrix(b).multiply(matrix(a).invert()) });
  }
  for (const { next, delta } of changes) {
    const group = room.things.get(next.thing.id);
    if (!group) return false;
    group.applyMatrix4(delta);
    moveThingLights(room.root, next.thing.id, delta);
    if (isPerson(next.thing)) {
      for (const point of room.heads.get(next.thing.id) ?? []) point.applyMatrix4(delta);
      for (const point of room.labelPoints.get(next.thing.id) ?? []) point.applyMatrix4(delta);
    } else {
      const [x, y] = centre(next.bounds);
      room.labelPoints.set(next.thing.id, [new THREE.Vector3(x, y, next.bounds.z1)]);
    }
  }
  room.root.updateMatrixWorld(true);
  return true;
}

/**
 * The screen box, in pixels from the top left of a `width` x `height` picture, round
 * `points` (a head's box corners). Undefined when any of them is behind the camera or beyond its far plane.
 */
export function screenBox(points: THREE.Vector3[], camera: THREE.Camera, width: number, height: number): { x0: number; x1: number; y0: number; y1: number } | undefined {
  const at = new THREE.Vector3();
  const box = { x0: Number.POSITIVE_INFINITY, x1: Number.NEGATIVE_INFINITY, y0: Number.POSITIVE_INFINITY, y1: Number.NEGATIVE_INFINITY };
  for (const point of points) {
    at.copy(point).project(camera);
    if (at.z < -1 || at.z > 1) return undefined;
    const x = ((at.x + 1) / 2) * width;
    const y = ((1 - at.y) / 2) * height;
    box.x0 = Math.min(box.x0, x);
    box.x1 = Math.max(box.x1, x);
    box.y0 = Math.min(box.y0, y);
    box.y1 = Math.max(box.y1, y);
  }
  return box;
}

/**
 * Where label points (`RoomScene.labelPoints`) show on a `width` x `height` picture, in
 * pixels from the top left: across, where the first point is; down, the highest of the
 * rest (the first itself when it is alone). Undefined when the first point is behind the
 * camera or beyond its far plane.
 */
export function screenTop(points: THREE.Vector3[], camera: THREE.Camera, width: number, height: number): { x: number; top: number } | undefined {
  const at = new THREE.Vector3().copy(points[0]).project(camera);
  if (at.z < -1 || at.z > 1) return undefined;
  const x = at.x;
  let top = points.length === 1 ? at.y : Number.NEGATIVE_INFINITY;
  for (let i = 1; i < points.length; i++) {
    at.copy(points[i]).project(camera);
    if (at.z >= -1 && at.z <= 1) top = Math.max(top, at.y);
  }
  return { x: ((x + 1) / 2) * width, top: ((1 - top) / 2) * height };
}

/**
 * In the dollhouse, each wall the camera is outside of is cut down to
 * CUT_WALL_HEIGHT, so the room stays in view from any side, and there is no
 * ceiling; from your eyes every wall stands full height under the ceiling.
 */
export function cutWalls(scene: RoomScene, layout: RoomLayout, camera: THREE.Vector3, mode: CameraMode): void {
  const [w, d, h] = layout.size;
  const outside: Record<Wall, boolean> = {
    north: camera.y > d / 2,
    south: camera.y < -d / 2,
    east: camera.x > w / 2,
    west: camera.x < -w / 2,
  };
  const cut = Math.min(1, CUT_WALL_HEIGHT / h);
  const outline = floorOutline(layout);
  for (const wall of ["north", "south", "east", "west"] as const) {
    if (outline) {
      for (const segment of scene.walls[wall].children) {
        const normal = segment.userData.outward;
        if (normal) segment.scale.z = mode === "dollhouse" && normal.dot(camera) > normal.dot(segment.position) ? cut : 1;
      }
    }
    scene.walls[wall].scale.z = mode === "dollhouse" && !outline && outside[wall] ? cut : 1;
  }
  scene.ceiling.visible = mode === "eyes";
  if (scene.next) scene.next.visible = mode === "eyes";
}

export interface CameraPose {
  position: LayoutVector;
  target: LayoutVector;
}

/** The dollhouse's starting view: from above the south-east, looking at the middle of the room. */
export function dollhousePose(layout: RoomLayout, fov = DOLLHOUSE_FOV): CameraPose {
  const [w, d, h] = layout.size;
  const target: LayoutVector = [0, 0, Math.min(h, 2) * 0.25];
  // Far enough that the room's floor fills most of the view: its half-diagonal fits the field of view.
  const radius = Math.hypot(w, d) / 2;
  const distance = (radius / Math.sin(((fov / 2) * Math.PI) / 180)) * 1.05;
  const direction = new THREE.Vector3(0.45, -1, 1.05).normalize().multiplyScalar(distance);
  return { position: [target[0] + direction.x, target[1] + direction.y, target[2] + direction.z], target };
}

/** One zoom-in step multiplies the dollhouse camera's distance, or Your eyes' field of view, by this. */
export const ZOOM_STEP = 0.87;
/** The narrowest field of view Your eyes zoom to, degrees: about eight times magnified. */
export const EYES_MIN_FOV = 10;

/** How far out the dollhouse may go: at least 60 m, and always far enough for the room's whole-room view. */
export function dollhouseMaxDistance(layout: RoomLayout, fov = DOLLHOUSE_FOV): number {
  const pose = dollhousePose(layout, fov);
  const distance = Math.hypot(...pose.position.map((v, i) => v - pose.target[i]));
  return Math.max(60, distance * 1.5);
}

/**
 * Moves the dollhouse's camera and the point it orbits by the same amount, so the camera
 * looks at `point` from the same angle and distance: the view slides over to it, unturned.
 */
export function panTo(camera: THREE.Object3D, target: THREE.Vector3, point: THREE.Vector3): void {
  const shift = new THREE.Vector3().subVectors(point, target);
  camera.position.add(shift);
  target.add(shift);
}

/** Where keyboard zoom heads in the dollhouse: your own face, or the room's middle when you are not in the layout. */
export function zoomFocus(you: Bounds | undefined, layout: RoomLayout): THREE.Vector3 {
  if (!you) return new THREE.Vector3(...dollhousePose(layout).target);
  return new THREE.Vector3((you.x0 + you.x1) / 2, (you.y0 + you.y1) / 2, you.z0 + (you.z1 - you.z0) * 0.9);
}

/** What a zoom onto a person heads for and how near it may come; `box` is what is drawn of them, for picking. */
export interface PersonFocus {
  point: THREE.Vector3;
  /** The least distance from `point` at which the whole of what is drawn fits the picture: 0 for a person. */
  frame: number;
  /** The corners of the box the person takes on screen: their Room.Layout box, or an animal's figure as drawn. */
  box: THREE.Vector3[];
}

/**
 * Where a zoom onto a person heads. A person: their face (`zoomFocus` of their box), with nothing more to frame. An
 * animal form (a duck, a snake, a song bird) is drawn smaller than its box, or coiled beside a thin one: the middle of
 * the figure as drawn, from no nearer than the distance at which all of it fits a `fov` picture, so the close-up
 * shows the whole animal and the arrow keys turn round it, not round empty air at a person's head height.
 */
export function personFocus(scene: RoomScene, person: PlacedThing, layout: RoomLayout, fov = DOLLHOUSE_FOV): PersonFocus {
  const b = person.bounds;
  const group = scene.things.get(person.thing.id);
  if (!group?.userData.animal) {
    return { point: zoomFocus(b, layout), frame: 0, box: boxCorners(new THREE.Box3(new THREE.Vector3(b.x0, b.y0, b.z0), new THREE.Vector3(b.x1, b.y1, b.z1))) };
  }
  const drawn = new THREE.Box3().setFromObject(group);
  const radius = drawn.getBoundingSphere(new THREE.Sphere()).radius;
  // Never so near that the camera's near plane cuts into it.
  const frame = Math.max((radius / Math.sin(((fov / 2) * Math.PI) / 180)) * 1.1, radius + DOLLHOUSE_NEAR * 2);
  return { point: drawn.getCenter(new THREE.Vector3()), frame, box: boxCorners(drawn) };
}

/** How many wheel notches bring the dollhouse from its whole-room view to WHEEL_CLOSE from a person, in a room of any size. */
export const WHEEL_NOTCHES = 20;
/** Metres from a face at which a person fills the dollhouse picture to the shoulders. */
export const WHEEL_CLOSE = 1.5;

/**
 * What one dollhouse wheel notch toward the pointer multiplies the camera's distance by:
 * WHEEL_NOTCHES of them go from the room's whole-room view to WHEEL_CLOSE, so a large room
 * zooms faster per notch than a small one. Never slower than 0.95, the step of small rooms.
 */
export function wheelStep(layout: RoomLayout, fov = DOLLHOUSE_FOV): number {
  const pose = dollhousePose(layout, fov);
  const distance = Math.hypot(...pose.position.map((v, i) => v - pose.target[i]));
  return Math.min(0.95, (WHEEL_CLOSE / distance) ** (1 / WHEEL_NOTCHES));
}

/**
 * How many wheel notches a wheel event is: at most one, and a smaller event in proportion to a
 * notch of 100 pixels, 3 lines or one page. What browsers send for one notch of a mouse wheel
 * (from their source; see docs/room-layout.md): Chromium 100 px on Windows at the default 3 lines
 * at any display scale (6 lines: 200), 120 px on Linux, never lines; Firefox 3 lines (6 with its
 * own speed-up) when `deltaMode` is read before `deltaY`, which callers must do. So every notch
 * is one; a trackpad's small deltas add up smoothly; a page zoom above 100% in Chromium divides
 * its notch (200%: 50 px, half a notch), which the event alone cannot tell from a trackpad.
 */
export function wheelNotches(deltaY: number, deltaMode: number): number {
  return Math.min(1, Math.abs(deltaY) / (deltaMode === 1 ? 3 : deltaMode === 2 ? 1 : 100));
}

/**
 * How near the pointer must be to a person as drawn, CSS pixels, for the wheel or a pinch to
 * pick them: half of the 24 CSS px minimum target of WCAG 2.2 success criterion 2.5.8, so
 * even a person a pixel tall is a target at least 24 px across.
 */
export const PICK_TOLERANCE = 12;
/**
 * The least distance, metres, the dollhouse camera keeps from what it zooms onto (OrbitControls' minDistance too), but
 * for an animal form smaller than that frames: the camera comes as near as its whole figure fits (`personFocus`).
 */
export const ZOOM_NEAREST = 0.5;
/** The 3D view's camera near plane, metres: nothing nearer the camera than this is drawn. */
export const DOLLHOUSE_NEAR = 0.05;
/** Room left round a person's box that a zoom onto them never brings the camera into, metres. */
const PERSON_CLEARANCE = 0.15;

/** What a dollhouse zoom heads for, and how near the camera may come to it. */
export interface ZoomPick {
  point: THREE.Vector3;
  /** The camera stops this far from `point`: outside what owns it. */
  nearest: number;
  /**
   * What a notch's scale is raised to on the way to `point`: 1, except for a figure that frames nearer than
   * ZOOM_NEAREST (a song bird), where it is the power that brings the camera to `nearest` in the WHEEL_NOTCHES a
   * person's face takes to reach WHEEL_CLOSE (`wheelPace`).
   */
  pace: number;
}

/**
 * How much faster per notch a zoom heads for something it may come `nearest` to: 1 from ZOOM_NEAREST up, so a person,
 * a duck or a snake zooms as before; for a smaller figure, the power of a notch's scale that covers the distance from
 * the room's whole-room view to `nearest` in the notches a person's face takes from there to WHEEL_CLOSE.
 */
export function wheelPace(nearest: number, layout: RoomLayout, fov = DOLLHOUSE_FOV): number {
  if (nearest >= ZOOM_NEAREST) return 1;
  const pose = dollhousePose(layout, fov);
  const whole = Math.hypot(...pose.position.map((v, i) => v - pose.target[i]));
  return whole > WHEEL_CLOSE ? Math.max(1, Math.log(nearest / whole) / Math.log(WHEEL_CLOSE / whole)) : 1;
}

/** The least distance OrbitControls keeps the camera from what it turns round while zooming onto `pick`: ZOOM_NEAREST, or nearer for a figure that frames nearer. */
export function orbitNearest(pick: ZoomPick | undefined): number {
  return Math.min(ZOOM_NEAREST, pick?.nearest ?? ZOOM_NEAREST);
}

const thingIdOf = (object: THREE.Object3D | null): string | undefined => {
  while (object && object.userData.thingId === undefined) object = object.parent;
  return object?.userData.thingId as string | undefined;
};

/** What a click in a 3D view can land on: the things and people drawn, the walls with their doorways, and the floor hatches. */
export function pickables(scene: RoomScene): THREE.Object3D[] {
  return [
    ...Array.from(scene.things.values()).filter((thing) => thing.visible),
    ...Object.values(scene.walls),
    ...scene.exits.filter((exit) => exit.parent === scene.root),
  ];
}

/** What a click on `object` means. */
export type ScenePick =
  | { kind: "fitting"; lifetime: string }
  | { kind: "inspect"; id: string; lifetime: string; role: string }
  | { kind: "exit"; name: string }
  | { kind: "thing"; id: string };

/**
 * A fitted drawer's face is its drawer, an authored part is that part, a doorway is its exit;
 * anything else drawn for a thing or person is that thing or person. A wall or nothing is nothing.
 */
export function scenePick(object: THREE.Object3D | null | undefined): ScenePick | undefined {
  if (!object) return undefined;
  if (object.userData.fitting) return { kind: "fitting", lifetime: object.userData.fitting };
  if (object.userData.inspect) {
    const [id, lifetime, role] = object.userData.inspect as [string, string, string];
    return { kind: "inspect", id, lifetime, role };
  }
  if (object.userData.exit) return { kind: "exit", name: object.userData.exit };
  const id = thingIdOf(object);
  return id === undefined ? undefined : { kind: "thing", id };
}

export const SELECTION_COLOUR = 0xffffff;

/** How strongly the selected thing's own shapes are lit over their colours (`selectionOutline`). */
export const SELECTION_GLOW = 0.55;
/** Each corner bracket's arms run this share of their edge of the box, `selectionOutline`. */
const BRACKET_SHARE = 0.2;

/**
 * The mark on the selected thing or person. A thing's own shapes as drawn are lit white over their
 * colours (`SELECTION_GLOW`): a thin sword among other blades reads as the bright one, and a neighbour
 * in front still hides what it hides, so the mark never covers the things beside it. Round the box, a
 * little outside it, a thin bracket at each of its corners (no full edges, no blocks), drawn over
 * everything, so a thing or person behind others can still be found. The lit shape and the brackets
 * mark it by shape, not by colour alone. People (`drawn`'s form "person") get the brackets only. It
 * belongs to no thing's group, so no click lands on it; the lit shapes follow parts that swing or
 * slide. Free it with `disposeSelectionOutline`.
 */
export function selectionOutline(bounds: Bounds, drawn?: THREE.Object3D) {
  const size = new THREE.Vector3(bounds.x1 - bounds.x0, bounds.y1 - bounds.y0, bounds.z1 - bounds.z0);
  const gap = Math.min(0.04, Math.max(0.01, Math.max(size.x, size.y, size.z) * 0.02));
  size.addScalar(gap * 2);
  const group = new THREE.Group();
  group.name = "selection";
  const brackets = new THREE.Group();
  brackets.position.set((bounds.x0 + bounds.x1) / 2, (bounds.y0 + bounds.y1) / 2, (bounds.z0 + bounds.z1) / 2);
  const arm = size.clone().multiplyScalar(BRACKET_SHARE);
  const points: THREE.Vector3[] = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
    const corner = new THREE.Vector3((x * size.x) / 2, (y * size.y) / 2, (z * size.z) / 2);
    points.push(corner, corner.clone().setX(corner.x - x * arm.x));
    points.push(corner, corner.clone().setY(corner.y - y * arm.y));
    points.push(corner, corner.clone().setZ(corner.z - z * arm.z));
  }
  const lines = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({
    color: SELECTION_COLOUR, depthTest: false, transparent: true,
  }));
  lines.renderOrder = 1000;
  brackets.add(lines);
  group.add(brackets);
  let tint: THREE.MeshBasicMaterial | undefined;
  if (drawn && drawn.userData.form !== "person") {
    const glow = new THREE.MeshBasicMaterial({
      color: SELECTION_COLOUR, transparent: true, opacity: SELECTION_GLOW, depthWrite: false,
      // Drawn on the thing's own faces: pulled toward the camera just enough to win over them, never over what is in front.
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4,
    });
    tint = glow;
    drawn.updateWorldMatrix(true, true);
    drawn.traverse((object) => {
      if (!(object instanceof THREE.Mesh) || !object.visible) return;
      const lit = new THREE.Mesh(object.geometry, glow);
      lit.name = "selection glow";
      lit.matrixAutoUpdate = false;
      lit.matrixWorldAutoUpdate = false;
      lit.matrixWorld.copy(object.matrixWorld);
      // Kept on the part as drawn this frame, so a door or drawer that swings carries its glow with it.
      lit.onBeforeRender = () => lit.matrixWorld.copy(object.matrixWorld);
      lit.renderOrder = 999;
      group.add(lit);
    });
  }
  brackets.updateMatrixWorld(true);
  // The glow locates small targets. Fade it between a fifth and half of the
  // narrower viewport dimension so close inspection shows the actual finish.
  const diameter = Math.max(size.x, size.y, size.z);
  return Object.assign(group, {
    updateGlow(camera: THREE.PerspectiveCamera) {
      if (!tint) return;
      const distance = camera.position.distanceTo(brackets.position);
      const span = 2 * distance * Math.tan(THREE.MathUtils.degToRad(camera.getEffectiveFOV() / 2)) * Math.min(1, camera.aspect);
      tint.opacity = SELECTION_GLOW * (1 - THREE.MathUtils.smoothstep(diameter / span, 0.2, 0.5));
      tint.visible = tint.opacity > 0;
    },
  });
}

/** Frees the selection mark (`selectionOutline`); the lit shapes' geometry is the thing's own and stays. */
export function disposeSelectionOutline(outline: THREE.Group): void {
  outline.removeFromParent();
  const freed = new Set<{ dispose: () => void }>();
  outline.traverse((object) => {
    if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments) {
      if (object.name !== "selection glow") freed.add(object.geometry);
      freed.add(object.material as THREE.Material);
    }
  });
  for (const resource of freed) resource.dispose();
}

/** How far (x, y) is from `box`, pixels: 0 inside it. */
const offBox = (at: { x: number; y: number }, box: Box) => Math.hypot(Math.max(box.x0 - at.x, 0, at.x - box.x1), Math.max(box.y0 - at.y, 0, at.y - box.y1));

/**
 * What a dollhouse wheel zoom or pinch at (x, y), pixels from the top left of a `width` x
 * `height` picture, heads for. A person's face when one of the people's `labels` as drawn
 * (screen boxes, each with its person's id) is within PICK_TOLERANCE of the pointer (the
 * nearest label), else when a visible person is drawn within PICK_TOLERANCE of it (the
 * nearest one), else the first thing or wall under the pointer, else the room's floor;
 * undefined when there is none of them (pointing over the walls or through a doorway into
 * the dark), so a zoom never heads for a point outside the room.
 * `nearest` keeps the camera outside the person (their box and PERSON_CLEARANCE) and at least ZOOM_NEAREST away. An
 * animal form is picked by its figure as drawn and heads for its middle, from far enough to frame all of it (`personFocus`).
 */
export function wheelZoomPoint(
  camera: THREE.Camera,
  at: { x: number; y: number },
  size: { width: number; height: number },
  scene: RoomScene,
  placed: PlacedThing[],
  layout: RoomLayout,
  labels: Array<Box & { id: string }> = [],
): ZoomPick | undefined {
  const caster = new THREE.Raycaster();
  caster.setFromCamera(new THREE.Vector2((at.x / size.width) * 2 - 1, -(at.y / size.height) * 2 + 1), camera);
  const things = [...scene.things.values()].filter((group) => group.visible);
  const eye = camera.getWorldPosition(new THREE.Vector3());

  // People near the pointer: first those whose label it is on or near (nearest label first), then those drawn
  // near it (nearest first, then nearest the camera); each only if nothing hides their face.
  const fov = camera instanceof THREE.PerspectiveCamera ? camera.fov : DOLLHOUSE_FOV;
  const near: Array<{ person: PlacedThing; focus: PersonFocus; byLabel: boolean; off: number; depth: number }> = [];
  for (const person of placed) {
    if (scene.things.get(person.thing.id)?.userData.form !== "person" || !scene.things.get(person.thing.id)?.visible) continue;
    const focus = personFocus(scene, person, layout, fov);
    const depth = eye.distanceTo(focus.point);
    const label = labels.find((l) => l.id === person.thing.id);
    const labelOff = label ? offBox(at, label) : Number.POSITIVE_INFINITY;
    if (labelOff <= PICK_TOLERANCE) {
      near.push({ person, focus, byLabel: true, off: labelOff, depth });
      continue;
    }
    const box = screenBox(focus.box, camera, size.width, size.height);
    if (!box) continue;
    const off = offBox(at, box);
    if (off <= PICK_TOLERANCE) near.push({ person, focus, byLabel: false, off, depth });
  }
  near.sort((p, q) => Number(q.byLabel) - Number(p.byLabel) || p.off - q.off || p.depth - q.depth);
  for (const { person, focus, depth } of near) {
    const face = focus.point;
    const sight = new THREE.Raycaster(eye, face.clone().sub(eye).normalize(), 0, depth);
    const first = sight.intersectObjects(things, true)[0];
    if (first && thingIdOf(first.object) !== person.thing.id) continue;
    // An animal's frame already keeps the camera outside all of it (its Room.Layout box is not what is drawn), and a
    // small one may come nearer than ZOOM_NEAREST, faster per notch, so a song bird ends as large as a duck does.
    const nearest = focus.frame > 0 ? focus.frame : Math.max(ZOOM_NEAREST, outOfBox(face, eye, person.bounds, PERSON_CLEARANCE));
    return { point: face, nearest, pace: wheelPace(nearest, layout, fov) };
  }

  // The walls as drawn (cut low or full height) stop the ray, so it never reaches a point beyond them.
  const hit = caster.intersectObjects([...things, ...Object.values(scene.walls)], true)[0];
  if (hit) return { point: hit.point.clone(), nearest: ZOOM_NEAREST, pace: 1 };
  const floor = caster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), new THREE.Vector3());
  const [w, d] = layout.size;
  return floor && Math.abs(floor.x) <= w / 2 && Math.abs(floor.y) <= d / 2 ? { point: floor, nearest: ZOOM_NEAREST, pace: 1 } : undefined;
}

/** How far from `point`, inside box `b` grown by `clearance`, the line toward `toward` leaves it. */
function outOfBox(point: THREE.Vector3, toward: THREE.Vector3, b: Bounds, clearance: number): number {
  const grown = new THREE.Box3(new THREE.Vector3(b.x0 - clearance, b.y0 - clearance, b.z0), new THREE.Vector3(b.x1 + clearance, b.y1 + clearance, b.z1 + clearance));
  const direction = toward.clone().sub(point).normalize();
  // From far along the line back toward the point, the first crossing of the grown box is where the line leaves it.
  const far = point.clone().addScaledVector(direction, 1000);
  const entry = new THREE.Ray(far, direction.clone().negate()).intersectBox(grown, new THREE.Vector3());
  return entry ? point.distanceTo(entry) : 0;
}

/**
 * Two fingers on the dollhouse, from their pointer events. Each move while
 * exactly two are down gives the zoom scale for `wheelZoom` (the fingers'
 * spacing before over after: spreading them comes closer) and the midpoint
 * where the pinch began, which is what it zooms onto.
 */
export class Pinch {
  private fingers = new Map<number, { x: number; y: number }>();
  private start: { x: number; y: number } | null = null;

  down(id: number, x: number, y: number): void {
    this.fingers.set(id, { x, y });
    this.start = this.fingers.size === 2 ? this.midpoint() : null;
  }

  move(id: number, x: number, y: number): { scale: number; at: { x: number; y: number } } | undefined {
    if (!this.fingers.has(id)) return undefined;
    const before = this.spacing();
    this.fingers.set(id, { x, y });
    const after = this.spacing();
    if (this.fingers.size !== 2 || !this.start || before === 0 || after === 0 || before === after) return undefined;
    return { scale: before / after, at: this.start };
  }

  up(id: number): void {
    this.fingers.delete(id);
    this.start = null;
  }

  /** Whether a pinch began with this pair of fingers and both are still down. */
  get pinching(): boolean {
    return this.start !== null;
  }

  private spacing(): number {
    const [a, b] = [...this.fingers.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  }

  private midpoint(): { x: number; y: number } {
    const [a, b] = [...this.fingers.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }
}

/**
 * One dollhouse zoom, a wheel notch's or a pinch step's, by `scale` (below 1 comes closer). Zooming in moves the
 * camera toward `point` and the point it orbits onto `point` a little faster, so what
 * was zoomed onto comes to the middle of the picture and the arrow keys then turn
 * around it. Zooming out backs away from the point it orbits. Zooming in never brings the
 * camera nearer `point` than `nearest` (a `ZoomPick`'s), so it stays outside what it zooms onto. `pace` (a
 * `ZoomPick`'s) raises the scale to that power both ways, so zooming back out by as many notches returns as far.
 */
export function wheelZoom(camera: THREE.Vector3, target: THREE.Vector3, point: THREE.Vector3, step: number, nearest = 0, pace = 1): void {
  const scale = step ** pace;
  if (scale < 1) {
    const distance = camera.distanceTo(point);
    const toward = distance > nearest ? Math.max(scale, nearest / distance) : 1;
    camera.sub(point).multiplyScalar(toward).add(point);
    target.sub(point).multiplyScalar(scale * scale).add(point);
  } else {
    camera.sub(target).multiplyScalar(scale).add(target);
  }
}

/** Your eyes' field of view after a zoom key (`+`/`=` in, `-`/`_` out, `0` back), or undefined for any other key. */
export function zoomedFov(fov: number, key: string): number | undefined {
  if (key === "+" || key === "=") return zoomedFovBy(fov, 1);
  if (key === "-" || key === "_") return zoomedFovBy(fov, -1);
  if (key === "0") return EYES_FOV;
  return undefined;
}

/** Your eyes' field of view after `steps` zoom steps (in when positive; a wheel's notches, fractions too), within limits. */
export function zoomedFovBy(fov: number, steps: number): number {
  return Math.min(EYES_FOV, Math.max(EYES_MIN_FOV, fov * ZOOM_STEP ** steps));
}

/**
 * Your eyes: at your Client.Spatial position (or your body's top when there is
 * none), looking along your Client.Spatial forward. `position` and
 * `forward` are in the MOO frame. Without either, the middle of the room
 * facing north.
 */
export function eyesPose(
  layout: RoomLayout,
  position: LayoutVector | null,
  forward: LayoutVector | null,
  you: Bounds | undefined,
): CameraPose {
  const at: LayoutVector = position
    ? [position[0], position[1], position[2] > 0.8 ? position[2] : DEFAULT_EYE_HEIGHT]
    : you
      ? [(you.x0 + you.x1) / 2, (you.y0 + you.y1) / 2, Math.max(you.z1 - 0.1, 0.8)]
      : [0, 0, Math.min(DEFAULT_EYE_HEIGHT, layout.size[2] * 0.8)];
  const length = forward ? Math.hypot(forward[0], forward[1], forward[2]) : 0;
  const [fx, fy, fz] = forward && length > 1e-6 ? forward.map((v) => v / length) : [0, 1, 0];
  return { position: at, target: [at[0] + fx, at[1] + fy, at[2] + fz] };
}

/** Frees every geometry and material in the scene. */
export function disposeRoomScene(scene: RoomScene): void {
  for (const layered of scene.matter.values()) clearLayered(layered);
  scene.matter.clear();
  disposeMeshes(scene.root);
}

/** Frees every geometry and material under `root`. */
export function disposeMeshes(root: THREE.Object3D): void {
  const materials = new Set<THREE.Material>();
  root.traverse((object) => {
    if (object instanceof THREE.Mesh || object instanceof THREE.LineSegments || object instanceof THREE.Points) {
      // A kept figure geometry belongs to its FigureCache, which frees it.
      if (!object.userData.keptGeometry) object.geometry.dispose();
      const material = object.material as THREE.Material | THREE.Material[];
      for (const m of Array.isArray(material) ? material : [material]) materials.add(m);
    }
  });
  for (const material of materials) material.dispose();
}
