import * as THREE from "three";
import { describe, expect, it } from "vitest";
import type { LayoutLightSource, LayoutRoomLight, LayoutVector } from "../gmcp/Room";
import {
  adaptationMatrix,
  adaptedColour,
  adaptingLuminance,
  adaptingWhite,
  degreeOfAdaptation,
  M16,
  roomAdaptation,
  SURROUND_F,
} from "./chromaticAdaptation";
import { kelvinColour, luminance } from "./lightColour";
import { meteredLuminance, type PlacedLight } from "./lightUnits";

type Rgb = [number, number, number];
const apply = (m: THREE.Matrix3, c: readonly number[]): Rgb => new THREE.Vector3(c[0], c[1], c[2]).applyMatrix3(m).toArray() as Rgb;
const expectClose = (a: readonly number[], b: readonly number[], digits = 6) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], digits));
const isIdentityWithin = (m: THREE.Matrix3, eps: number) =>
  m.elements.every((v, i) => Math.abs(v - new THREE.Matrix3().elements[i]) < eps);

const lamp = (cct: number, lumens: number, at: LayoutVector): PlacedLight => ({
  thingId: `#${cct}`,
  name: `lamp ${cct}`,
  at,
  light: { lumens, cct, shape: "point", on: true } satisfies LayoutLightSource,
});

describe("CAT16's cone-like responses", () => {
  it("give the model's equal-energy reference white equal responses: each row of M16 sums to 1", () => {
    expectClose(apply(M16, [1, 1, 1]), [1, 1, 1], 6);
  });
});

describe("the degree of adaptation D", () => {
  it("follows D = F[1 - (1/3.6) exp((-L_A - 42) / 92)]", () => {
    expect(degreeOfAdaptation(0)).toBeCloseTo(1 - Math.exp(-42 / 92) / 3.6, 9);
    // 100 lux on middle grey, an ordinary living room: about 0.83, so a 2700 K room keeps some warmth.
    expect(degreeOfAdaptation(adaptingLuminance(100))).toBeCloseTo(1 - Math.exp((-meteredLuminance(100) - 42) / 92) / 3.6, 9);
    expect(degreeOfAdaptation(adaptingLuminance(100))).toBeGreaterThan(0.82);
    expect(degreeOfAdaptation(adaptingLuminance(100))).toBeLessThan(0.84);
  });

  it("rises with the adapting luminance toward F and scales with the surround", () => {
    expect(degreeOfAdaptation(1)).toBeLessThan(degreeOfAdaptation(100));
    expect(degreeOfAdaptation(adaptingLuminance(100000))).toBeCloseTo(1, 6);
    expect(degreeOfAdaptation(50, SURROUND_F.dark)).toBeCloseTo(0.8 * degreeOfAdaptation(50), 9);
  });

  it("stays within 0 and 1", () => {
    expect(degreeOfAdaptation(1e9, 1.5)).toBe(1);
    expect(degreeOfAdaptation(10, -1)).toBe(0);
  });
});

describe("the adaptation matrix", () => {
  it("changes nothing when the light is the display's white or the eye does not adapt", () => {
    expect(isIdentityWithin(adaptationMatrix([1, 1, 1], 0.8), 1e-6)).toBe(true);
    expect(isIdentityWithin(adaptationMatrix(kelvinColour(2700), 0), 1e-6)).toBe(true);
  });

  it("with full adaptation shows the light's own colour as a neutral of the same luminance", () => {
    for (const cct of [1900, 2700, 4000, 10000]) {
      const white = kelvinColour(cct);
      const seen = apply(adaptationMatrix(white, 1), white);
      expectClose(seen, [seen[1], seen[1], seen[1]], 5);
      expect(luminance(seen)).toBeCloseTo(luminance(white), 2);
    }
  });

  it("with partial adaptation leaves warm light warm, but less so", () => {
    const white = kelvinColour(2700);
    const seen = apply(adaptationMatrix(white, 0.83), white);
    expect(seen[0]).toBeGreaterThan(seen[1]);
    expect(seen[1]).toBeGreaterThan(seen[2]);
    expect(seen[2] / seen[0]).toBeGreaterThan(white[2] / white[0]);
  });

  it("keeps a lamp's pool warmer than daylight in a room adapted to their mix", () => {
    const daylight = kelvinColour(6500);
    const lampLight = kelvinColour(2700);
    const mix: Rgb = [0.7 * daylight[0] + 0.3 * lampLight[0], 0.7 * daylight[1] + 0.3 * lampLight[1], 0.7 * daylight[2] + 0.3 * lampLight[2]];
    const m = adaptationMatrix(mix, 0.95);
    const lampSeen = apply(m, lampLight);
    const daySeen = apply(m, daylight);
    expect(lampSeen[2] / lampSeen[0]).toBeLessThan(daySeen[2] / daySeen[0]);
  });
});

describe("a light's colour as the adapted eye sees it", () => {
  it("is unchanged by a room lit with the display's white", () => {
    for (const c of [[1, 1, 1], kelvinColour(1900), kelvinColour(12000)] as Rgb[]) expectClose(adaptedColour(adaptationMatrix([1, 1, 1], 0.82), c), c);
  });

  it("goes through the room's matrix, and never below zero", () => {
    const m = adaptationMatrix(kelvinColour(1900), 0.82);
    expectClose(adaptedColour(m, kelvinColour(1900)), apply(m, kelvinColour(1900)));
    expect(adaptedColour(new THREE.Matrix3().set(1, -2, 0, 0, 1, 0, 0, 0, 1), [1, 1, 1])).toEqual([0, 1, 1]);
  });
});

describe("the colour the eye adapts to in a room", () => {
  it("is none without sent light or when nothing reaches the centre", () => {
    expect(adaptingWhite(undefined, [lamp(2700, 800, [0, 0, 2])])).toBeUndefined();
    expect(adaptingWhite({ lux: 0 }, [])).toBeUndefined();
    const sunDown: LayoutRoomLight = { lux: 0, sky: { diffuse_lux: 0, cct: 6500, sun: { dir: [0, 0.5, -0.866], lux: 90000, cct: 5800 } } };
    expect(adaptingWhite(sunDown, [])).toBeUndefined();
  });

  it("is one lamp's own colour when it is the only light", () => {
    expectClose(adaptingWhite({ lux: 50 }, [lamp(2700, 800, [0.5, 0, 2])]) as Rgb, kelvinColour(2700), 9);
  });

  it("mixes sources by the illuminance each gives the centre", () => {
    const sky: LayoutRoomLight = { lux: 1000, sky: { diffuse_lux: 900, cct: 6500 } };
    // An 800 lm lamp 2 m above the centre gives 800 / 4 pi / 4 = 15.9 lux there.
    const near = lamp(2700, 800, [0, 0, 2]);
    const white = adaptingWhite(sky, [near]) as Rgb;
    const lux = 800 / (4 * Math.PI) / 4;
    const expected = kelvinColour(6500).map((c, i) => 900 * c + lux * kelvinColour(2700)[i]) as Rgb;
    const y = luminance(expected);
    expectClose(white, expected.map((c) => c / y), 9);
    // The sun counts by its light on the floor.
    const sunlit: LayoutRoomLight = { lux: 50000, sky: { diffuse_lux: 0, cct: 6500, sun: { dir: [0, 0.6, 0.8], lux: 1000, cct: 5000 } } };
    expectClose(adaptingWhite(sunlit, []) as Rgb, kelvinColour(5000), 9);
  });

  it("gives an adaptation for a lamp-lit room and none for a room without sent light", () => {
    expect(isIdentityWithin(roomAdaptation(undefined, []), 1e-12)).toBe(true);
    const m = roomAdaptation({ lux: 100 }, [lamp(2700, 800, [0, 0, 2])]);
    expect(isIdentityWithin(m, 1e-6)).toBe(false);
    expectClose(m.elements, adaptationMatrix(kelvinColour(2700), degreeOfAdaptation(adaptingLuminance(100))).elements, 9);
  });
});
