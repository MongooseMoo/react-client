/**
 * The light hot matter gives off (`glow`, docs/room-layout.md, "Glow"): the MOO sends the temperature and how bright
 * the surface is, and the colour is a black body's at that temperature.
 */
import * as THREE from "three";
import type { LayoutHeat } from "../gmcp/Room";
import { adaptedColour } from "./chromaticAdaptation";
import { kelvinColour } from "./lightColour";
import type { MatterLayer, MatterLight } from "./matter";

/**
 * The most a glow is drawn at, in pre-exposed units (1 is the room's white). The picture and its bounce light are kept
 * in half floats, which hold up to 65,504 and turn anything above into infinity, and infinity comes out of the tone
 * mapping black: a small bright bulb in a dim room was a black dot. The reddest light puts 4.7 times this in its red.
 */
const GLOW_MOST = 12000;
/**
 * The most any one channel of a glow is drawn at. Adaptation can raise a channel far above the light's luminance (a
 * blue glow to an eye adapted to candle light: 17 times), past what `GLOW_MOST` alone keeps inside a half float.
 */
const GLOW_CHANNEL_MOST = 60000;

/** What to multiply an emitted colour (already adapted) by, for a surface of `luminance` cd/m^2 at `exposure`. */
export const glowStrength = (emitted: readonly number[], luminance: number, exposure: number): number =>
  Math.min(GLOW_MOST, GLOW_CHANNEL_MOST / Math.max(...emitted), luminance * exposure);

/**
 * The most any channel of a hot thing is drawn at. In a dark room it is far brighter than anything else there, and the
 * tone mapping would turn it white; an eye sees red-hot iron as red.
 */
const HEAT_CHANNEL_MOST = 0.6;

/** A hot thing's light, linear and pre-exposed. The colour tables start at 1000 K; duller heat is drawn in that red. */
export function heatLight(heat: LayoutHeat, { exposure, adaptation }: MatterLight): THREE.Vector3 {
  const emitted = adaptedColour(adaptation, kelvinColour(heat.kelvin));
  return new THREE.Vector3(...emitted).multiplyScalar(Math.min(heat.luminance * exposure, HEAT_CHANNEL_MOST / Math.max(...emitted))).max(new THREE.Vector3());
}

export function heatLayer(heat: LayoutHeat, light: MatterLight): MatterLayer {
  return {
    kind: "heat",
    uniforms: { heatLight: { value: heatLight(heat, light) } },
    fragment: { common: "uniform vec3 heatLight;", emissivemap_fragment: "totalEmissiveRadiance += heatLight;" },
  };
}
