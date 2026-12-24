/**
 * The sky over a room that daylight reaches (`Room.Layout` `light.sky`): its brightness pattern from Hosek and Wilkie
 * 2012, "An Analytic Model for Full Spectral Sky-Dome Radiance" (hub `papers/Hosek_2012_AnalyticModelFullSpectral/
 * notes.md`; its reference code 1.4a's RGB coefficients, `hosekWilkieRGB.ts`, under that code's BSD licence), its
 * strength and overall colour from the MOO: the dome is scaled so the illuminance it gives a level surface is the
 * sent `diffuse_lux` in the colour of the sent `cct`. The model excludes the sun's disc (paper p.5); the sun and Moon
 * are drawn as discs of their sent illuminance. The model is fitted for the sun at or above the horizon only, so a sun
 * below it is evaluated at elevation 0 (as the reference code requires to avoid NaN), and the sent `diffuse_lux` sets
 * how dark that sky is.
 *
 * What stands in the sky is the MOO's too (`clouds`, `bodies`, `stars`): how much of it is cloud and of what kind, each
 * planet and moon with its size, brightness and lit side, and each star. The client only gives them a drawn shape: the
 * clouds' outlines are noise that covers the sent share of the sky.
 */
import * as THREE from "three";
import type { LayoutSky, LayoutSkyThing, LayoutVector } from "../gmcp/Room";
import { HOSEK_RGB, HOSEK_RGB_RADIANCE } from "./hosekWilkieRGB";
import { kelvinColour } from "./lightColour";

/** Linke turbidity the client draws with: 3, "clear temperate" (paper p.2). The MOO sends none. */
export const SKY_TURBIDITY = 3;
/** Ground albedo: 0.1, the value of the paper's own comparison images (Fig. 4). The MOO sends no ground. */
export const DEFAULT_GROUND_ALBEDO = 0.1;
/**
 * The solid angle of the sun's disc, steradians (Frostbite p.36: 0.000066 to 0.000071). The Moon is drawn the same
 * size: Frostbite's full-Moon disc luminance (~2500 cd/m^2, p.60) and Jensen et al.'s full-Moon illuminance (0.2 lux)
 * give 0.2 / 2500 = 8e-5 sr, the same size within their precision.
 */
export const DISC_SOLID_ANGLE = 6.8e-5;

/** One channel's nine parameters (stored A B C D E F G I H, as the reference code does) and master radiance. */
export interface SkyChannel {
  config: number[];
  radiance: number;
}

const bezier = (m: readonly number[], at: number, stride: number, x: number): number =>
  (1 - x) ** 5 * m[at] + 5 * (1 - x) ** 4 * x * m[at + stride] + 10 * (1 - x) ** 3 * x ** 2 * m[at + 2 * stride] +
  10 * (1 - x) ** 2 * x ** 3 * m[at + 3 * stride] + 5 * (1 - x) * x ** 4 * m[at + 4 * stride] + x ** 5 * m[at + 5 * stride];

/**
 * One channel cooked for a turbidity (1 to 10), ground albedo (0 to 1) and solar elevation (radians, clamped to 0 to
 * pi/2): `ArHosekSkyModel_CookConfiguration` and `_CookRadianceConfiguration` of the reference code.
 */
export function cookChannel(channel: number, turbidity: number, albedo: number, elevation: number): SkyChannel {
  const t = Math.min(10, Math.max(1, turbidity));
  const a = Math.min(1, Math.max(0, albedo));
  const x = (Math.min(Math.PI / 2, Math.max(0, elevation)) / (Math.PI / 2)) ** (1 / 3);
  const intT = Math.floor(t);
  const rem = t - intT;
  const data = HOSEK_RGB[channel];
  const rad = HOSEK_RGB_RADIANCE[channel];
  const config = new Array<number>(9).fill(0);
  let radiance = 0;
  const corners: Array<[number, number, number]> = [[0, intT, (1 - a) * (1 - rem)], [1, intT, a * (1 - rem)]];
  // The reference code stops before the upper turbidity at 10.
  if (intT < 10) corners.push([0, intT + 1, (1 - a) * rem], [1, intT + 1, a * rem]);
  for (const [alb, turb, weight] of corners) {
    const base = 9 * 6 * 10 * alb + 9 * 6 * (turb - 1);
    for (let i = 0; i < 9; i++) config[i] += weight * bezier(data, base + i, 9, x);
    radiance += weight * bezier(rad, 6 * 10 * alb + 6 * (turb - 1), 1, x);
  }
  return { config, radiance };
}

/** Eq. 8 times the master radiance, for view zenith angle theta and view-sun angle gamma (`GetRadianceInternal`). */
export function channelRadiance({ config: c, radiance }: SkyChannel, theta: number, gamma: number): number {
  const cosG = Math.cos(gamma);
  const expM = Math.exp(c[4] * gamma);
  const rayM = cosG * cosG;
  const mieM = (1 + cosG * cosG) / (1 + c[8] * c[8] - 2 * c[8] * cosG) ** 1.5;
  const zenith = Math.sqrt(Math.max(0, Math.cos(theta)));
  return (1 + c[0] * Math.exp(c[1] / (Math.cos(theta) + 0.01))) * (c[2] + c[3] * expM + c[5] * rayM + c[6] * mieM + c[7] * zenith) * radiance;
}

/** The sky's shape cooked for a sun direction (room frame, z up) and ground albedo per channel. */
export function cookSky(sunDir: LayoutVector, albedo: readonly [number, number, number]): SkyChannel[] {
  const elevation = Math.asin(Math.max(-1, Math.min(1, sunDir[2])));
  return [0, 1, 2].map((c) => cookChannel(c, SKY_TURBIDITY, albedo[c], elevation));
}

/** The level-surface illuminance of a cooked sky per channel, by numerical integration over the upper hemisphere. */
export function skyIrradiance(channels: SkyChannel[], sunDir: LayoutVector, steps = 48): [number, number, number] {
  const sun = new THREE.Vector3(sunDir[0], sunDir[1], Math.max(0, sunDir[2])).normalize();
  const e: [number, number, number] = [0, 0, 0];
  const dTheta = Math.PI / 2 / steps;
  const dPhi = (2 * Math.PI) / (steps * 2);
  const v = new THREE.Vector3();
  for (let i = 0; i < steps; i++) {
    const theta = (i + 0.5) * dTheta;
    const weight = Math.cos(theta) * Math.sin(theta) * dTheta * dPhi;
    for (let j = 0; j < steps * 2; j++) {
      const phi = (j + 0.5) * dPhi;
      v.set(Math.sin(theta) * Math.cos(phi), Math.sin(theta) * Math.sin(phi), Math.cos(theta));
      const gamma = Math.acos(Math.max(-1, Math.min(1, v.dot(sun))));
      for (let c = 0; c < 3; c++) e[c] += channelRadiance(channels[c], theta, gamma) * weight;
    }
  }
  return e;
}

/** The illuminance of something of visual magnitude `m`, lux: magnitude 0 gives 2.54e-6 (Allen's Astrophysical Quantities). */
export const magnitudeLux = (m: number): number => 2.54e-6 * 10 ** (-0.4 * m);

/** Things narrower than this are drawn as points, degrees: about two pixels of the picture. */
export const DISC_MIN_DEG = 0.1;
/** Discs the dome draws, widest first. */
export const MAX_DISCS = 6;
/** The solid angle a drawn point covers: a square 2.5 thousandths of a radian (two or three pixels) on a side, steradians. */
const POINT_SOLID_ANGLE = 6.25e-6;

export interface SkyDisc {
  dir: THREE.Vector3;
  /** The cosine of its angular radius, and that radius in radians. */
  cos: number;
  radius: number;
  /** Toward the star that lights it; zero for a disc bright all over. */
  lit: THREE.Vector3;
  /** Luminance where its star stands overhead (or all over), cd/m^2. */
  radiance: [number, number, number];
}

/**
 * A planet's or moon's disc: a Lambert sphere lit from `lit_dir`, as bright as makes its whole light the sent magnitude.
 * Such a sphere at phase angle a gives 2/3 of its full-face radiance times ((sin a + (pi - a) cos a) / pi), averaged
 * over the disc.
 */
export function skyDisc(thing: LayoutSkyThing): SkyDisc {
  const radius = (thing.diameter_deg * Math.PI) / 360;
  const dir = new THREE.Vector3(...thing.dir).normalize();
  const lit = thing.lit_dir ? new THREE.Vector3(...thing.lit_dir).normalize() : new THREE.Vector3();
  let mean = 1;
  if (thing.lit_dir) {
    const a = Math.acos(Math.max(-1, Math.min(1, -dir.dot(lit))));
    mean = Math.max(1e-3, (2 / 3) * ((Math.sin(a) + (Math.PI - a) * Math.cos(a)) / Math.PI));
  }
  const luminance = magnitudeLux(thing.magnitude) / (2 * Math.PI * (1 - Math.cos(radius)) * mean);
  const colour = thing.cct ? kelvinColour(thing.cct) : [1, 1, 1];
  return { dir, cos: Math.cos(radius), radius, lit, radiance: [colour[0] * luminance, colour[1] * luminance, colour[2] * luminance] };
}

/** How the clouds of a sky are drawn: the share of the sky covered, their light, and the light of the gaps between. */
export interface CloudLook {
  cover: number;
  /** The noise level above which there is cloud. */
  threshold: number;
  /** How far the edge fades, and how much the cloud's own thickness shades it. */
  soft: number;
  shade: number;
  /** Radiance of the cloud, and the factor on the sky between, per channel. */
  radiance: [number, number, number];
  gap: [number, number, number];
}

/**
 * The clouds of a sky whose level-surface light is `target`. Cloud is brighter than the sky between, twice the whole
 * sky's mean at most, and white under a blue sky (a warm sky's clouds keep its colour); the gaps give up as much as the
 * cloud takes, so the sky still gives the sent light.
 */
export function cloudLook(clouds: { cover: number; kind?: string }, target: readonly number[]): CloudLook {
  const { cover, kind } = clouds;
  const mean = 0.2126 * target[0] + 0.7152 * target[1] + 0.0722 * target[2];
  const whole = cover > 0.99;
  const blue = target[2] > target[0];
  const share = (1 - 0.35 * (1 - cover)) / Math.max(cover, 0.01);
  const cloud = target.map((t) => (whole ? t : blue ? Math.min(2 * mean, t * share) : t * Math.min(2, share)));
  const gap = target.map((t, i) => (whole || t <= 0 ? 0 : (t - cover * cloud[i]) / (1 - cover) / t));
  const c = Math.min(0.999, Math.max(0.001, cover));
  return {
    cover,
    // The noise is near enough bell-shaped (mean 0.5, spread 0.126, both measured from it): the level that `cover` of it passes.
    threshold: whole ? -1 : 0.5 - (0.126 * Math.log(c / (1 - c))) / 1.702,
    soft: kind === "St" ? 0.2 : 0.05,
    // Stratus is a flat grey sheet; rain cloud is ragged and dark; heaped cloud has shadowed bellies.
    shade: kind === "St" ? 0.1 : kind === "Ns" ? 0.35 : 0.5,
    radiance: cloud.map((v) => v / Math.PI) as [number, number, number],
    gap: gap as [number, number, number],
  };
}

/** Everything the dome shader needs, in cd/m^2 and unit vectors. */
export interface SkyLook {
  /** Cooked channels and the per-channel factor that makes the dome give the sent diffuse_lux in the sent colour. */
  channels: SkyChannel[];
  scale: [number, number, number];
  /** The sun direction the pattern is evaluated for (its elevation clamped at 0); undefined when no sun is sent. */
  patternSun?: THREE.Vector3;
  /** A uniform sky's radiance, used when no sun is sent. */
  uniform: [number, number, number];
  sun?: { dir: THREE.Vector3; radiance: [number, number, number] };
  moon?: { dir: THREE.Vector3; radiance: [number, number, number] };
  /** The ground below the horizon: albedo times the light on a level surface, over pi. */
  ground: [number, number, number];
  clouds?: CloudLook;
  discs: SkyDisc[];
  /** Stars and distant planets: where each stands and the light it gives, lux per channel. */
  points: Array<{ dir: LayoutVector; lux: [number, number, number] }>;
}

const scaled = (c: [number, number, number], k: number): [number, number, number] => [c[0] * k, c[1] * k, c[2] * k];
const disc = (body: { dir: LayoutVector; lux: number; cct: number } | undefined) => body && body.lux > 0 && body.dir[2] > -0.02
  ? { dir: new THREE.Vector3(...body.dir).normalize(), radiance: scaled(kelvinColour(body.cct), body.lux / DISC_SOLID_ANGLE) }
  : undefined;

/** The sky to draw for a sent `light.sky`, with the ground's albedo per channel. */
export function skyLook(sky: LayoutSky, albedo: [number, number, number] = [DEFAULT_GROUND_ALBEDO, DEFAULT_GROUND_ALBEDO, DEFAULT_GROUND_ALBEDO]): SkyLook {
  const colour = kelvinColour(sky.cct);
  const target = scaled(colour, sky.diffuse_lux);
  let channels: SkyChannel[] = [];
  let scale: [number, number, number] = [0, 0, 0];
  let patternSun: THREE.Vector3 | undefined;
  if (sky.sun) {
    channels = cookSky(sky.sun.dir, albedo);
    const e = skyIrradiance(channels, sky.sun.dir);
    scale = [0, 1, 2].map((c) => (e[c] > 0 ? target[c] / e[c] : 0)) as [number, number, number];
    patternSun = new THREE.Vector3(sky.sun.dir[0], sky.sun.dir[1], Math.max(0, sky.sun.dir[2])).normalize();
  }
  // A uniform sky of radiance L gives a level surface pi L.
  const uniform = scaled(target, 1 / Math.PI);
  const sunLevel = sky.sun ? sky.sun.lux * Math.max(0, sky.sun.dir[2]) : 0;
  const moonLevel = sky.moon ? sky.moon.lux * Math.max(0, sky.moon.dir[2]) : 0;
  const onLevel = [0, 1, 2].map((c) => target[c] + (sky.sun ? kelvinColour(sky.sun.cct)[c] * sunLevel : 0) +
    (sky.moon ? kelvinColour(sky.moon.cct)[c] * moonLevel : 0));
  const ground = [0, 1, 2].map((c) => (albedo[c] * onLevel[c]) / Math.PI) as [number, number, number];
  const wide = (sky.bodies ?? []).filter((b) => b.diameter_deg >= DISC_MIN_DEG)
    .sort((a, b) => b.diameter_deg - a.diameter_deg).slice(0, MAX_DISCS);
  const points = [
    ...(sky.bodies ?? []).filter((b) => b.diameter_deg < DISC_MIN_DEG)
      .map((b) => ({ dir: b.dir, lux: scaled(b.cct ? kelvinColour(b.cct) : [1, 1, 1], magnitudeLux(b.magnitude)) })),
    ...(sky.stars ?? []).map(([e, n, u, magnitude, cct]) => ({ dir: [e, n, u] as LayoutVector, lux: scaled(kelvinColour(cct), magnitudeLux(magnitude)) })),
  ];
  return {
    channels, scale, patternSun, uniform, sun: disc(sky.sun), ground, points, discs: wide.map(skyDisc),
    // Where the bodies are sent the Moon is one of them, with its size and phase.
    moon: sky.bodies ? undefined : disc(sky.moon),
    ...(sky.clouds && sky.clouds.cover > 0 ? { clouds: cloudLook(sky.clouds, target) } : {}),
  };
}

/** The clouds overhead: `cloudNoise` 0 to 1 toward `dir`, as a flat layer seen from below. */
const cloudShader = /* glsl */ `
uniform bool hasClouds;
uniform float cloudThreshold;
uniform float cloudSoft;
float cloudHash(vec2 p) {
  p = fract(p * vec2(0.1031, 0.1030));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x);
}
float cloudValue(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(cloudHash(i), cloudHash(i + vec2(1.0, 0.0)), f.x), mix(cloudHash(i + vec2(0.0, 1.0)), cloudHash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float cloudNoise(vec3 dir) {
  vec2 p = dir.xy / (max(dir.z, 0.0) + 0.12) * 1.3 + 17.0;
  float sum = 0.0;
  float weight = 0.5;
  for (int i = 0; i < 6; i++) {
    sum += weight * cloudValue(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    weight *= 0.5;
  }
  return sum / 0.984375;
}
float cloudAt(float noise) {
  return hasClouds ? smoothstep(cloudThreshold - cloudSoft, cloudThreshold + cloudSoft, noise) : 0.0;
}`;

const vertexShader = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const fragmentShader = /* glsl */ `
#include <common>
uniform float config[27];
uniform vec3 scale;
uniform vec3 patternSun;
uniform bool hasPattern;
uniform vec3 uniformSky;
uniform vec3 ground;
uniform vec3 sunDir;
uniform vec3 sunRadiance;
uniform vec3 moonDir;
uniform vec3 moonRadiance;
uniform float discCos;
uniform float exposure;
uniform mat3 adaptation;
uniform vec3 cloudRadiance;
uniform vec3 cloudGap;
uniform float cloudShade;
uniform int discCount;
uniform vec3 discDir[${MAX_DISCS}];
uniform vec3 discLit[${MAX_DISCS}];
uniform vec3 discRadiance[${MAX_DISCS}];
uniform vec2 discSize[${MAX_DISCS}];
varying vec3 vWorld;
${cloudShader}

float channel(int c, float theta, float gamma) {
  int o = c * 9;
  float cosG = cos(gamma);
  float expM = exp(config[o + 4] * gamma);
  float rayM = cosG * cosG;
  float g = config[o + 8];
  float mieM = (1.0 + cosG * cosG) / pow(1.0 + g * g - 2.0 * g * cosG, 1.5);
  float zenith = sqrt(max(0.0, cos(theta)));
  return (1.0 + config[o] * exp(config[o + 1] / (cos(theta) + 0.01))) *
    (config[o + 2] + config[o + 3] * expM + config[o + 5] * rayM + config[o + 6] * mieM + config[o + 7] * zenith);
}

void main() {
  vec3 dir = normalize(vWorld - cameraPosition);
  vec3 radiance;
  if (dir.z < 0.0) {
    radiance = ground;
  } else if (hasPattern) {
    float theta = acos(clamp(dir.z, 0.0, 1.0));
    float gamma = acos(clamp(dot(dir, patternSun), -1.0, 1.0));
    radiance = vec3(channel(0, theta, gamma), channel(1, theta, gamma), channel(2, theta, gamma)) * scale;
  } else {
    radiance = uniformSky;
  }
  if (dir.z >= 0.0) {
    vec3 beyond = vec3(0.0);
    if (hasPattern && dot(dir, sunDir) > discCos) beyond += sunRadiance;
    if (dot(dir, moonDir) > discCos) beyond += moonRadiance;
    for (int i = 0; i < discCount; i++) {
      if (dot(dir, discDir[i]) <= discSize[i].x) continue;
      // The point of the ball seen here: across the line of sight by its share of the radius, and toward the viewer.
      vec3 across = (dir - discDir[i] * dot(dir, discDir[i])) / sin(discSize[i].y);
      vec3 normal = across - discDir[i] * sqrt(max(0.0, 1.0 - dot(across, across)));
      beyond += discRadiance[i] * (dot(discLit[i], discLit[i]) > 0.0 ? max(0.0, dot(normal, discLit[i])) : 1.0);
    }
    if (hasClouds) {
      float noise = cloudNoise(dir);
      float cloud = cloudAt(noise);
      // Thicker cloud lets less through: darker in its middle, bright at its edge, the same on the whole.
      float thick = clamp((noise - max(cloudThreshold, 0.25)) / 0.35, 0.0, 1.0);
      radiance = mix(radiance * cloudGap + beyond, cloudRadiance * (1.0 + cloudShade * (0.4 - thick)), cloud);
    } else {
      radiance += beyond;
    }
  }
  // As the eye adapted to the room's light sees it. A sun disc in a dimly metered room is past what the picture's half
  // floats hold, which would draw it black, so it stops short of that.
  gl_FragColor = vec4(min(max(adaptation * radiance, vec3(0.0)) * exposure, vec3(60000.0)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const cloudUniforms = (clouds: CloudLook | undefined) => ({
  hasClouds: { value: clouds !== undefined },
  cloudThreshold: { value: clouds?.threshold ?? 0 },
  cloudSoft: { value: clouds?.soft ?? 1 },
});

/** The stars and the planets too small to show a disc: points of the light they give, behind the clouds. */
function skyPoints({ points, clouds }: SkyLook, radius: number, exposure: number, adaptation: THREE.Matrix3): THREE.Points {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(points.flatMap((p) => p.dir), 3));
  geometry.setAttribute("light", new THREE.Float32BufferAttribute(points.flatMap((p) => p.lux.map((c) => (c / POINT_SOLID_ANGLE) * exposure)), 3));
  const material = new THREE.ShaderMaterial({
    vertexShader: /* glsl */ `
attribute vec3 light;
uniform float radius;
uniform mat3 adaptation;
varying vec3 vLight;
${cloudShader}
void main() {
  vLight = max(adaptation * light, vec3(0.0)) * (hasClouds ? 1.0 - cloudAt(cloudNoise(position)) : 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position * radius, 1.0);
  gl_PointSize = 3.0;
}`,
    fragmentShader: /* glsl */ `
varying vec3 vLight;
void main() {
  // Round, and soft at the rim.
  float edge = 1.0 - smoothstep(0.25, 0.5, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(min(vLight, vec3(60000.0)) * edge, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    uniforms: { radius: { value: radius * 0.99 }, adaptation: { value: adaptation }, ...cloudUniforms(clouds) },
  });
  const object = new THREE.Points(geometry, material);
  object.name = "stars";
  object.frustumCulled = false;
  object.userData.part = "sky";
  return object;
}

/**
 * The sky dome, a sphere of `radius` round the room drawn behind everything, in cd/m^2 times the room's `exposure`
 * (pre-exposure, `buildRoomScene`) and seen through the room's `adaptation` (`chromaticAdaptation.ts`), tone mapped with
 * the rest.
 */
export function skyDome(look: SkyLook, radius: number, exposure = 1, adaptation = new THREE.Matrix3()): THREE.Mesh {
  const config = look.channels.length ? look.channels.flatMap((c) => c.config) : new Array<number>(27).fill(0);
  const scale = look.channels.length ? look.channels.map((c, i) => c.radiance * look.scale[i]) : [0, 0, 0];
  const v = (c: readonly number[] | undefined) => new THREE.Vector3(...(c ?? [0, 0, 0]));
  const padded = (of: (d: SkyDisc) => THREE.Vector3) => Array.from({ length: MAX_DISCS }, (_, i) => (look.discs[i] ? of(look.discs[i]) : new THREE.Vector3()));
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      config: { value: config },
      scale: { value: v(scale) },
      patternSun: { value: look.patternSun ?? new THREE.Vector3(0, 0, 1) },
      hasPattern: { value: look.patternSun !== undefined },
      uniformSky: { value: v(look.uniform) },
      ground: { value: v(look.ground) },
      sunDir: { value: look.sun?.dir ?? new THREE.Vector3(0, 0, -1) },
      sunRadiance: { value: v(look.sun?.radiance) },
      moonDir: { value: look.moon?.dir ?? new THREE.Vector3(0, 0, -1) },
      moonRadiance: { value: v(look.moon?.radiance) },
      discCos: { value: 1 - DISC_SOLID_ANGLE / (2 * Math.PI) },
      exposure: { value: exposure },
      adaptation: { value: adaptation },
      ...cloudUniforms(look.clouds),
      cloudRadiance: { value: v(look.clouds?.radiance) },
      cloudGap: { value: v(look.clouds?.gap) },
      cloudShade: { value: look.clouds?.shade ?? 0 },
      discCount: { value: look.discs.length },
      discDir: { value: padded((d) => d.dir) },
      discLit: { value: padded((d) => d.lit) },
      discRadiance: { value: padded((d) => v(d.radiance)) },
      discSize: { value: Array.from({ length: MAX_DISCS }, (_, i) => new THREE.Vector2(look.discs[i]?.cos ?? 2, look.discs[i]?.radius ?? 1)) },
    },
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 64, 32), material);
  mesh.name = "sky";
  mesh.renderOrder = -1;
  mesh.frustumCulled = false;
  mesh.userData.part = "sky";
  if (look.points.length) mesh.add(skyPoints(look, radius, exposure, adaptation));
  return mesh;
}
