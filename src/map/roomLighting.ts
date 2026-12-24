/**
 * The lights of a room in the 3D view, all from Room.Layout in physical units (`lightUnits.ts`): each thing's sent
 * light, the sun and Moon and the sky when daylight reaches the room, and the light bouncing off the room's own
 * surfaces (`captureRoomLight`). Nothing is invented: a room with no `light` on the wire gets only a neutral fill of
 * FILL_LUX from above so it stays readable (what the floor bounces back up is in the bounce light, `roomBounce.ts`).
 */
import * as THREE from "three";
import type { LayoutRoomLight, LayoutSkyBody, LayoutVector, RoomLayout } from "../gmcp/Room";
import { roomLight } from "../gmcp/Room";
import type { PlacedThing } from "./roomLayout";
import { adaptedColour, roomAdaptation } from "./chromaticAdaptation";
import { kelvinColour } from "./lightColour";
import { FILL_LUX, illuminanceAtCentre, type PlacedLight, placedLights, pointCandela, spotCandela } from "./lightUnits";
import { skyDome, skyLook } from "./sky";

/** How many lights draw shadows: the strongest at the room's centre. Each point light's shadow is six renders. */
export const MAX_SHADOW_LIGHTS = 4;
/** Shadow map texels on a side: a directional light's, and a point or spot light's (per cube face). */
export const DIRECTIONAL_SHADOW_SIZE = 2048;
export const LOCAL_SHADOW_SIZE = 512;
const SHADOW_SOFTNESS = 3;

const linear = (rgb: [number, number, number]) => new THREE.Color().setRGB(rgb[0], rgb[1], rgb[2], THREE.LinearSRGBColorSpace);

/** A blackbody light's colour at `cct` as the eye adapted by `adaptation` sees it (`adaptedColour`). */
const lightColourSeen = (cct: number, adaptation: THREE.Matrix3) => linear(adaptedColour(adaptation, kelvinColour(cct)));

/** A directional light toward `dir` of `lux`, its shadow camera fitted round the room's box as the light sees it. */
export function directionalLight(size: LayoutVector, dir: LayoutVector, lux: number, cct: number, adaptation = new THREE.Matrix3()): THREE.DirectionalLight {
  const [w, d, h] = size;
  const light = new THREE.DirectionalLight(lightColourSeen(cct, adaptation), lux);
  const reach = Math.hypot(w, d, h) + 2;
  light.position.set(dir[0] * reach, dir[1] * reach, h / 2 + dir[2] * reach);
  light.target.position.set(0, 0, h / 2);
  const view = new THREE.Matrix4().lookAt(light.position, light.target.position, THREE.Object3D.DEFAULT_UP)
    .setPosition(light.position).invert();
  const box = new THREE.Box3();
  for (const x of [-w / 2, w / 2]) for (const y of [-d / 2, d / 2]) for (const z of [0, h]) {
    box.expandByPoint(new THREE.Vector3(x, y, z).applyMatrix4(view));
  }
  const margin = 0.1;
  const camera = light.shadow.camera;
  camera.left = box.min.x - margin;
  camera.right = box.max.x + margin;
  camera.bottom = box.min.y - margin;
  camera.top = box.max.y + margin;
  camera.near = Math.max(0.05, -box.max.z - margin);
  camera.far = -box.min.z + margin;
  camera.updateProjectionMatrix();
  light.shadow.mapSize.set(DIRECTIONAL_SHADOW_SIZE, DIRECTIONAL_SHADOW_SIZE);
  light.shadow.radius = SHADOW_SOFTNESS;
  const texel = Math.max(camera.right - camera.left, camera.top - camera.bottom) / DIRECTIONAL_SHADOW_SIZE;
  light.shadow.normalBias = texel * 1.5;
  light.shadow.bias = -0.0002;
  return light;
}

/**
 * A thing's light as three.js draws it: a spotlight of I = phi / (2 pi (1 - cos(cone / 2))) candela along `dir`
 * (a cone wider than 180 degrees, which three cannot draw, as a point light of that intensity), else a point light of
 * I = phi / 4 pi. Decay 2 (inverse square), no cut-off. Its target, for a spotlight, is its child's `userData.target`.
 */
export function sourceLight({ light, at, thingId }: PlacedLight, size: LayoutVector, adaptation = new THREE.Matrix3()): THREE.PointLight | THREE.SpotLight {
  const colour = lightColourSeen(light.cct, adaptation);
  const reach = Math.hypot(...size);
  let three: THREE.PointLight | THREE.SpotLight;
  if (light.shape === "spot" && light.dir && light.cone_deg !== undefined && light.cone_deg <= 180) {
    const spot = new THREE.SpotLight(colour, spotCandela(light.lumens, light.cone_deg), 0, (light.cone_deg * Math.PI) / 360, 0, 2);
    spot.target.position.set(at[0] + light.dir[0], at[1] + light.dir[1], at[2] + light.dir[2]);
    three = spot;
  } else {
    const candela = light.shape === "spot" && light.cone_deg !== undefined ? spotCandela(light.lumens, light.cone_deg) : pointCandela(light.lumens);
    three = new THREE.PointLight(colour, candela, 0, 2);
  }
  three.position.set(...at);
  three.shadow.mapSize.set(LOCAL_SHADOW_SIZE, LOCAL_SHADOW_SIZE);
  three.shadow.camera.near = Math.max(0.02, light.radius ?? 0.02);
  three.shadow.camera.far = reach;
  three.shadow.bias = -0.0005;
  three.shadow.normalBias = 0.01;
  three.shadow.radius = SHADOW_SOFTNESS;
  three.userData.thingId = thingId;
  three.name = `light of ${thingId}`;
  return three;
}

export interface RoomLights {
  /** Everything to add to the room's root: lights, spot targets, the sky dome. */
  objects: THREE.Object3D[];
  /** The sky dome, when daylight reaches the room. */
  sky?: THREE.Mesh;
  /** The lights casting shadows (at most MAX_SHADOW_LIGHTS). */
  shadowed: THREE.Light[];
  /** The room's sent light, if any. */
  light?: LayoutRoomLight;
  /** How the eye adapts to the colour of this light, linear sRGB to linear sRGB (`roomAdaptation`). */
  adaptation: THREE.Matrix3;
}

type Albedo = [number, number, number];

/**
 * The room's lights from the wire. Without a sent `light`, the neutral fill (FILL_LUX from above) and nothing else.
 * Each light's intensity, and the sky dome, is multiplied by `exposure` (pre-exposure, `buildRoomScene`), and each
 * light's colour is the one the eye adapted to the room's light sees (`chromaticAdaptation.ts`).
 */
export function roomLights(layout: RoomLayout, placed: PlacedThing[], exposure = 1): RoomLights {
  const light = roomLight(layout);
  const objects: THREE.Object3D[] = [];
  const candidates: Array<{ light: THREE.Light; lux: number }> = [];
  if (!light) {
    // Neutral and casting no shadow: FILL_LUX on an upward face from the sky half, nothing from below, so shapes read by
    // how they face without any source being invented. Light the floor sends back up is in the bounce light.
    const fill = new THREE.HemisphereLight(0xffffff, 0x000000, FILL_LUX * exposure);
    fill.position.set(0, 0, 1);
    fill.name = "fill (no light sent)";
    objects.push(fill);
  }
  const sources = placedLights(placed);
  const adaptation = roomAdaptation(light, sources);
  for (const source of sources) {
    if (!source.light.on || source.light.lumens <= 0) continue;
    const three = sourceLight(source, layout.size, adaptation);
    three.intensity *= exposure;
    objects.push(three);
    if (three instanceof THREE.SpotLight) objects.push(three.target);
    candidates.push({ light: three, lux: illuminanceAtCentre(source.light, source.at) || source.light.lumens * 1e-6 });
  }
  for (const opening of light?.openings ?? []) {
    // A doorway glows as a flat face does: strongest straight in, nothing along the wall. Three's softest half-sphere
    // spotlight falls off as 3c^2 - 2c^3 in the cosine c, whose flux over the half sphere is pi times its axis, so
    // phi / pi on the axis gives the room exactly the sent lumens. It casts no shadow: a 180 degree shadow map cannot be drawn.
    const three = new THREE.SpotLight(0xffffff, (opening.lumens / Math.PI) * exposure, 0, Math.PI / 2, 1, 2);
    three.position.set(...opening.at);
    three.target.position.set(opening.at[0] + opening.dir[0], opening.at[1] + opening.dir[1], opening.at[2] + opening.dir[2]);
    three.name = "light through an opening";
    objects.push(three, three.target);
  }
  if (light?.fill_lux) {
    const fill = new THREE.AmbientLight(0xffffff, light.fill_lux * exposure);
    fill.name = "the builder's fill";
    objects.push(fill);
  }
  let sky: THREE.Mesh | undefined;
  const daylight = light?.sky;
  if (daylight) {
    const look = skyLook(daylight);
    sky = skyDome(look, 150, exposure, adaptation);
    objects.push(sky);
    const body = (b: LayoutSkyBody | undefined, name: string) => {
      if (!b || b.lux <= 0 || b.dir[2] <= 0) return;
      const three = directionalLight(layout.size, b.dir, b.lux * exposure, b.cct, adaptation);
      three.name = name;
      objects.push(three, three.target);
      candidates.push({ light: three, lux: b.lux * b.dir[2] });
    };
    body(daylight.sun, "sun");
    body(daylight.moon, "moon");
    // The sky's light: `diffuse_lux` on a level surface in its colour, as three's hemisphere light gives an upward
    // face. Nothing from below: light bounced off the floor is in the bounce light (`roomBounce.ts`).
    const hemisphere = new THREE.HemisphereLight(
      linear(adaptedColour(adaptation, kelvinColour(daylight.cct).map((c) => c * daylight.diffuse_lux) as Albedo)),
      0x000000,
      exposure,
    );
    hemisphere.position.set(0, 0, 1);
    hemisphere.name = "sky light";
    objects.push(hemisphere);
  }
  candidates.sort((a, b) => b.lux - a.lux);
  const shadowed = candidates.slice(0, MAX_SHADOW_LIGHTS).map((c) => c.light);
  for (const l of shadowed) l.castShadow = true;
  return { objects, sky, shadowed, light, adaptation };
}

/** Moves the lights of things that moved by the same change as their bodies (`updateRoomBodies`). */
export function moveThingLights(root: THREE.Object3D, thingId: string, delta: THREE.Matrix4): void {
  for (const object of root.children) {
    if (object.userData.thingId !== thingId || !(object instanceof THREE.Light)) continue;
    object.position.applyMatrix4(delta);
    if (object instanceof THREE.SpotLight) object.target.position.applyMatrix4(delta);
  }
}

/**
 * How many times the captured environment is bounced off the room's own surfaces before the probe grid is baked. It
 * lights the room only until the bake (`roomBounce.ts`, BAKE_PASSES) finishes, and each capture is a full cube render
 * taken at once on entering the room, so it stays at two.
 */
export const BOUNCES = 2;

/**
 * Light bouncing off the room's own surfaces: the room as seen from its middle (lit by its real lights, the sky through
 * its doorways) captured into a prefiltered environment every surface is mirrored by (pre-exposed radiance,
 * `envMapIntensity` 1), and lit by where the probe grid does not reach (`roomBounce.ts`). Repeated `passes` times so
 * light reaches a second surface, the first pass lit by `start` (none: direct light only). The caller sets the room as a
 * capture sees it first (`stageForCapture`). Returns the new environment; the caller owns it, and still owns `start`.
 */
export function captureRoomLight(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  root: THREE.Object3D,
  size: LayoutVector,
  passes = BOUNCES,
  start: THREE.Texture | null = null,
): THREE.Texture {
  const materials = new Set<THREE.MeshStandardMaterial>();
  root.traverse((o) => {
    if (o instanceof THREE.Mesh && o.material instanceof THREE.MeshStandardMaterial) materials.add(o.material);
  });
  const pmrem = new THREE.PMREMGenerator(renderer);
  const at = new THREE.Vector3(0, 0, Math.min(size[2] / 2, 1.2));
  let environment: THREE.Texture | null = start;
  for (let i = 0; i < passes; i++) {
    for (const m of materials) { m.envMap = environment; m.envMapIntensity = 1; m.needsUpdate = true; }
    renderer.shadowMap.needsUpdate = true;
    const next = pmrem.fromScene(scene, 0, 0.02, 400, { position: at, size: 256 }).texture;
    if (environment !== start) environment?.dispose();
    environment = next;
  }
  pmrem.dispose();
  for (const m of materials) { m.envMap = environment; m.envMapIntensity = 1; m.needsUpdate = true; }
  renderer.shadowMap.needsUpdate = true;
  return environment as THREE.Texture;
}
