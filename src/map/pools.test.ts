import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { type RoomLayout, thingPool } from "../gmcp/Room";
import { poolMaterial, poolMeshes, poolOutline, stepPools } from "./pools";
import { placeThings } from "./roomLayout";
import { buildRoomScene, updateRoomPools } from "./roomScene";

// As Room.Layout sent it for the pool on Mongoose's service station forecourt (#19586) on 2026-12-25.
const water = {
  species: "H2O", fraction: 0.999589190421497, colour: "#272728", response: "glass", reflectance: 0.0204, f0: 0.0204,
  surface: { kind: "liquid", feature_m: 0, relief_m: 0, roughness: 0.02, roughness_spread: 0, colour_spread: 0 },
};
const forecourt = { circle: [-14.287283054596, 1.28728305459596, 5.71271694540404], components: [water], depth_m: 0.00416969881689445, frozen: 1.57999141153991e-8 };
const pool = (more: object = {}) => ({ depth_m: 0.004, frozen: 0, components: [water], circle: [1, 0, 1], ...more });
const thing = (of: unknown, id = "#7") => ({ id, name: "a puddle of water", kind: "object" as const, fixed: false, mounted: false, shapes: [], pool: of });
const layout = (of: unknown, weather?: unknown): RoomLayout => ({ num: 1, size: [6, 4, 3], exits: [], things: [thing(of)], weather });
const area = (points: [number, number][]) => Math.abs(points.reduce((sum, [x, y], i) => {
  const [u, v] = points[(i + 1) % points.length];
  return sum + x * v - u * y;
}, 0)) / 2;
const room: [number, number][] = [[-3, -2], [3, -2], [3, 2], [-3, 2]];

describe("a sent pool", () => {
  it("is read as sent, dropping what is malformed", () => {
    expect(thingPool(thing(forecourt))).toEqual(forecourt);
    expect(thingPool(thing(pool({ colour: "muddy", current: [1] })))).toEqual(pool());
    expect(thingPool(thing({ frozen: 0 }))).toBeUndefined();
    // An unreadable circle is not a flooded floor.
    expect(thingPool(thing(pool({ circle: [1, 0] })))).toBeUndefined();
  });

  it("covers its circle, cut off at the walls, or the whole floor when it sends none", () => {
    expect(area(poolOutline(room, [0, 0, 1]))).toBeCloseTo(Math.PI, 1);
    expect(area(poolOutline(room, [3, 0, 1]))).toBeCloseTo(Math.PI / 2, 1);
    expect(poolOutline(room, [20, 0, 1])).toEqual([]);
    expect(poolOutline(room, undefined)).toEqual(room);
    // A corner cut out of the floor stays dry.
    const bent: [number, number][] = [[-3, -2], [3, -2], [3, 0], [0, 0], [0, 2], [-3, 2]];
    expect(area(poolOutline(bent, [0, 0, 1]))).toBeCloseTo(Math.PI * 0.75, 1);
  });

  it("lies at its depth, clear when clean, clouded by its own colour and dulled by ice", () => {
    const mesh = poolMeshes(layout(pool({ depth_m: 0.3 }))).get("#7")!;
    expect(mesh.position.z).toBe(0.3);
    const of = (more: object) => poolMaterial(thingPool(thing(pool(more)))!, 0);
    expect(of({}).transmission).toBe(1);
    expect(of({}).ior).toBeCloseTo(1.333, 2);
    const mud = { name: "muddy", hex: "#6b4f2a" };
    expect(of({ colour: mud }).transmission).toBeGreaterThan(of({ colour: mud, depth_m: 0.2 }).transmission);
    expect(of({ frozen: 1 }).roughness).toBeGreaterThan(of({}).roughness);
    // A film of ice shows the ground; thick ice is white.
    expect(of({ frozen: 1 }).transmission).toBeGreaterThan(0.9);
    expect(of({ frozen: 1, depth_m: 0.3 }).transmission).toBeLessThan(0.1);
  });

  it("moves only when it runs or is rained on", () => {
    const moves = (more: object, weather?: unknown) => stepPools(poolMeshes(layout(pool(more), weather)).values(), 1);
    expect(moves({})).toBe(false);
    expect(moves({ current: [0.4, 0, 0] })).toBe(true);
    expect(moves({}, { rain_mm_h: 4 })).toBe(true);
    expect(moves({ frozen: 1, current: [0.4, 0, 0] }, { rain_mm_h: 4 })).toBe(false);
  });

  it("is drawn anew alone when it changes, and left when it does not", () => {
    const before = layout(pool());
    const scene = buildRoomScene({ layout: before, placed: placeThings(before), youId: "" });
    const [floor, first] = [scene.root.children[0], scene.pools.get("#7")];
    expect(first?.parent).toBe(scene.root);
    expect(updateRoomPools(scene, layout(pool()))).toBe(false);
    expect(scene.pools.get("#7")).toBe(first);
    const light = new THREE.Texture();
    expect(updateRoomPools(scene, layout(pool({ depth_m: 0.01 })), light)).toBe(true);
    expect(first?.parent).toBeNull();
    expect((scene.pools.get("#7")!.material as THREE.MeshPhysicalMaterial).envMap).toBe(light);
    expect(scene.root.children).toContain(floor);
    expect(updateRoomPools(scene, { ...before, things: [] })).toBe(true);
    expect(scene.pools.size).toBe(0);
  });
});
