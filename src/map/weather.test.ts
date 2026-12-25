import { describe, expect, it } from "vitest";
import type { LayoutRoomLight, RoomLayout } from "../gmcp/Room";
import { roomLight, roomWeather } from "../gmcp/Room";
import { useRoomStore } from "../stores/roomStore";
import { lightLooksChanged } from "./lightUnits";
import { cloudLook, magnitudeLux, skyDisc, skyLook } from "./sky";
import { fallingPerCubicMetre, fallingWeather, MAX_FALLING } from "./weather";

const night: LayoutRoomLight = {
  lux: 0.2,
  sky: {
    diffuse_lux: 0.01, cct: 6500, clouds: { cover: 0.5 },
    bodies: [{ name: "Moon", dir: [0, 0.6, 0.8], diameter_deg: 0.52, magnitude: -12.7, lit_dir: [0, -0.6, -0.8] },
      { name: "Kelelsa", dir: [0.6, 0, 0.8], diameter_deg: 6.6e-7, magnitude: 2.8, cct: 5772 }],
    stars: [[0, 0, 1, -1.46, 10100]],
  },
};
const layout = (light: unknown = night, weather: unknown = {}): RoomLayout =>
  ({ num: 5, room_lifetime: "a", size: [10, 8, 3], exits: [], things: [], light, weather });

describe("the sky's contents", () => {
  it("are read as sent, dropping what is malformed", () => {
    expect(roomLight(layout())).toEqual(night);
    const sky = { ...night.sky, clouds: { cover: 7 }, bodies: [{ name: "x" }], stars: [[1, 2]] };
    expect(roomLight(layout({ lux: 1, sky }))?.sky).toEqual({ diffuse_lux: 0.01, cct: 6500, bodies: [], stars: [] });
  });

  it("draws a wide body as a disc giving its magnitude's light, and narrow ones and stars as points", () => {
    const look = skyLook(night.sky!);
    expect(look.discs).toHaveLength(1);
    expect(look.points).toHaveLength(2);
    expect(look.moon).toBeUndefined();
    // A full disc: its mean luminance is 2/3 of the peak, over its solid angle.
    const [moon] = look.discs;
    const solidAngle = 2 * Math.PI * (1 - Math.cos(moon.radius));
    expect(moon.radiance[1] * (2 / 3) * solidAngle).toBeCloseTo(magnitudeLux(-12.7), 6);
    // A thin crescent of the same magnitude is brighter where it is lit.
    expect(skyDisc({ ...night.sky!.bodies![0], lit_dir: [0, 0.8, -0.6] }).radiance[1]).toBeGreaterThan(moon.radiance[1]);
  });

  it("keeps the sky's whole light when cloud covers part of it", () => {
    for (const target of [[900, 1000, 1400], [1400, 1000, 700]]) for (const cover of [0.1, 0.4, 0.8, 1]) {
      const look = cloudLook({ cover }, target);
      target.forEach((t, i) => {
        expect(look.gap[i]).toBeGreaterThanOrEqual(0);
        expect(cover * look.radiance[i] * Math.PI + (1 - cover) * look.gap[i] * t).toBeCloseTo(t, 6);
      });
    }
  });
});

describe("falling weather", () => {
  it("falls only when sent, more of it the harder it rains, to a limit", () => {
    expect(fallingWeather(layout())).toBeUndefined();
    expect(roomWeather(layout(night, { rain_mm_h: -1, wind: [1] }))).toEqual({});
    expect(fallingPerCubicMetre("rain", 0)).toBe(0);
    expect(fallingPerCubicMetre("rain", 10)).toBeGreaterThan(fallingPerCubicMetre("rain", 1));
    // Marshall and Palmer at 5 mm an hour, by hand: L = 4.1 x 5^-0.21 = 2.924, 8000 / 2.924 x e^-2.924 = 147.
    expect(fallingPerCubicMetre("rain", 5)).toBeCloseTo(147, -1);
    const rain = fallingWeather(layout(night, { rain_mm_h: 50, wind: [2, 0] }))!;
    const drops = rain.root.children[0] as unknown as { geometry: { attributes: { seed: { count: number } } }; material: { uniforms: Record<string, { value: { x: number; z: number } }> } };
    expect(drops.geometry.attributes.seed.count).toBe(MAX_FALLING * 2);
    expect(drops.material.uniforms.velocity.value.x).toBe(2);
    expect(drops.material.uniforms.velocity.value.z).toBeLessThan(0);
    rain.dispose();
  });

  it("takes a weather update for the matching room, and its light only when that looks different", () => {
    const store = useRoomStore.getState();
    store.reset();
    store.setRoomLayout(layout());
    const nudged = { ...night, lux: 0.201 };
    store.setRoomWeather({ num: 5, room_lifetime: "b", weather: { rain_mm_h: 2 }, light: nudged });
    expect(useRoomStore.getState().roomLayout?.weather).toEqual({});
    store.setRoomWeather({ num: 5, room_lifetime: "a", weather: { rain_mm_h: 2 }, light: nudged });
    expect(useRoomStore.getState().roomLayout?.weather).toEqual({ rain_mm_h: 2 });
    expect(useRoomStore.getState().roomLayout?.light).toBe(night);
    const overcast = { ...night, sky: { ...night.sky!, clouds: { cover: 1, kind: "Ns" }, bodies: [], stars: [] } };
    store.setRoomWeather({ num: 5, room_lifetime: "a", weather: {}, light: overcast });
    expect(useRoomStore.getState().roomLayout?.light).toBe(overcast);
    store.reset();
  });

  it("counts a light as changed when a body has moved two degrees, not one", () => {
    const moved = (degrees: number) => {
      const a = Math.atan2(0.8, 0.6) + (degrees * Math.PI) / 180;
      const [moon, star] = night.sky!.bodies!;
      return layout({ ...night, sky: { ...night.sky!, bodies: [{ ...moon, dir: [0, Math.cos(a), Math.sin(a)] }, star] } });
    };
    expect(lightLooksChanged(layout(), moved(1))).toBe(false);
    expect(lightLooksChanged(layout(), moved(3))).toBe(true);
  });
});
