import * as THREE from "three";
import { type LayoutThing, type MaterialSurface, materialSurface, type SurfaceKind } from "../gmcp/Room";
import { mainComponent } from "./roomLayout";

/**
 * Surface microstructure: how a material's surface is built at the millimetre scale, drawn from the `surface` record
 * the MOO sends with each material and room finish (docs/room-layout.md, "surface"). Nothing here guesses a surface
 * from a name: a material without a sent `surface` is drawn plain.
 *
 * Each kind has one tileable pattern generated here once (no downloaded art): a 256 x 256 RGBA texture whose red and
 * green hold the height's slope along and across the pattern (per feature), blue how far the colour departs from the
 * material's mean and alpha how far its roughness does. The texture's u runs along the grain or the brush lines and
 * spans `along` features, its v spans `across`. Wood draws its growth rings as a solid texture as well: rings round a
 * pith axis along the grain, cut by the surface, so the figure a board shows comes out at the true ring spacing.
 *
 * The material samples the pattern triplanar in the part's own frame in metres (a box's UVs run 0 to 1 per face
 * whatever its size), with the pattern's u along the part's longest axis (`markSurfaceGrain`). Colour departures
 * average to 0, so the material's measured colour stays its mean; the mipmaps average the pattern away at a distance.
 * The sent roughness is the measured, far-field one, which already holds the slopes too small to see; where the
 * pattern is resolved, those slopes are drawn as normals and taken back out of the roughness.
 */

/** The pattern texture's side, texels. */
export const PATTERN_SIZE = 256;
/** The size of the slow colour and roughness drift every surface has, metres (one tile of the drift texture). */
export const MACRO_M = 0.45;
/**
 * Wood: no board is wider across the grain than its tree allows, so a wood surface is drawn in pieces at most this
 * wide (a glued panel), each with its own pith. Metres.
 */
export const BOARD_M = 0.14;
/** Wood: how long each piece runs along the grain before the next starts, metres. */
export const BOARD_LENGTH_M = 2.1;

interface Pattern {
  /** Features the tile spans along the grain (texture u) and across it (v). */
  along: number;
  across: number;
  /** At (x, y) in features, x in [0, along), y in [0, across): height, colour and roughness, each any range. */
  at(x: number, y: number): { h: number; a: number; r: number };
}

const mod = (a: number, n: number) => ((a % n) + n) % n;

/** A hash of two integers and a seed, in [0, 1). */
export function hash(x: number, y: number, seed: number): number {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const smooth = (t: number) => t * t * (3 - 2 * t);
const smoothstep = (a: number, b: number, x: number) => smooth(Math.min(1, Math.max(0, (x - a) / (b - a))));

/** Value noise in [0, 1) repeating every `px` along x and `py` along y (integers). */
function noise(x: number, y: number, px: number, py: number, seed: number): number {
  const xi = Math.floor(x), yi = Math.floor(y);
  const fx = smooth(x - xi), fy = smooth(y - yi);
  const c = (i: number, j: number) => hash(mod(xi + i, px), mod(yi + j, py), seed);
  return (c(0, 0) * (1 - fx) + c(1, 0) * fx) * (1 - fy) + (c(0, 1) * (1 - fx) + c(1, 1) * fx) * fy;
}

/** Fractal value noise, `octaves` octaves, each repeating as the first. */
function fbm(x: number, y: number, px: number, py: number, octaves: number, seed: number): number {
  let sum = 0, amplitude = 0.5, total = 0;
  for (let o = 0; o < octaves; o++) {
    const f = 2 ** o;
    sum += amplitude * noise(x * f, y * f, px * f, py * f, seed + o * 31);
    total += amplitude;
    amplitude *= 0.5;
  }
  return sum / total;
}

/** Cellular noise over `nx` x `ny` cells repeating: the nearest and second nearest distances, the nearest cell's id and point. */
function worley(x: number, y: number, nx: number, ny: number, seed: number): { f1: number; f2: number; id: number; cx: number; cy: number } {
  const xi = Math.floor(x), yi = Math.floor(y);
  let f1 = Infinity, f2 = Infinity, id = 0, cx = 0, cy = 0;
  for (let j = -1; j <= 1; j++) {
    for (let i = -1; i <= 1; i++) {
      const wi = mod(xi + i, nx), wj = mod(yi + j, ny);
      const px = xi + i + hash(wi, wj, seed), py = yi + j + hash(wi, wj, seed + 1);
      const d = Math.hypot(px - x, py - y);
      if (d < f1) {
        f2 = f1;
        f1 = d;
        id = wi + wj * nx;
        cx = px;
        cy = py;
      } else if (d < f2) f2 = d;
    }
  }
  return { f1, f2, id, cx, cy };
}

/** A plain weave (or, `knit`, stockinette loops) of yarns one feature apart, each with fibres along it. */
function yarnFibres(x: number, y: number, along: boolean, seed: number): number {
  return along ? fbm(x * 2, y * 16, 8, 64, 2, seed) : fbm(x * 16, y * 2, 64, 8, 2, seed);
}

/** Each kind's pattern; smooth and liquid surfaces have none (only the slow drift). */
export const PATTERNS: Readonly<Partial<Record<SurfaceKind, Pattern>>> = {
  // Wood between the rings (drawn in the shader): fibres streaking along the grain and open pores, a feature being one
  // ring's width.
  wood_grain: {
    along: 96,
    across: 24,
    at(x, y) {
      const fibre = fbm(x * 0.5, y * 8, 48, 192, 3, 11);
      const pore = smoothstep(0.72, 0.88, noise(x * 1.5, y * 12, 144, 288, 17));
      return { h: 0.5 * fibre - 0.6 * pore, a: 0.6 * (fibre - 0.5) - 0.6 * pore, r: 0.8 * pore + 0.3 * (fibre - 0.5) };
    },
  },
  // Fine parallel grooves a feature apart, in bundles of 4 and 16 that the abrasive left a little deeper.
  brushed: {
    along: 8,
    across: 64,
    at(x, y) {
      const line = Math.floor(y);
      const depth = 0.5 * hash(mod(line, 64), 0, 23) + 0.3 * hash(mod(line >> 2, 16), 1, 23) + 0.2 * hash(mod(line >> 4, 4), 2, 23);
      const drift = noise(x * 2, y, 16, 64, 29);
      const h = depth * (0.55 + 0.45 * Math.sin(Math.PI * (y - line))) + 0.15 * drift;
      return { h, a: depth + 0.3 * drift, r: depth };
    },
  },
  // A plain weave: warp along, weft across, each passing over one and under the next.
  woven: {
    along: 4,
    across: 4,
    at(x, y) {
      const i = Math.floor(y), j = Math.floor(x);
      const warp = Math.sin(Math.PI * (y - i)) * (0.5 + 0.5 * Math.cos(Math.PI * (x - 0.5) + Math.PI * i));
      const weft = Math.sin(Math.PI * (x - j)) * (0.5 + 0.5 * Math.cos(Math.PI * (y - 0.5) + Math.PI * j + Math.PI));
      const top = warp >= weft;
      const h = Math.max(warp, weft);
      const fibres = yarnFibres(x, y, top, 37);
      return { h: h + 0.15 * fibres, a: 0.7 * h + 0.4 * fibres - (h < 0.15 ? 0.5 : 0), r: 0.4 * fibres - 0.3 * h };
    },
  },
  // Stockinette: each stitch two slanted legs, a V, interlocking with the rows above and below.
  knit: {
    along: 4,
    across: 4,
    at(x, y) {
      let h = 0;
      for (const shift of [0, 0.5]) {
        const fx = mod(x, 1), fy = mod(y + shift, 1);
        for (const side of [-1, 1]) {
          const cx = 0.5 + side * 0.22, cy = 0.5;
          const c = Math.cos(side * 0.5), s = Math.sin(side * 0.5);
          const dx = fx - cx, dy = fy - cy;
          const u = (c * dx - s * dy) / 0.2, v = (s * dx + c * dy) / 0.55;
          h = Math.max(h, Math.max(0, 1 - (u * u + v * v)) ** 2 * (shift ? 0.85 : 1));
        }
      }
      const fibres = fbm(x * 8, y * 8, 32, 32, 2, 41);
      return { h: h + 0.1 * fibres, a: 0.6 * h + 0.3 * fibres, r: 0.3 * fibres - 0.2 * h };
    },
  },
  // Pebbled grain: rounded cells parted by creases; the tops worn a little smoother.
  leather_grain: {
    along: 8,
    across: 8,
    at(x, y) {
      const w = worley(x, y, 8, 8, 43);
      const top = smoothstep(0, 0.3, w.f2 - w.f1);
      const fine = fbm(x * 4, y * 4, 32, 32, 2, 47);
      return { h: top * (1 - 0.25 * w.f1) + 0.1 * fine, a: 0.8 * top + 0.2 * fine, r: -0.7 * top + 0.3 * fine };
    },
  },
  // Grains of different minerals side by side, a feature across, each its own shade and sheen.
  granular: {
    along: 8,
    across: 8,
    at(x, y) {
      const w = worley(x, y, 8, 8, 53);
      const q = hash(w.id, 0, 59);
      const shade = q < 0.15 ? -1 : q > 0.88 ? 1 : (q - 0.5) * 0.6;
      const edge = 1 - smoothstep(0, 0.1, w.f2 - w.f1);
      return { h: 0.3 * q - 0.5 * edge, a: shade - 0.3 * edge, r: hash(w.id, 3, 59) - 0.5 + 0.5 * edge };
    },
  },
  // Crystals: flat facets each tilted its own way, so they catch the light one by one.
  crystalline: {
    along: 6,
    across: 6,
    at(x, y) {
      const w = worley(x, y, 6, 6, 61);
      const tx = hash(w.id, 1, 67) - 0.5, ty = hash(w.id, 2, 67) - 0.5;
      const h = 0.5 + 0.5 * ((x - w.cx) * tx + (y - w.cy) * ty) - 0.2 * (1 - smoothstep(0, 0.06, w.f2 - w.f1));
      return { h, a: hash(w.id, 3, 67) - 0.5, r: hash(w.id, 4, 67) - 0.5 };
    },
  },
  // Veins: thin winding lines a feature apart through a mottled ground.
  veined: {
    // Eight vein spacings a tile, so the veins' wandering does not visibly repeat (veins run centimetres apart).
    along: 8,
    across: 8,
    at(x, y) {
      const n = fbm(x * 2, y * 2, 16, 16, 5, 71);
      const vein = 1 - smoothstep(0, 0.035, Math.abs(n - 0.5));
      const ground = fbm(x * 3, y * 3, 24, 24, 4, 73);
      return { h: -0.2 * vein, a: -vein + 0.6 * (ground - 0.5), r: 0.5 * vein };
    },
  },
  // A cast or moulded surface: soft, sparse pits in an otherwise even skin.
  cast: {
    along: 8,
    across: 8,
    at(x, y) {
      const w = worley(x, y, 8, 8, 79);
      const pit = hash(w.id, 0, 83) < 0.35 ? 1 - smoothstep(0, 0.3, w.f1) : 0;
      const skin = fbm(x, y, 8, 8, 3, 89);
      return { h: -pit + 0.25 * skin, a: -0.4 * pit + 0.2 * (skin - 0.5), r: 0.6 * pit + 0.4 * (skin - 0.5) };
    },
  },
  // Open cells, a feature across, parted by thin walls; the cells' insides in shadow.
  cellular: {
    along: 6,
    across: 6,
    at(x, y) {
      const w = worley(x, y, 6, 6, 97);
      const wall = 1 - smoothstep(0.02, 0.18, w.f2 - w.f1);
      return { h: wall, a: wall, r: -0.3 * wall };
    },
  },
  // Felted fibres, a feature thick, lying every way.
  fibrous: {
    along: 8,
    across: 8,
    at(x, y) {
      const u = x / 8, v = y / 8;
      let h = 0;
      [[1, 0], [0, 1], [1, 1], [1, -1], [2, 1], [1, 2], [2, -1], [1, -2]].forEach(([a, b], k) => {
        const n = noise((a * u + b * v) * 4, (-b * u + a * v) * 64, 4, 64, 101 + k);
        h = Math.max(h, smoothstep(0.62, 0.8, n));
      });
      return { h, a: h, r: 0.5 * (h - 0.5) };
    },
  },
};

/** A pattern's texture and the numbers the material needs from it. */
export interface PatternMap {
  texture: THREE.DataTexture;
  along: number;
  across: number;
  /** The largest slope stored (per feature, for a height spanning 0 to 1): red and green are slope / gScale. */
  gScale: number;
  /** The root mean square stored slope, as a fraction of gScale. */
  gRms: number;
}

/** Shifts and scales `values` to a mean of 0 and a largest departure of 1. */
function centred(values: Float32Array): Float32Array {
  let mean = 0;
  for (const v of values) mean += v;
  mean /= values.length;
  let most = 0;
  for (const v of values) most = Math.max(most, Math.abs(v - mean));
  return values.map((v) => (most > 0 ? (v - mean) / most : 0));
}

/** Byte for a value in [-1, 1], 128 at 0. */
const byte = (v: number) => Math.max(0, Math.min(255, Math.round(127.5 + 127.5 * v)));

/** The pattern's texel values, `patternData`, separated from the texture so they can be checked. */
export function patternData(pattern: Pattern): { data: Uint8Array; gScale: number; gRms: number } {
  const n = PATTERN_SIZE;
  const h = new Float32Array(n * n), a = new Float32Array(n * n), r = new Float32Array(n * n);
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const s = pattern.at(((i + 0.5) / n) * pattern.along, ((j + 0.5) / n) * pattern.across);
      h[j * n + i] = s.h;
      a[j * n + i] = s.a;
      r[j * n + i] = s.r;
    }
  }
  let lo = Infinity, hi = -Infinity;
  for (const v of h) {
    lo = Math.min(lo, v);
    hi = Math.max(hi, v);
  }
  const span = hi - lo || 1;
  const gu = new Float32Array(n * n), gv = new Float32Array(n * n);
  let gScale = 0;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const at = (ii: number, jj: number) => (h[mod(jj, n) * n + mod(ii, n)] - lo) / span;
      gu[j * n + i] = ((at(i + 1, j) - at(i - 1, j)) / 2) * (n / pattern.along);
      gv[j * n + i] = ((at(i, j + 1) - at(i, j - 1)) / 2) * (n / pattern.across);
      gScale = Math.max(gScale, Math.abs(gu[j * n + i]), Math.abs(gv[j * n + i]));
    }
  }
  gScale ||= 1;
  const colour = centred(a), rough = centred(r);
  const data = new Uint8Array(n * n * 4);
  let sq = 0;
  for (let k = 0; k < n * n; k++) {
    data[k * 4] = byte(gu[k] / gScale);
    data[k * 4 + 1] = byte(gv[k] / gScale);
    data[k * 4 + 2] = byte(colour[k]);
    data[k * 4 + 3] = byte(rough[k]);
    sq += (gu[k] / gScale) ** 2 + (gv[k] / gScale) ** 2;
  }
  return { data, gScale, gRms: Math.sqrt(sq / (n * n)) };
}

function repeatingTexture(data: Uint8Array, size: number): THREE.DataTexture {
  const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  // Grazing views of a floor keep the pattern sharp along it instead of blurring both ways.
  texture.anisotropy = 8;
  texture.colorSpace = THREE.NoColorSpace;
  texture.needsUpdate = true;
  return texture;
}

const patternMaps = new Map<SurfaceKind, PatternMap>();

/** A kind's pattern map, made the first time it is asked for and kept; undefined for a kind without a pattern. */
export function patternMap(kind: SurfaceKind): PatternMap | undefined {
  const pattern = PATTERNS[kind];
  if (!pattern) return undefined;
  let map = patternMaps.get(kind);
  if (!map) {
    const { data, gScale, gRms } = patternData(pattern);
    map = { texture: repeatingTexture(data, PATTERN_SIZE), along: pattern.along, across: pattern.across, gScale, gRms };
    patternMaps.set(kind, map);
  }
  return map;
}

const MACRO_SIZE = 128;
let macro: THREE.DataTexture | undefined;

/** The slow drift every surface has: four independent smooth noises, each centred on 128, repeating every MACRO_M. */
export function macroTexture(): THREE.DataTexture {
  if (!macro) {
    const n = MACRO_SIZE;
    const channels = [0, 1, 2, 3].map((c) => {
      const values = new Float32Array(n * n);
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) values[j * n + i] = fbm((i / n) * 4, (j / n) * 4, 4, 4, 4, 211 + c * 7);
      return centred(values);
    });
    const data = new Uint8Array(n * n * 4);
    for (let k = 0; k < n * n; k++) for (let c = 0; c < 4; c++) data[k * 4 + c] = byte(channels[c][k]);
    macro = repeatingTexture(data, n);
  }
  return macro;
}

/**
 * Latewood across one ring, t in [0, 1): the dense dark band at the end of each year's growth, a trapezoid rising from
 * RING_RISE to RING_FULL, full to RING_FALL, falling to the ring's end. A trapezoid so the shader can average it over a
 * pixel exactly (its integral is piecewise quadratic): rings closer than a pixel average to their mean, not shimmer.
 */
export const RING_RISE = 0.55;
export const RING_FULL = 0.8;
export const RING_FALL = 0.92;
export const latewood = (t: number) =>
  t < RING_RISE ? 0 : t < RING_FULL ? (t - RING_RISE) / (RING_FULL - RING_RISE) : t < RING_FALL ? 1 : (1 - t) / (1 - RING_FALL);
/** Its mean over a ring, and the largest departure from that mean: the shader centres the rings' colour on these. */
export const RING_MEAN = (RING_FULL - RING_RISE) / 2 + (RING_FALL - RING_FULL) + (1 - RING_FALL) / 2;
const RING_NORM = Math.max(RING_MEAN, 1 - RING_MEAN);

/** Kinds whose pattern has a direction (along the grain, the lines, the warp): their second copy is only shifted. */
const ORIENTED: ReadonlySet<SurfaceKind> = new Set(["wood_grain", "brushed", "woven", "knit"]);

/** The steepest slope a pattern is drawn with (rise over run): steeper relief reads as noise, not as a surface. */
export const MAX_STRENGTH = 1.5;

/** How much of the colour departure comes from the slow drift, the pattern and (wood) the rings. */
const MACRO_WEIGHT = 0.35;
const TILE_WEIGHT = 0.65;

const glslFloat = (n: number) => (Number.isInteger(n) ? `${n}.0` : `${n}`);

const VERTEX_HEAD = /* glsl */ `
attribute vec4 surfaceGrain;
varying vec3 vSurfaceP;
varying vec3 vSurfaceN;
varying vec3 vSurfaceE0;
varying vec3 vSurfaceE1;
varying vec3 vSurfaceE2;
flat varying float vSurfaceSeed;
`;

// The part's own frame in metres: each local axis scaled by how long the model matrix makes it, then permuted so that
// the first axis is the grain and the last the part's thinnest (surfaceGrain.xyz holds 1 at the grain's axis and 2 at
// the thinnest's). Unit form parts and boxes built in metres both come out in metres.
const VERTEX_BODY = /* glsl */ `
{
  vec3 surfaceScale = max(vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz)), vec3(1e-6));
  vec3 e0 = step(0.5, surfaceGrain.xyz) * step(surfaceGrain.xyz, vec3(1.5));
  vec3 e2 = step(1.5, surfaceGrain.xyz);
  vec3 e1 = vec3(1.0) - e0 - e2;
  if (dot(e0, e0) < 0.5 || dot(e2, e2) < 0.5) {
    e0 = vec3(1.0, 0.0, 0.0);
    e1 = vec3(0.0, 1.0, 0.0);
    e2 = vec3(0.0, 0.0, 1.0);
  }
  vec3 pm = position * surfaceScale;
  vSurfaceP = vec3(dot(pm, e0), dot(pm, e1), dot(pm, e2));
  vec3 nm = normal / surfaceScale;
  vSurfaceN = vec3(dot(nm, e0), dot(nm, e1), dot(nm, e2));
  mat3 mv = mat3(modelViewMatrix);
  vSurfaceE0 = normalize(mv * e0);
  vSurfaceE1 = normalize(mv * e1);
  vSurfaceE2 = normalize(mv * e2);
  vSurfaceSeed = surfaceGrain.w;
}
`;

const FRAGMENT_HEAD = /* glsl */ `
varying vec3 vSurfaceP;
varying vec3 vSurfaceN;
varying vec3 vSurfaceE0;
varying vec3 vSurfaceE1;
varying vec3 vSurfaceE2;
flat varying float vSurfaceSeed;
uniform sampler2D surfaceMacro;
uniform float surfaceFeature;
uniform float surfaceColourSpread;
uniform float surfaceRoughSpread;
uniform float surfaceSlopeVar;
#ifdef SURFACE_TILE
uniform sampler2D surfaceDetail;
uniform vec2 surfaceTile;
uniform float surfaceStrength;
// The pattern at uv, as departures in -1..1 (slopes in rg), blended with a second copy of itself by w (0 to 1) so that
// no repeat shows: the copy is shifted and, for a kind without a direction, turned (its slopes turned back). The blend
// keeps the departures' spread (Heitz and Neyret 2018: divide by the root of the summed squared weights).
vec4 surfaceTileDev(vec2 uv, float w) {
  vec4 a = texture2D(surfaceDetail, uv) * 2.0 - 1.0;
#ifdef SURFACE_ISOTROPIC
  const mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);
  vec4 b = texture2D(surfaceDetail, turn * uv + vec2(0.37, 0.71)) * 2.0 - 1.0;
  b.rg = transpose(turn) * b.rg;
#else
  vec4 b = texture2D(surfaceDetail, uv + vec2(0.37, 0.71)) * 2.0 - 1.0;
#endif
  return (a * (1.0 - w) + b * w) * inversesqrt((1.0 - w) * (1.0 - w) + w * w);
}
#endif
#ifdef SURFACE_RINGS
// The integral of the latewood trapezoid from 0 to x (any x, the profile repeating each ring).
float surfaceRingIntegral(float x) {
  float t = fract(x);
  float g = t < SURFACE_RING_RISE ? 0.0
    : t < SURFACE_RING_FULL ? (t - SURFACE_RING_RISE) * (t - SURFACE_RING_RISE) / (2.0 * (SURFACE_RING_FULL - SURFACE_RING_RISE))
    : t < SURFACE_RING_FALL ? (SURFACE_RING_FULL - SURFACE_RING_RISE) * 0.5 + (t - SURFACE_RING_FULL)
    : (SURFACE_RING_FULL - SURFACE_RING_RISE) * 0.5 + (SURFACE_RING_FALL - SURFACE_RING_FULL)
      + (t - SURFACE_RING_FALL) - (t - SURFACE_RING_FALL) * (t - SURFACE_RING_FALL) / (2.0 * (1.0 - SURFACE_RING_FALL));
  return floor(x) * SURFACE_RING_MEAN + g;
}
#endif
float surfaceHash(vec2 p, float s) {
  return fract(sin(dot(p, vec2(127.1, 311.7)) + s * 113.5) * 43758.5453);
}
`;

// Before the colour is read: the triplanar weights, the drift, the pattern (colour, roughness, slopes as a view-space
// bump) and the wood's rings. Planes: the end plane (normal along the grain) uses the two cross axes; the other two
// put the pattern's u along the grain.
const FRAGMENT_DETAIL = /* glsl */ `
vec3 surfaceW = pow(abs(vSurfaceN), vec3(4.0));
surfaceW /= max(surfaceW.x + surfaceW.y + surfaceW.z, 1e-5);
vec3 surfaceP = vSurfaceP;
float surfaceFoot = max(length(dFdx(surfaceP)), length(dFdy(surfaceP)));
vec2 surfaceSeed2 = vec2(17.31, 5.13) * vSurfaceSeed;
#ifdef SURFACE_RINGS
// Each board its own stretch of the pattern.
vec2 surfaceBoard = floor(surfaceP.yz / SURFACE_BOARD_M);
surfaceSeed2 += vec2(surfaceHash(surfaceBoard, 1.7 + vSurfaceSeed), surfaceHash(surfaceBoard, 2.9 + vSurfaceSeed)) * 13.0;
#endif
vec2 surfaceCE = surfaceP.yz, surfaceCY = surfaceP.xz, surfaceCZ = surfaceP.xy;
vec4 surfaceMacroS = surfaceW.x * texture2D(surfaceMacro, surfaceCE / SURFACE_MACRO_M + surfaceSeed2)
  + surfaceW.y * texture2D(surfaceMacro, surfaceCY / SURFACE_MACRO_M + surfaceSeed2)
  + surfaceW.z * texture2D(surfaceMacro, surfaceCZ / SURFACE_MACRO_M + surfaceSeed2);
float surfaceAlbedo = (surfaceMacroS.r * 2.0 - 1.0) * SURFACE_MACRO_WEIGHT;
float surfaceRoughDev = (surfaceMacroS.g * 2.0 - 1.0) * 0.5;
vec3 surfaceBump = vec3(0.0);
float surfaceResolved = 0.0;
#ifdef SURFACE_TILE
{
  float blend = smoothstep(0.3, 0.7, surfaceMacroS.a);
  vec4 dE = surfaceTileDev(surfaceCE / surfaceTile.yy + surfaceSeed2, blend);
  vec4 dY = surfaceTileDev(surfaceCY / surfaceTile + surfaceSeed2, blend);
  vec4 dZ = surfaceTileDev(surfaceCZ / surfaceTile + surfaceSeed2, blend);
  vec4 d = surfaceW.x * dE + surfaceW.y * dY + surfaceW.z * dZ;
  surfaceAlbedo += d.b * SURFACE_TILE_WEIGHT;
  surfaceRoughDev += d.a;
  vec2 gE = dE.rg * vec2(surfaceTile.x / surfaceTile.y, 1.0);
  vec2 gY = dY.rg;
  vec2 gZ = dZ.rg;
  surfaceBump = surfaceStrength * (surfaceW.x * (gE.x * vSurfaceE1 + gE.y * vSurfaceE2)
    + surfaceW.y * (gY.x * vSurfaceE0 + gY.y * vSurfaceE2)
    + surfaceW.z * (gZ.x * vSurfaceE0 + gZ.y * vSurfaceE1));
  // How far the pattern is resolved on screen: 1 while a feature spans a few pixels, 0 once many share one.
  surfaceResolved = 1.0 - smoothstep(0.3, 2.0, surfaceFoot / surfaceFeature);
}
#endif
#ifdef SURFACE_RINGS
{
  vec2 across = surfaceP.yz;
  vec2 cell = floor(across / SURFACE_BOARD_M);
  float seg = floor((surfaceP.x + surfaceHash(cell, vSurfaceSeed) * SURFACE_BOARD_LENGTH_M) / SURFACE_BOARD_LENGTH_M);
  float hA = surfaceHash(cell + vec2(seg * 7.0, 3.1), vSurfaceSeed);
  float hB = surfaceHash(cell + vec2(seg * 7.0, 9.7), vSurfaceSeed);
  float hC = surfaceHash(cell + vec2(seg * 7.0, 5.3), vSurfaceSeed);
  // Most boards are sawn flat: the pith lies off the board's thickness (the second cross axis), a little to one side.
  float angle = (hA - 0.5) * 1.2;
  float side = hC < 0.5 ? -1.0 : 1.0;
  vec2 pith = (cell + 0.5) * SURFACE_BOARD_M + mix(0.06, 0.35, hB) * vec2(sin(angle), side * cos(angle));
  float radius = length(across - pith);
  // Rings are not true circles (the drift across the board) and wander slowly along the trunk; the trunk tapers about
  // 4 mm in radius per metre, which draws the arches a flat-sawn board shows.
  radius += surfaceFeature * 2.5 * (texture2D(surfaceMacro, across / 0.3 + surfaceSeed2).b * 2.0 - 1.0);
  radius += surfaceFeature * 2.0 * (texture2D(surfaceMacro, vec2(surfaceP.x / 3.0, hB) + surfaceSeed2).a * 2.0 - 1.0);
  radius += (hC < 0.5 ? -0.004 : 0.004) * (surfaceP.x - seg * SURFACE_BOARD_LENGTH_M);
  float rings = radius / surfaceFeature + hA * 37.0;
  // The latewood averaged over twice the pixel's footprint (a box that wide removes the moire a one-pixel box leaves
  // near one ring per pixel): rings closer than a pixel average to their mean.
  float footprint = clamp(2.0 * fwidth(rings), 1e-3, 16.0);
  float lw = (surfaceRingIntegral(rings + 0.5 * footprint) - surfaceRingIntegral(rings - 0.5 * footprint)) / footprint;
  float ringDev = (SURFACE_RING_MEAN - lw) / SURFACE_RING_NORM;
  // Each board its own tone and sheen, which still tells the boards apart from across the room.
  float tone = surfaceHash(cell + vec2(seg * 7.0, 1.3), vSurfaceSeed) * 2.0 - 1.0;
  surfaceAlbedo = 0.5 * surfaceAlbedo + 0.85 * ringDev + 0.35 * tone;
  surfaceRoughDev += -0.4 * ringDev + 0.3 * tone;
}
#endif
surfaceAlbedo = clamp(surfaceAlbedo, -1.0, 1.0);
surfaceRoughDev = clamp(surfaceRoughDev, -1.0, 1.0);
`;

const FRAGMENT_COLOUR = /* glsl */ `
diffuseColor.rgb *= 1.0 + surfaceColourSpread * surfaceAlbedo;
`;

// The sent roughness is the far-field one (alpha^2 = base^2 + slope variance): where the slopes are drawn as normals,
// their variance leaves it.
const FRAGMENT_ROUGHNESS = /* glsl */ `
roughnessFactor = clamp(roughnessFactor * (1.0 + surfaceRoughSpread * surfaceRoughDev), 0.03, 1.0);
{
  float alpha = roughnessFactor * roughnessFactor;
  // At most half of it: the rest is the fibres', grains' and scratches' own scatter, finer than any pattern drawn.
  alpha = sqrt(alpha * alpha - surfaceResolved * min(surfaceSlopeVar, 0.5 * alpha * alpha));
  roughnessFactor = sqrt(alpha);
}
`;

// Brushed metal: three builds the anisotropy's frame from the box's UVs; here it is the grain, the rougher direction
// (tbn[0]) across the lines.
const FRAGMENT_FRAME = /* glsl */ `
#ifdef USE_ANISOTROPY
{
  vec3 along = vSurfaceE0 - normal * dot(vSurfaceE0, normal);
  if (dot(along, along) > 1e-6) {
    along = normalize(along);
    tbn = mat3(normalize(cross(normal, along)), along, normal);
  }
}
#endif
`;

const FRAGMENT_NORMAL = /* glsl */ `
normal = normalize(normal - surfaceBump);
`;

/** Replaces `chunk` in `source`, throwing when three's shader no longer has it (so a three upgrade cannot drop the detail silently). */
function inject(source: string, chunk: string, before: string, after: string): string {
  const include = `#include <${chunk}>`;
  if (!source.includes(include)) throw new Error(`roomSurface: three's shader has no ${include}`);
  return source.replace(include, `${before}${include}${after}`);
}

/** The three.js numbers for a sent surface's roughness and anisotropy (`roughness`, `anisotropy` on MeshPhysicalMaterial). */
export function surfaceRoughness(surface: MaterialSurface): { roughness: number; anisotropy: number } {
  if (!surface.anisotropy || surface.anisotropy <= 1) return { roughness: surface.roughness, anisotropy: 0 };
  // The sent roughness is the geometric mean of the two alphas (alpha = roughness^2), their ratio `anisotropy`.
  // three: alphaB = roughness^2 along the lines, alphaT = mix(alphaB, 1, anisotropy^2) across them.
  const alpha = surface.roughness ** 2;
  const k = Math.sqrt(surface.anisotropy);
  const along = alpha / k;
  const across = Math.min(1, alpha * k);
  return { roughness: Math.sqrt(along), anisotropy: Math.sqrt((across - along) / (1 - along)) };
}

/**
 * Draws `surface`'s microstructure on `material` (a shared material of the scene's `Builder`): its roughness and,
 * when it is a MeshPhysicalMaterial and the surface is anisotropic, its anisotropy; the pattern through one shader
 * patch. A mesh drawn with it must be marked by `markSurfaceGrain`.
 */
export function applySurface(material: THREE.MeshStandardMaterial, surface: MaterialSurface): void {
  const { roughness, anisotropy } = surfaceRoughness(surface);
  material.roughness = roughness;
  if (anisotropy > 0 && material instanceof THREE.MeshPhysicalMaterial) {
    material.anisotropy = anisotropy;
    material.anisotropyRotation = 0;
  }
  const map = surface.feature_m > 0 ? patternMap(surface.kind) : undefined;
  const rings = surface.kind === "wood_grain" && surface.feature_m > 0;
  const strength = map ? Math.min(MAX_STRENGTH, (map.gScale * surface.relief_m) / surface.feature_m) : 0;
  const slopeVar = map ? 2 * (strength * map.gRms) ** 2 : 0;
  const uniforms: Record<string, THREE.IUniform> = {
    surfaceMacro: { value: macroTexture() },
    surfaceFeature: { value: Math.max(surface.feature_m, 1e-6) },
    surfaceColourSpread: { value: surface.colour_spread },
    surfaceRoughSpread: { value: surface.roughness_spread },
    surfaceSlopeVar: { value: slopeVar },
    ...(map ? {
      surfaceDetail: { value: map.texture },
      surfaceTile: { value: new THREE.Vector2(map.along * surface.feature_m, map.across * surface.feature_m) },
      surfaceStrength: { value: strength },
    } : {}),
  };
  material.userData.surface = surface;
  material.userData.surfaceUniforms = uniforms;
  material.defines = {
    ...material.defines,
    SURFACE_DETAIL: "",
    SURFACE_MACRO_M: glslFloat(MACRO_M),
    SURFACE_MACRO_WEIGHT: glslFloat(MACRO_WEIGHT),
    SURFACE_TILE_WEIGHT: glslFloat(TILE_WEIGHT),
    ...(map ? { SURFACE_TILE: "" } : {}),
    ...(map && !ORIENTED.has(surface.kind) ? { SURFACE_ISOTROPIC: "" } : {}),
    ...(rings ? {
      SURFACE_RINGS: "",
      SURFACE_BOARD_M: glslFloat(BOARD_M),
      SURFACE_BOARD_LENGTH_M: glslFloat(BOARD_LENGTH_M),
      SURFACE_RING_MEAN: glslFloat(RING_MEAN),
      SURFACE_RING_RISE: glslFloat(RING_RISE),
      SURFACE_RING_FULL: glslFloat(RING_FULL),
      SURFACE_RING_FALL: glslFloat(RING_FALL),
      SURFACE_RING_NORM: glslFloat(RING_NORM),
    } : {}),
  };
  material.customProgramCacheKey = () => `surface:${map ? 1 : 0}:${rings ? 1 : 0}:${map && !ORIENTED.has(surface.kind) ? 1 : 0}`;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = inject(inject(shader.vertexShader, "common", "", VERTEX_HEAD), "begin_vertex", "", VERTEX_BODY);
    let f = shader.fragmentShader;
    f = inject(f, "common", "", FRAGMENT_HEAD);
    f = inject(f, "map_fragment", FRAGMENT_DETAIL, FRAGMENT_COLOUR);
    f = inject(f, "roughnessmap_fragment", "", FRAGMENT_ROUGHNESS);
    f = inject(f, "normal_fragment_begin", "", FRAGMENT_FRAME);
    f = inject(f, "normal_fragment_maps", "", FRAGMENT_NORMAL);
    shader.fragmentShader = f;
  };
  material.needsUpdate = true;
}

/** The surface of a thing's largest material component, as `materialSurface` reads it. */
export function thingSurface(thing: LayoutThing): MaterialSurface | undefined {
  const component = mainComponent(thing);
  return component ? materialSurface(component) : undefined;
}

/**
 * Marks every mesh under `root` drawn with a surface material (`applySurface`) with its grain: a `surfaceGrain`
 * attribute holding, in its geometry's frame, 1 at the part's longest axis (the docs' rule: grain and brush lines run
 * along a part's longest axis, measured in metres through its own matrix) and 2 at its thinnest (a board's pith lies
 * off its thickness) and a seed from its place in its group and its
 * size, so two parts do not show the same boards. Every such mesh owns its geometry (`Builder.box`, `partGeometry`).
 */
export function markSurfaceGrain(root: THREE.Object3D): void {
  const size = new THREE.Vector3();
  const column = new THREE.Vector3();
  root.traverse((object) => {
    if (!(object instanceof THREE.Mesh) || Array.isArray(object.material) || !object.material.userData.surface) return;
    const geometry = object.geometry as THREE.BufferGeometry;
    new THREE.Box3().setFromBufferAttribute(geometry.getAttribute("position") as THREE.BufferAttribute).getSize(size);
    if (object.matrixAutoUpdate) object.updateMatrix();
    const extent = [0, 1, 2].map((i) => size.getComponent(i) * column.setFromMatrixColumn(object.matrix, i).length());
    const axis = extent.indexOf(Math.max(...extent));
    const others = [0, 1, 2].filter((i) => i !== axis);
    const thin = extent[others[0]] <= extent[others[1]] ? others[0] : others[1];
    const at = new THREE.Vector3().setFromMatrixPosition(object.matrix);
    const seed = hash(Math.round(at.x * 1000) ^ Math.round(extent[0] * 1e4), Math.round(at.y * 1000) ^ Math.round(extent[1] * 1e4), Math.round(at.z * 1000) ^ Math.round(extent[2] * 1e4));
    const count = geometry.getAttribute("position").count;
    const grain = new Float32Array(count * 4);
    for (let k = 0; k < count; k++) {
      grain[k * 4 + axis] = 1;
      grain[k * 4 + thin] = 2;
      grain[k * 4 + 3] = seed;
    }
    geometry.setAttribute("surfaceGrain", new THREE.BufferAttribute(grain, 4));
  });
}
