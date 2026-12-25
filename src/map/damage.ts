/**
 * What damage does to a surface (`damage`, docs/room-layout.md, "Damage"). The MOO says how much of what it can take
 * each part has taken, how much of that was heat, and how far each material stretches before it breaks; what stretches
 * dents, what does not cracks, and what is woven tears. The marks are made in the part's own metres, so they stay on it
 * as it moves and are the size of the part they are on.
 */
import * as THREE from "three";
import { type LayoutDamage, type LayoutMaterial, type LayoutThing, materialSurface } from "../gmcp/Room";
import type { MatterLayer } from "./matter";
import { mainComponent } from "./roomLayout";

/** Below this a material breaks before it bends: the MOO's own line between brittle and ductile (`tube_limits`). */
export const BRITTLE = 0.05;

export type Breakage = "dents" | "cracks" | "tears";

/** How a material gives way. One without a measured ductility is taken to dent. */
export function breakage(material: LayoutMaterial | undefined): Breakage {
  if (!material) return "dents";
  if (materialSurface(material)?.kind === "woven") return "tears";
  const { ductility } = material;
  return typeof ductility === "number" && ductility < BRITTLE ? "cracks" : "dents";
}

/** One mesh's damage. */
export interface MeshDamage {
  /** 0 to 1. */
  taken: number;
  burnt: number;
  by: Breakage;
  /** Cracks in glass catch the light; in anything else they are dark. */
  clear: boolean;
  /** How far apart the marks are, metres. */
  size: number;
}

/** The share a part has taken: its own, or that of the part it belongs to (`body/door`), or none. */
export function partTaken(damage: LayoutDamage, role: string): number {
  for (let at = role; at; at = at.includes("/") ? at.slice(0, at.lastIndexOf("/")) : "") {
    if (Object.hasOwn(damage.parts, at)) return damage.parts[at];
  }
  return 0;
}

export function meshDamage(mesh: THREE.Mesh, thing: LayoutThing, damage: LayoutDamage): MeshDamage | undefined {
  const role = mesh.userData.role as string | undefined;
  const known = role !== undefined && Object.keys(damage.parts).length > 0;
  const taken = known ? partTaken(damage, role) : damage.fraction;
  if (taken <= 0 && damage.burnt <= 0) return undefined;
  const material = (thing.form_parts?.find((part) => part.role === role)?.material as LayoutMaterial | undefined) ?? mainComponent(thing);
  mesh.updateWorldMatrix(true, false);
  if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
  const extent = (mesh.geometry.boundingBox as THREE.Box3).getSize(new THREE.Vector3()).multiply(new THREE.Vector3().setFromMatrixScale(mesh.matrixWorld));
  const [, middle] = extent.toArray().sort((a, b) => a - b);
  return { taken, burnt: damage.burnt, by: breakage(material), clear: material?.response === "glass", size: Math.min(0.5, Math.max(0.01, middle * 0.35)) };
}

const vertexHead = /* glsl */ `
varying vec3 vDamageAt;
`;
const vertexBody = /* glsl */ `
vDamageAt = transformed * vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
`;
const fragmentHead = /* glsl */ `
varying vec3 vDamageAt;
uniform vec4 damageMarks; // dents, cracks, tears, burnt: 0 to 1
uniform float damageSize; // metres
uniform float damageClear;
float damageHash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}
float damageNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(damageHash(i), damageHash(i + vec3(1, 0, 0)), f.x), mix(damageHash(i + vec3(0, 1, 0)), damageHash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(damageHash(i + vec3(0, 0, 1)), damageHash(i + vec3(1, 0, 1)), f.x), mix(damageHash(i + vec3(0, 1, 1)), damageHash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
/** How far (in cells) from the nearest edge between two cells scattered through space: cracks run along the edges. */
float damageEdge(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  float first = 9.0;
  float second = 9.0;
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
    vec3 g = vec3(float(x), float(y), float(z));
    vec3 at = g + vec3(damageHash(i + g), damageHash(i + g + 17.0), damageHash(i + g + 31.0)) - f;
    float d = length(at);
    if (d < first) { second = first; first = d; } else second = min(second, d);
  }
  return second - first;
}
`;
/** Before anything lies on it: dust settles over the cracks. */
const fragmentBody = /* glsl */ `
vec3 damageP = vDamageAt / damageSize + 7.3;
// Marks finer than the picture can show would only sparkle: they fade out as they shrink to a few pixels.
float damageSeen = 1.0 - smoothstep(0.15, 0.5, length(fwidth(damageP)));
{
  float worst = max(damageMarks.x, max(damageMarks.y, damageMarks.z));
  // Where the blows fell: patches that spread until, at the worst, they cover it.
  float struck = smoothstep(0.75 - worst, 1.0 - worst, damageNoise(damageP * 0.6 + 40.0)) * damageSeen;
  float scuffs = struck * smoothstep(0.45, 0.8, damageNoise(damageP * vec3(9.0, 23.0, 14.0))) * worst;
  roughnessFactor = mix(roughnessFactor, 0.8, min(1.0, scuffs * 1.5));
  diffuseColor.rgb *= 1.0 - 0.35 * scuffs;
  // A dent's creases are where its paint chips and light does not reach.
  float crease = 1.0 - smoothstep(0.02, 0.16, abs(damageNoise(damageP) * 2.0 - 1.0));
  float fold = 1.0 - smoothstep(0.02, 0.12, abs(damageNoise(damageP * 2.3 + 5.0) * 2.0 - 1.0));
  diffuseColor.rgb *= 1.0 - min(0.6, 1.4 * damageMarks.x) * struck * max(crease, 0.6 * fold);
  if (damageMarks.y > 0.0) {
    float edge = damageEdge(damageP * 1.6);
    float width = 0.02 + 0.05 * damageMarks.y;
    float crack = struck * (1.0 - smoothstep(width * 0.4, width + fwidth(edge), edge));
    diffuseColor.rgb = mix(diffuseColor.rgb, damageClear > 0.5 ? vec3(0.75) : diffuseColor.rgb * 0.12, crack);
    diffuseColor.a = max(diffuseColor.a, crack * 0.8);
    roughnessFactor = mix(roughnessFactor, 0.9, crack);
    metalnessFactor *= 1.0 - crack;
  }
  if (damageMarks.z > 0.0) {
    float tear = smoothstep(0.78 - 0.4 * damageMarks.z, 0.82 - 0.4 * damageMarks.z, damageNoise(damageP * vec3(1.3, 3.1, 1.7)));
    diffuseColor.rgb *= 1.0 - 0.85 * tear;
  }
  float soot = damageMarks.w * (0.55 + 0.45 * damageNoise(vDamageAt * 7.0 + 11.0));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012, 0.010, 0.009), soot);
  roughnessFactor = mix(roughnessFactor, 0.95, soot);
  metalnessFactor *= 1.0 - soot;
}
`;
/** Dents bend the light: the surface leans by the slope of its creased height, as a bump map's does, in metres. */
const fragmentNormal = /* glsl */ `
if (damageMarks.x > 0.0) {
  float struck = smoothstep(0.75 - damageMarks.x, 1.0 - damageMarks.x, damageNoise(damageP * 0.6 + 40.0)) * damageSeen;
  float creased = abs(damageNoise(damageP) * 2.0 - 1.0) + 0.4 * abs(damageNoise(damageP * 2.3 + 5.0) * 2.0 - 1.0);
  float height = damageSize * 0.9 * damageMarks.x * struck * creased;
  vec3 across = dFdx(-vViewPosition);
  vec3 up = dFdy(-vViewPosition);
  vec3 r1 = cross(up, normal);
  vec3 r2 = cross(normal, across);
  float det = dot(across, r1);
  vec3 lean = sign(det) * (dFdx(height) * r1 + dFdy(height) * r2);
  normal = normalize(abs(det) * normal - lean);
}
`;

export function damageLayer({ taken, burnt, by, clear, size }: MeshDamage): MatterLayer {
  const marks = new THREE.Vector4(by === "dents" ? taken : 0, by === "cracks" ? taken : 0, by === "tears" ? taken : 0, burnt);
  return {
    kind: "damage",
    uniforms: { damageMarks: { value: marks }, damageSize: { value: size }, damageClear: { value: clear ? 1 : 0 } },
    vertex: { common: vertexHead, begin_vertex: vertexBody },
    fragment: { common: fragmentHead, metalnessmap_fragment: fragmentBody, normal_fragment_maps: fragmentNormal },
  };
}
