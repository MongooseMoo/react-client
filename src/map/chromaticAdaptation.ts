/**
 * How the eye adapts to the colour of a room's light (chromatic adaptation), so a white wall under 2700 K lamps reads
 * as the people in the room see it: nearly white, still a little warm. The lights are adapted, not the picture: every
 * light's colour (lamps, sun, Moon, sky light, sky dome, glows) is put through the room's adaptation matrix
 * (`adaptedColour`) before it is drawn, so each surface's colour is multiplied by the light as a person adapted to the
 * room would see it on a display whose white is D65. Light captured off the room's surfaces (`roomBounce.ts`) comes
 * from a scene lit that way already.
 *
 * Adapting the finished picture instead (one matrix on every pixel) turned brown wood pink under warm lamps: a
 * blackbody below about 1900 K has no blue in linear sRGB, so the surface's blue was lost in the multiplication and the
 * matrix then raised blue against red on what was left. Adapted first, a 1900 K lamp (D 0.82) is 1.29 : 0.93 : 0.81
 * and wood #AB8561 under it stays orange-brown (0.53 : 0.22 : 0.10).
 *
 * Source: CAT16, the chromatic adaptation transform of CAM16, as restated by Schlömer 2018, "Algorithmic improvements
 * for the CIECAM02 and CAM16 color appearance models" (hub `papers/Schlömer_2018_AlgorithmicImprovementsCIECAM02CAM16`),
 * appendix A, from Li et al. 2017, "Comprehensive color solutions: CAM16, CAT16, and CAM16-UCS". CAM16 is the
 * successor of CIECAM02 (Moroney et al. 2002) and keeps its degree of adaptation D:
 *
 * - Cone-like responses R = M16 X (matrix p.4).
 * - D = F [1 - (1/3.6) exp((-L_A - 42) / 92)], clamped to [0, 1] (p.4-5), with L_A the adapting luminance in cd/m^2
 *   and F the surround's maximum degree of adaptation (Table 2, p.5).
 * - Forward step 2: R_c = D_R R with D_R = D Y_W / R_W + 1 - D (p.5): what the sample looks like to an eye adapted to
 *   the white W, expressed under the model's equal-energy reference white (X = Y = Z, "fixed in the model", p.4).
 * - Inverse step 6: R = R_c / D_R (p.7), here with the display's white (D65), so the same appearance is shown as a
 *   colour on the screen. The two steps make one matrix, applied to each light's colour in linear sRGB.
 *
 * The inverse step uses the same D as the forward one (the client's choice; the paper gives each step its own white
 * and D). With D = 1 in the inverse, incomplete adaptation would be measured from the model's equal-energy white, a
 * faintly pink white: a room lit by D65 daylight, which a D65 display shows unchanged, would be tinted. With the same
 * D in both steps, light the colour of the display's white is left alone at any D, D = 0 changes nothing, and D = 1
 * is full adaptation, as before.
 *
 * Incomplete adaptation (D below 1) leaves some of the light's colour in the picture: a candle-lit room stays warmer
 * than daylight, and with a dim room's lower L_A it stays warmer still. The adapting white is the mix of the room's
 * sources weighted by the illuminance each gives at the room's centre, so a lamp's pool in a daylit room is still
 * drawn warmer than the window light around it.
 */
import * as THREE from "three";
import type { LayoutRoomLight } from "../gmcp/Room";
import { kelvinColour, luminance } from "./lightColour";
import { illuminanceAtCentre, meteredLuminance, openingLuxAtCentre, type PlacedLight } from "./lightUnits";
import { LINEAR_SRGB_TO_XYZ } from "./nightVision";

type Rgb = [number, number, number];

/** M16, CAT16's cone-like responses from XYZ (Schlömer 2018 p.4). */
export const M16 = new THREE.Matrix3().set(
  0.401288, 0.650173, -0.051461,
  -0.250268, 1.204414, 0.045854,
  -0.002079, 0.048952, 0.953127,
);

/**
 * The surround's maximum degree of adaptation F (Schlömer 2018 Table 2, p.5). A person in a room is surrounded by that
 * room, lit as the rest of what they see, so the view uses "average".
 */
export const SURROUND_F = { average: 1.0, dim: 0.9, dark: 0.8 } as const;

/** Degree of adaptation D for adapting luminance `la` (cd/m^2) in a surround of `f` (Schlömer 2018 p.4-5), in [0, 1]. */
export function degreeOfAdaptation(la: number, f: number = SURROUND_F.average): number {
  const d = f * (1 - (1 / 3.6) * Math.exp((-la - 42) / 92));
  return Math.min(1, Math.max(0, d));
}

/**
 * The adapting luminance L_A for a room lit by `lux` at its centre: L_A = (E_W / pi)(Y_b / Y_W) (Schlömer 2018 p.4),
 * the background taken as middle grey (Y_b / Y_W = 0.18), the same luminance the view's exposure is metered from
 * (`meteredLuminance`), so the two adapt to the same light.
 */
export const adaptingLuminance = (lux: number): number => meteredLuminance(lux);

/**
 * The colour the eye adapts to in a room, linear sRGB at luminance 1: each source's colour (`kelvinColour`) weighted
 * by the illuminance it gives a level floor at the room's centre (lux; light adds, so the mix is the weighted sum),
 * the same centre the exposure and the room's light words use. The sun and Moon count by their light on the floor
 * (lux times the sine of their height), the sky by its `diffuse_lux`. Undefined when none of the sent light reaches
 * the centre (no `light` on the wire: the view's neutral fill needs no adaptation).
 */
export function adaptingWhite(light: LayoutRoomLight | undefined, sources: PlacedLight[]): Rgb | undefined {
  const sum: Rgb = [0, 0, 0];
  const add = (lux: number, cct: number) => {
    if (!(lux > 0)) return;
    const c = kelvinColour(cct);
    for (let i = 0; i < 3; i++) sum[i] += lux * c[i];
  };
  if (light) {
    for (const { light: source, at } of sources) add(illuminanceAtCentre(source, at), source.cct);
    // Light through a doorway and the builder's fill are sent without a colour, so they count as white (D65).
    const white = (light.openings ?? []).reduce((lux, o) => lux + openingLuxAtCentre(o), light.fill_lux ?? 0);
    for (let i = 0; i < 3; i++) sum[i] += white;
    const sky = light.sky;
    if (sky) {
      add(sky.diffuse_lux, sky.cct);
      for (const body of [sky.sun, sky.moon]) if (body && body.dir[2] > 0) add(body.lux * body.dir[2], body.cct);
    }
  }
  const y = luminance(sum);
  return y > 0 ? [sum[0] / y, sum[1] / y, sum[2] / y] : undefined;
}

/** CAT16's D_R for each channel (Schlömer 2018 p.5): D Y_W / R_W + 1 - D, for a white `xyz`. */
function adaptationGains(xyz: THREE.Vector3, d: number): THREE.Vector3 {
  const r = xyz.clone().applyMatrix3(M16);
  return new THREE.Vector3((d * xyz.y) / r.x + 1 - d, (d * xyz.y) / r.y + 1 - d, (d * xyz.y) / r.z + 1 - d);
}

/**
 * The matrix, linear sRGB to linear sRGB, that shows a pixel as an eye adapted to `white` (linear sRGB) with degree
 * `d` sees it, on a display whose white is D65 (linear sRGB 1, 1, 1): XYZ, then M16, then CAT16's forward gains for
 * `white` and D (step 2, p.5), then the inverse gains for D65 with the same D (step 6, p.7), back through M16^-1.
 * A D65 white or D = 0 gives the identity; D = 1 maps `white` itself to a neutral grey of the same luminance.
 */
export function adaptationMatrix(white: readonly [number, number, number], d: number): THREE.Matrix3 {
  const toXyz = LINEAR_SRGB_TO_XYZ;
  const test = adaptationGains(new THREE.Vector3(...white).applyMatrix3(toXyz), d);
  const display = adaptationGains(new THREE.Vector3(1, 1, 1).applyMatrix3(toXyz), d);
  const gains = new THREE.Matrix3().set(test.x / display.x, 0, 0, 0, test.y / display.y, 0, 0, 0, test.z / display.z);
  const fromXyz = toXyz.clone().invert();
  const fromCone = M16.clone().invert();
  return fromXyz.multiply(fromCone).multiply(gains).multiply(M16).multiply(toXyz);
}

/**
 * The adaptation matrix for a room: its adapting white from the sent light (`adaptingWhite`) and D from the adapting
 * luminance of its sent `lux`. The identity when the room sends no light that reaches its centre.
 */
export function roomAdaptation(light: LayoutRoomLight | undefined, sources: PlacedLight[]): THREE.Matrix3 {
  const white = adaptingWhite(light, sources);
  if (!light || !white) return new THREE.Matrix3();
  return adaptationMatrix(white, degreeOfAdaptation(adaptingLuminance(light.lux)));
}

/**
 * A light's linear sRGB colour as the eye adapted by `adaptation` (`roomAdaptation`) sees it. A colour more saturated
 * than the display's primaries can land outside them; it is drawn at their edge (no channel below 0).
 */
export function adaptedColour(adaptation: THREE.Matrix3, colour: readonly [number, number, number]): Rgb {
  const [r, g, b] = new THREE.Vector3(...colour).applyMatrix3(adaptation).toArray();
  return [Math.max(0, r), Math.max(0, g), Math.max(0, b)];
}
