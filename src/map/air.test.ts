import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { type RoomLayout, roomWeather } from "../gmcp/Room";
import { AirPass, airBox, DOLLHOUSE_AIR_M, roomAir } from "./air";

const layout = (weather: unknown, wall?: string): RoomLayout => ({
  num: 1, size: [10, 8, 5], exits: [], things: [], weather, light: { lux: 200 },
  ...(wall ? { finishes: { wall: { name: wall } } } : {}),
});

describe("the room's air", () => {
  it("is drawn only from fog and smoke that are sent and well formed", () => {
    expect(roomWeather(layout({ fog_per_m: 0.04, smoke_per_m: 0.5 }))).toEqual({ fog_per_m: 0.04, smoke_per_m: 0.5 });
    expect(roomWeather(layout({ fog_per_m: -1, smoke_per_m: "thick" }))).toEqual({});
    expect(roomAir(layout({ rain_mm_h: 3 }), 1)).toBeUndefined();
    expect(roomAir(layout(undefined), 1)).toBeUndefined();
  });

  it("shines with the light on a droplet from above, in the room's exposure", () => {
    const air = roomAir(layout({ fog_per_m: 0.04 }), 0.5);
    expect(air).toMatchObject({ fog: 0.04, smoke: 0, open: false });
    expect(air?.airlight).toBeCloseTo((200 * 0.5) / (2 * Math.PI), 9);
  });

  it("fills the room from your eyes, past its sides where there are no walls, and only to head height from above", () => {
    const walled = roomAir(layout({ fog_per_m: 1 }), 1)!;
    expect(airBox(walled, true)).toEqual([[-5, -4, 0], [5, 4, 5]]);
    expect(airBox(walled, false)).toEqual([[-5, -4, 0], [5, 4, DOLLHOUSE_AIR_M]]);
    const [low, high] = airBox(roomAir(layout({ fog_per_m: 1 }, "open"), 1)!, true);
    expect(low[0]).toBeLessThan(-1e5);
    expect(high[1]).toBeGreaterThan(1e5);
    expect(high[2]).toBe(5);
  });

  it("is off in clear air, and reads the depth of the buffer it does not draw into", () => {
    const pass = new AirPass(new THREE.PerspectiveCamera());
    expect(pass.enabled).toBe(false);
    pass.setAir(roomAir(layout({ smoke_per_m: 1 }), 1));
    expect(pass.enabled).toBe(true);
    expect(pass.needsSwap).toBe(false);
    const buffer = () => new THREE.WebGLRenderTarget(4, 4, { depthTexture: new THREE.DepthTexture(4, 4) });
    const [write, read] = [buffer(), buffer()];
    const targets: unknown[] = [];
    const renderer = { autoClear: true, setRenderTarget: (t: unknown) => targets.push(t), render: () => {} };
    pass.render(renderer as unknown as THREE.WebGLRenderer, write, read);
    expect(targets).toEqual([read]);
    expect(pass.material.uniforms.tDepth.value).toBe(write.depthTexture);
    expect(renderer.autoClear).toBe(true);
    pass.setAir(undefined);
    expect(pass.enabled).toBe(false);
  });
});
