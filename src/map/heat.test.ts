import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { type LayoutHeat, type LayoutThing, type RoomLayout, thingHeat } from "../gmcp/Room";
import battered from "./battered.fixture.json";
import { heatLight } from "./heat";
import { luminance } from "./lightColour";
import { type Layered, layMatter } from "./matter";

// As the MOO sent it on 2026-12-25: a steel rack at 1,019 K (#16521), 9.8 cd/m^2.
const rack = battered.rack as unknown as LayoutThing;
const heat = thingHeat(rack) as LayoutHeat;
const adaptation = new THREE.Matrix3();

describe("the glow of heat", () => {
  it("reads what was sent, and none from a cool thing", () => {
    expect(heat.kelvin).toBeCloseTo(1018.8, 1);
    expect(thingHeat(battered.hatchback as unknown as LayoutThing)).toBeUndefined();
    expect(thingHeat({ ...rack, glow: { kelvin: 900 } })).toBeUndefined();
  });

  it("is as bright as sent, at the room's exposure, and red", () => {
    const light = heatLight(heat, { exposure: 0.005, adaptation });
    expect(light.x).toBeGreaterThan(light.y * 3);
    expect(light.y).toBeGreaterThanOrEqual(light.z);
    expect(luminance([light.x, light.y, light.z])).toBeCloseTo(heat.luminance * 0.005, 3);
  });

  it("stays red in the dark, where it outshines everything, and white-hot stays white", () => {
    const red = heatLight(heat, { exposure: 50, adaptation });
    expect(red.x).toBeLessThan(1);
    expect(red.x).toBeGreaterThan(red.y * 3);
    const white = heatLight({ kelvin: 6000, luminance: 1e9 }, { exposure: 50, adaptation });
    expect(Math.min(...white.toArray())).toBeGreaterThan(red.y);
  });

  it("goes when the thing cools", () => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial());
    const own = mesh.material;
    const layered = new Map<string, Layered>();
    const room = (glow: unknown) => ({ num: 1, size: [8, 8, 3], exits: [], things: [{ ...rack, damage: undefined, glow }] }) as unknown as RoomLayout;
    const things = new Map([["#16521", mesh]]);
    layMatter(layered, room(rack.glow), things, [], { exposure: 1, adaptation });
    expect(mesh.material).not.toBe(own);
    layMatter(layered, room(undefined), things, [], { exposure: 1, adaptation });
    expect(mesh.material).toBe(own);
  });
});
