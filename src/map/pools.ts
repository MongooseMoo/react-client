/**
 * Liquid standing on the floor (`things[].pool`, docs/room-layout.md, "Pools"): the round spill or the whole flooded
 * floor, at the depth, in the colour and as frozen as the MOO sends it. A pool is flat and lies on the floor plan, so it
 * is drawn from these facts and not from a form.
 */
import * as THREE from "three";
import { hexToNumber } from "../avatar/colour";
import { type LayoutPool, type LayoutVector, materialLook, type RoomLayout, roomWeather, thingPool } from "../gmcp/Room";
import { floorOutline } from "./roomLayout";

/** Water's reflectance at normal incidence, for a liquid that sends no look: n = 1.333. */
const WATER_F0 = 0.0204;
/** Over the floor grid (2 mm), so a film a fraction of a millimetre deep is not lost in it, metres. */
const LEAST_HEIGHT_M = 0.003;
/** How deep one sees into a liquid that has a colour of its own (muddy, milky): the client's reading of the name, metres. */
const COLOURED_SIGHT_M = 0.05;
/** The same into ice, whose bubbles and cracks whiten it: a film shows the ground, a hand's breadth is white, metres. */
const ICE_SIGHT_M = 0.1;

/** The part of `floor` (any outline) within the round spill, as a polygon; clipped edge by edge against the circle. */
export function poolOutline(floor: readonly [number, number][], circle: LayoutPool["circle"], edges = 72): [number, number][] {
  if (!circle) return [...floor];
  const [cx, cy, radius] = circle;
  const at = (i: number): [number, number] => {
    const angle = (2 * Math.PI * i) / edges;
    return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
  };
  let kept: [number, number][] = [...floor];
  for (let i = 0; i < edges && kept.length; i++) {
    const [ax, ay] = at(i), [bx, by] = at(i + 1);
    const inside = ([x, y]: [number, number]) => (bx - ax) * (y - ay) - (by - ay) * (x - ax);
    const next: [number, number][] = [];
    kept.forEach((p, k) => {
      const q = kept[(k + 1) % kept.length];
      const sp = inside(p), sq = inside(q);
      if (sp >= 0) next.push(p);
      if ((sp >= 0) !== (sq >= 0)) {
        const t = sp / (sp - sq);
        next.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
      }
    });
    kept = next;
  }
  return kept;
}

/**
 * The surface's slope from what disturbs it: ripples running with the current, and rings where rain lands. Both ride on
 * the world position, so they are the same size on a puddle and a flood. Ice has neither.
 */
const ripples = /* glsl */ `
uniform float poolTime;
uniform vec2 poolCurrent;
uniform float poolRain;
varying vec2 vPool;
float poolHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 poolSlope() {
  vec2 slope = vec2(0.0);
  float speed = length(poolCurrent);
  if (speed > 0.0) {
    vec2 dir = poolCurrent / speed;
    vec2 across = vec2(-dir.y, dir.x);
    vec2 p = vPool - poolCurrent * poolTime;
    float s = min(speed, 1.0) * 0.12;
    slope += s * dir * cos(dot(p, dir) * 23.0 + 2.0 * sin(dot(p, across) * 7.0));
    slope += s * across * 0.6 * cos(dot(p, across) * 31.0 + 2.0 * sin(dot(p, dir) * 5.0));
  }
  if (poolRain > 0.0) {
    // One drop at a time in each 20 cm square, each at its own moment and place.
    vec2 cell = floor(vPool / 0.2);
    for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) {
      vec2 c = cell + vec2(float(i), float(j));
      float beat = poolTime * 1.4 + poolHash(c) * 7.0;
      float drop = floor(beat);
      if (poolHash(c + drop * 1.7) > poolRain) continue;
      float age = fract(beat);
      vec2 from = vPool - (c + vec2(poolHash(c + drop), poolHash(c - drop))) * 0.2;
      float r = length(from);
      float ring = (r - age * 0.18) / 0.012;
      slope += (1.0 - age) * 0.35 * from / max(r, 1e-3) * -ring * exp(-ring * ring);
    }
  }
  return slope;
}`;

export interface PoolUniforms {
  poolTime: { value: number };
  poolCurrent: { value: THREE.Vector2 };
  poolRain: { value: number };
}

/** A pool's surface: clear and tinted by its depth, clouded by a colour of its own, whitened as it freezes. */
export function poolMaterial(pool: LayoutPool, rain: number): THREE.MeshPhysicalMaterial {
  const look = pool.components.length ? materialLook(pool.components[0]) : undefined;
  const clear = !look || look.response === "glass";
  const r = Math.sqrt(look?.f0 ?? WATER_F0);
  const ice = pool.frozen;
  // A colour of its own is something in the liquid: the deeper it is, the less of the floor shows.
  const seen = clear ? (pool.colour ? Math.exp(-pool.depth_m / COLOURED_SIGHT_M) : 1) : 0;
  const colour = new THREE.Color(pool.colour ? hexToNumber(pool.colour.hex) : clear ? 0xffffff : hexToNumber(look!.colour));
  const material = new THREE.MeshPhysicalMaterial({
    color: colour,
    metalness: look?.response === "metal" ? 1 : 0,
    // Ice on a floor is scratched: less smooth than the water it was.
    roughness: 0.02 + 0.28 * ice,
    transmission: seen * Math.exp((-ice * pool.depth_m) / ICE_SIGHT_M),
    ior: Math.min(2.333, (1 + r) / (1 - r)),
    thickness: pool.depth_m,
    attenuationColor: new THREE.Color(look?.attenuation_colour ? hexToNumber(look.attenuation_colour) : 0xffffff),
    attenuationDistance: look?.attenuation_m ?? Number.POSITIVE_INFINITY,
    side: THREE.DoubleSide,
  });
  const [east = 0, north = 0] = pool.current ?? [];
  const uniforms: PoolUniforms = {
    poolTime: { value: 0 },
    poolCurrent: { value: new THREE.Vector2(east, north).multiplyScalar(1 - ice) },
    poolRain: { value: ice >= 0.5 ? 0 : Math.min(1, rain / 10) },
  };
  material.userData.pool = uniforms;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vPool;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvPool = (modelMatrix * vec4(position, 1.0)).xy;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${ripples}`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
  vec2 slope = poolSlope();
  normal = normalize(normal - faceDirection * (viewMatrix * vec4(slope, 0.0, 0.0)).xyz);`);
  };
  material.customProgramCacheKey = () => "pool";
  return material;
}

/** Moves the pools' ripples and rain rings to a time in seconds; returns whether any moves, and so needs drawing again. */
export function stepPools(pools: Iterable<THREE.Mesh>, seconds: number): boolean {
  let moving = false;
  for (const mesh of pools) {
    const { poolTime, poolRain, poolCurrent } = (mesh.material as THREE.Material).userData.pool as PoolUniforms;
    poolTime.value = seconds;
    moving ||= poolRain.value > 0 || poolCurrent.value.lengthSq() > 0;
  }
  return moving;
}

/** One flat mesh for each pool in the room, by its thing's id. */
export function poolMeshes(layout: RoomLayout): Map<string, THREE.Mesh> {
  const [w, d]: LayoutVector = layout.size;
  const floor: [number, number][] = floorOutline(layout) ?? [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]];
  const rain = roomWeather(layout).rain_mm_h ?? 0;
  const meshes = new Map<string, THREE.Mesh>();
  for (const thing of layout.things) {
    const pool = thingPool(thing);
    if (!pool) continue;
    const outline = poolOutline(floor, pool.circle);
    if (outline.length < 3) continue;
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(outline.map(([x, y]) => new THREE.Vector2(x, y)))), poolMaterial(pool, rain));
    mesh.position.z = Math.max(LEAST_HEIGHT_M, pool.depth_m);
    mesh.receiveShadow = true;
    mesh.userData.part = "pool";
    meshes.set(thing.id, mesh);
  }
  return meshes;
}
