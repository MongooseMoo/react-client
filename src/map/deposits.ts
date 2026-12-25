/**
 * What lies on things and on the room's own surfaces (`deposits`, docs/room-layout.md, "Deposits"): dust, frost, dew,
 * spills. The MOO says where each patch lies, how thick it is and what share of the surface it hides. It is painted onto
 * whatever of the thing faces the patch's normal within its corners, since the patch lies on the thing's bounding box
 * and the thing's own form may dip below it (a chair's seat under its back).
 */
import * as THREE from "three";
import { hexToNumber } from "../avatar/colour";
import { type LayoutDeposit, materialLook, type RoomLayout, roomDeposits, thingDeposits } from "../gmcp/Room";

/** The most patches painted on one thing; the MOO sends the ones that hide most first. */
export const MOST_PATCHES = 8;
/** The film of liquid that makes a surface read as fully wet, metres: the client's reading of the thickness. */
const WET_M = 5e-5;
/** How much a porous matte surface darkens when it is wet through: an estimate for wood, stone, cloth. */
const WET_DARKENS = 0.35;
const WET_ROUGHNESS = 0.06;
/** Frost, snow and ground glass: a clear solid in grains scatters all it does not let through. */
const CLEAR_GRAINS = 0xf2f6fa;

export interface DepositPaint {
  /** Linear. */
  colour: THREE.Color;
  roughness: number;
  metalness: number;
  /** The share of the surface hidden, 0 to 1. */
  hides: number;
  /** How wet the surface reads, 0 to 1. */
  wet: number;
}

/** How one patch looks, from its thickness, what it hides and its materials' measured looks. */
export function depositPaint(patch: LayoutDeposit): DepositPaint {
  const liquid = patch.phase === "liquid";
  const colour = new THREE.Color(0, 0, 0);
  let share = 0;
  let metal = 0;
  for (const part of patch.components) {
    const look = materialLook(part);
    if (!look) continue;
    const amount = part.fraction ?? 1;
    const seen = new THREE.Color(!liquid && look.response === "glass" ? CLEAR_GRAINS : hexToNumber(look.colour));
    colour.add(seen.multiplyScalar(amount));
    if (look.response === "metal") metal += amount;
    share += amount;
  }
  if (share > 0) colour.multiplyScalar(1 / share);
  else colour.set(0x8a857c);
  const metalness = share > 0 ? metal / share : 0;
  return {
    colour,
    roughness: liquid ? WET_ROUGHNESS : 0.95 - 0.5 * metalness,
    metalness,
    hides: patch.hides,
    wet: liquid ? 1 - Math.exp(-patch.thickness_m / WET_M) : 0,
  };
}

const vertexHead = /* glsl */ `
varying vec3 vDepositAt;
varying vec3 vDepositFacing;
`;
const vertexBody = /* glsl */ `
vDepositAt = (modelMatrix * vec4(transformed, 1.0)).xyz;
vDepositFacing = mat3(modelMatrix) * normal;
`;
const fragmentHead = /* glsl */ `
varying vec3 vDepositAt;
varying vec3 vDepositFacing;
uniform vec3 depositLo[DEPOSITS];
uniform vec3 depositHi[DEPOSITS];
uniform vec3 depositNormal[DEPOSITS];
uniform vec3 depositColour[DEPOSITS];
uniform vec4 depositLook[DEPOSITS]; // hides, wet, roughness, metalness
`;
/** After the surface's own colour, roughness and metalness are known, and before they are lit. */
const fragmentBody = /* glsl */ `
{
  vec3 facing = normalize(vDepositFacing);
  for (int i = 0; i < DEPOSITS; i++) {
    vec3 n = depositNormal[i];
    vec3 along = 1.0 - abs(n);
    vec3 within = step(depositLo[i] - 0.001, vDepositAt) * step(vDepositAt, depositHi[i] + 0.001);
    within = mix(vec3(1.0), within, along);
    float here = within.x * within.y * within.z * smoothstep(0.35, 0.75, dot(facing, n));
    float wet = here * depositLook[i].y;
    float porous = (1.0 - metalnessFactor) * smoothstep(0.4, 0.8, roughnessFactor);
    diffuseColor.rgb *= 1.0 - ${WET_DARKENS.toFixed(2)} * wet * porous;
    roughnessFactor = mix(roughnessFactor, ${WET_ROUGHNESS.toFixed(2)}, wet);
    float hides = here * depositLook[i].x;
    diffuseColor.rgb = mix(diffuseColor.rgb, depositColour[i], hides);
    roughnessFactor = mix(roughnessFactor, depositLook[i].z, hides);
    metalnessFactor = mix(metalnessFactor, depositLook[i].w, hides);
  }
}
`;

/** `material` with `patches` lying on it: a copy, since one material may be shared by many things. */
export function depositedMaterial(material: THREE.MeshStandardMaterial, patches: LayoutDeposit[]): THREE.MeshStandardMaterial {
  const shown = patches.slice(0, MOST_PATCHES);
  const paints = shown.map(depositPaint);
  // Material.copy writes userData out as JSON, which the surface uniforms' textures do not survive.
  const { userData } = material;
  material.userData = {};
  const coated = material.clone();
  material.userData = userData;
  coated.userData = { ...userData, deposits: shown };
  coated.defines = { ...material.defines, DEPOSITS: shown.length };
  const uniforms = {
    depositLo: { value: shown.map((p) => new THREE.Vector3(...p.lo)) },
    depositHi: { value: shown.map((p) => new THREE.Vector3(...p.hi)) },
    depositNormal: { value: shown.map((p) => new THREE.Vector3(...p.normal)) },
    depositColour: { value: paints.map((p) => new THREE.Vector3(p.colour.r, p.colour.g, p.colour.b)) },
    depositLook: { value: paints.map((p) => new THREE.Vector4(p.hides, p.wet, p.roughness, p.metalness)) },
  };
  coated.onBeforeCompile = (shader, renderer) => {
    material.onBeforeCompile(shader, renderer);
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${vertexHead}`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\n${vertexBody}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${fragmentHead}`)
      .replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>\n${fragmentBody}`);
  };
  coated.customProgramCacheKey = () => `${material.customProgramCacheKey()}:deposits`;
  return coated;
}

/** One thing's painted meshes, with the materials they had clean. */
export interface Deposited {
  over: THREE.Object3D[];
  as: string;
  clean: Map<THREE.Mesh, THREE.MeshStandardMaterial>;
}

/** Forgets what lies on a thing: back to its clean materials, or, once its meshes are gone (`gone`), rid of those too. */
export function clearDeposited(painted: Deposited, gone = false): void {
  const coats = new Set<THREE.MeshStandardMaterial>();
  for (const [mesh, material] of painted.clean) {
    const coat = mesh.material as THREE.MeshStandardMaterial;
    coats.add(coat);
    if (gone) material.dispose();
    else {
      material.envMap = coat.envMap;
      mesh.material = material;
    }
  }
  for (const coat of coats) coat.dispose();
}

function paint(over: THREE.Object3D[], patches: LayoutDeposit[], as: string): Deposited {
  const clean = new Map<THREE.Mesh, THREE.MeshStandardMaterial>();
  const coats = new Map<THREE.Material, THREE.MeshStandardMaterial>();
  for (const root of over) {
    root.traverse((object) => {
      if (!(object instanceof THREE.Mesh) || !(object.material instanceof THREE.MeshStandardMaterial)) return;
      const material = object.material;
      let coat = coats.get(material);
      if (!coat) {
        coat = depositedMaterial(material, patches);
        coats.set(material, coat);
      }
      clean.set(object, material);
      object.material = coat;
    });
  }
  return { over, as, clean };
}

const same = (a: THREE.Object3D[], b: THREE.Object3D[]) => a.length === b.length && a.every((o, i) => o === b[i]);

/**
 * Paints what `layout` says lies on each thing in `things` and on the room's own `surfaces` (kept under ""), where
 * `painted` does not show it so already. Returns whether anything changed.
 */
export function paintDeposits(painted: Map<string, Deposited>, layout: RoomLayout, things: Map<string, THREE.Object3D>, surfaces: THREE.Object3D[]): boolean {
  const lying = new Map<string, { over: THREE.Object3D[]; patches: LayoutDeposit[] }>();
  const own = roomDeposits(layout);
  if (own.length) lying.set("", { over: surfaces, patches: own });
  for (const thing of layout.things) {
    if (thing.deposits === undefined) continue;
    const group = things.get(thing.id);
    const patches = thingDeposits(thing);
    if (group && patches.length) lying.set(thing.id, { over: [group], patches });
  }
  let changed = false;
  for (const [id, was] of painted) {
    const now = lying.get(id);
    if (now && same(now.over, was.over) && JSON.stringify(now.patches) === was.as) {
      lying.delete(id);
      continue;
    }
    const there = id === "" ? surfaces : [things.get(id)];
    clearDeposited(was, !was.over.every((o) => there.includes(o)));
    painted.delete(id);
    changed = true;
  }
  for (const [id, { over, patches }] of lying) {
    painted.set(id, paint(over, patches, JSON.stringify(patches)));
    changed = true;
  }
  return changed;
}
