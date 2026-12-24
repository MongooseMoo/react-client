/**
 * The rain and snow the MOO says is falling in the room (`Room.Layout` `weather`, docs/room-layout.md, "Weather"), drawn
 * falling through the room's own space on the wind it sends. Only what is sent is drawn: no `weather`, nothing falls.
 *
 * How many drops: Marshall and Palmer 1948, N(D) = 8000 exp(-L D) per cubic metre and millimetre with
 * L = 4.1 R^-0.21 per mm at R mm an hour; those over a millimetre across are the ones an eye picks out one by one. Snow
 * is counted the same way with Gunn and Marshall 1958, N0 = 3800 R^-0.87, L = 2.55 R^-0.48. A room's count stops at
 * MAX_FALLING.
 */
import * as THREE from "three";
import { type LayoutVector, type LayoutWeather, type RoomLayout, roomLight, roomWeather } from "../gmcp/Room";

export const MAX_FALLING = 6000;
/** Fall speeds, metres a second: a drop 1.5 mm across (Gunn and Kinzer 1949, 5.4), and a snowflake. */
export const RAIN_SPEED = 5.4;
export const SNOW_SPEED = 1;
/** How long an eye blurs a falling drop into a streak, seconds. */
const BLUR_S = 1 / 40;

/** Drops or flakes over a millimetre across in a cubic metre at `rate` mm of water an hour. */
export function fallingPerCubicMetre(kind: "rain" | "snow", rate: number): number {
  if (!(rate > 0)) return 0;
  const [n0, slope] = kind === "rain" ? [8000, 4.1 * rate ** -0.21] : [3800 * rate ** -0.87, 2.55 * rate ** -0.48];
  return (n0 / slope) * Math.exp(-slope);
}

const vertexShader = /* glsl */ `
attribute vec3 seed;
attribute float end;
uniform vec3 size;
uniform vec3 velocity;
uniform float time;
uniform float blur;
uniform float sway;
uniform float pointSize;
void main() {
  vec3 fallen = seed * size + velocity * time;
  fallen.xy += sway * vec2(sin(time * 1.7 + seed.x * 40.0), cos(time * 1.3 + seed.y * 40.0));
  // What leaves the room on one side comes in at the other, so the air stays evenly full.
  vec3 at = mod(fallen, size) - vec3(size.xy * 0.5, 0.0) - velocity * blur * end;
  vec4 view = modelViewMatrix * vec4(at, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(pointSize * projectionMatrix[1][1] / max(0.1, -view.z), 1.0, 12.0);
}`;

const fragmentShader = /* glsl */ `
uniform vec3 colour;
uniform float opacity;
uniform bool round;
void main() {
  if (round && length(gl_PointCoord - 0.5) > 0.5) discard;
  gl_FragColor = vec4(colour, opacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Seeded, so the same room draws the same picture twice. */
function scatter(count: number, each: number): Float32Array {
  const out = new Float32Array(count * each * 3);
  let s = 1;
  const next = () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < count; i++) {
    const at = [next(), next(), next()];
    for (let k = 0; k < each; k++) out.set(at, (i * each + k) * 3);
  }
  return out;
}

function falling(kind: "rain" | "snow", rate: number, wind: [number, number], size: LayoutVector, luminance: number): THREE.Object3D {
  const count = Math.min(MAX_FALLING, Math.ceil(fallingPerCubicMetre(kind, rate) * size[0] * size[1] * size[2]));
  const rain = kind === "rain";
  const each = rain ? 2 : 1;
  const geometry = new THREE.BufferGeometry();
  const seeds = scatter(count, each);
  geometry.setAttribute("seed", new THREE.BufferAttribute(seeds, 3));
  geometry.setAttribute("position", new THREE.BufferAttribute(seeds, 3));
  geometry.setAttribute("end", new THREE.BufferAttribute(Float32Array.from({ length: count * each }, (_, i) => i % each), 1));
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    uniforms: {
      size: { value: new THREE.Vector3(...size) },
      velocity: { value: new THREE.Vector3(wind[0], wind[1], rain ? -RAIN_SPEED : -SNOW_SPEED) },
      time: { value: 0 },
      blur: { value: rain ? BLUR_S : 0 },
      sway: { value: rain ? 0 : 0.08 },
      // A 6 mm flake, in the pixels of a picture about 900 high.
      pointSize: { value: rain ? 1 : 0.006 * 450 },
      colour: { value: new THREE.Color().setScalar(luminance) },
      // A streak is mostly the background seen through a drop; a flake is solid.
      opacity: { value: rain ? 0.25 : 0.85 },
      round: { value: !rain },
    },
  });
  const object = rain ? new THREE.LineSegments(geometry, material) : new THREE.Points(geometry, material);
  object.frustumCulled = false;
  object.name = kind;
  object.userData.part = "weather";
  return object;
}

/** What falls in a room: add `root` to the scene, `step` it to a time in seconds, `dispose` it with the room. */
export interface RoomWeather {
  root: THREE.Group;
  step: (seconds: number) => void;
  dispose: () => void;
}

/** The room's falling rain and snow as sent, or undefined when none falls. `exposure` as `buildRoomScene`'s. */
export function fallingWeather(layout: RoomLayout, exposure = 1): RoomWeather | undefined {
  const weather: LayoutWeather = roomWeather(layout);
  const kinds = [["rain", weather.rain_mm_h ?? 0], ["snow", weather.snow_mm_h ?? 0]] as const;
  if (!kinds.some(([, rate]) => rate > 0)) return undefined;
  const root = new THREE.Group();
  root.name = "weather";
  // White in the room's own light: a surface of albedo 0.9 under `lux` has luminance 0.9 lux / pi.
  const luminance = ((roomLight(layout)?.lux ?? 0) * 0.9 * exposure) / Math.PI;
  for (const [kind, rate] of kinds) if (rate > 0) root.add(falling(kind, rate, weather.wind ?? [0, 0], layout.size, luminance));
  const parts = root.children as Array<THREE.LineSegments<THREE.BufferGeometry, THREE.ShaderMaterial>>;
  return {
    root,
    step: (seconds) => { for (const part of parts) part.material.uniforms.time.value = seconds; },
    dispose: () => { for (const part of parts) { part.geometry.dispose(); part.material.dispose(); } },
  };
}
