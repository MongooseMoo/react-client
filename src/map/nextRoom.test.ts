import * as THREE from "three";
import { beforeEach, describe, expect, it } from "vitest";
import type { LayoutBeyond, RoomLayout } from "../gmcp/Room";
import { useRoomStore } from "../stores/roomStore";
import { buildNextRooms, showNextRooms } from "./nextRoom";
import { buildRoomScene, cutWalls, WALL_THICKNESS } from "./roomScene";
import { stageForCapture } from "./roomBounce";

const lit = (lux: number, extra = {}) => ({ lux, ...extra });
const thing = (id: string) => ({
  id, lifetime: id, name: id, kind: "object", fixed: true, mounted: false, material: [{ species: "oak", colour: "#808080", response: "matte" }],
  shapes: [{ box: [[-0.5, 0.5], [-0.5, 0.5], [0, 1]] }],
  pose: { centre_m: [0, 0, 0.5], dimensions_m: [1, 1, 1], body_quaternion: [1, 0, 0, 0], box: true },
});
const near = {
  num: 1, room_lifetime: "a", size: [6, 6, 3], things: [], light: lit(100),
  exits: [{ name: "east", to: 2, at: [2.7, 0, 0], width: 0.9, facing: [1, 0, 0], height_m: 2.1, open_fraction: 1, leaf: 0 }],
} as unknown as RoomLayout;
const far = {
  num: 2, room_lifetime: "b", size: [6, 6, 3], things: [thing("#9")], light: lit(400),
  exits: [{ name: "west", to: 1, at: [-2.7, 0, 0], width: 0.9, facing: [-1, 0, 0], height_m: 2.1, open_fraction: 1, leaf: 0 }],
} as unknown as RoomLayout;
const east: LayoutBeyond = { exit: "east", at: [6, 0, 0], layout: far };
const meshes = (root: THREE.Object3D) => {
  const found: THREE.Mesh[] = [];
  root.traverseVisible((o) => { if (o instanceof THREE.Mesh) found.push(o); });
  return found;
};

describe("the next room", () => {
  it("stands where it was sent, with its things and without the wall this room draws", () => {
    const root = buildNextRooms(near, [east], 1, false);
    root.updateMatrixWorld(true);
    const [box] = meshes(root).filter((m) => m.userData.part === "box");
    expect(box.getWorldPosition(new THREE.Vector3()).toArray()).toEqual([6 + WALL_THICKNESS, 0, 0.5]);
    const walls = meshes(root).filter((m) => ["wall", "lintel"].includes(m.userData.part));
    expect(walls).toHaveLength(3);
    for (const wall of walls) expect(new THREE.Box3().setFromObject(wall).min.x).toBeGreaterThanOrEqual(3 - 1e-6);
  });

  it("keeps its own wall towards a room that has none", () => {
    const open = { ...near, finishes: { wall: { name: "open" } } } as unknown as RoomLayout;
    const west = meshes(buildNextRooms(open, [east], 1, false)).filter((m) => m.userData.part === "lintel");
    expect(west).toHaveLength(1);
  });

  it("is lit at its own level and adds no light to the scene", () => {
    const at = (lux: number) => {
      const root = buildNextRooms(near, [{ ...east, layout: { ...far, light: lit(lux) } as unknown as RoomLayout }], 1, false);
      root.traverse((o) => expect(o).not.toBeInstanceOf(THREE.Light));
      return (meshes(root).find((m) => m.userData.part === "box")!.material as THREE.MeshBasicMaterial).color.r;
    };
    expect(at(400) / at(100)).toBeCloseTo(4, 6);
  });

  it("shows from your eyes, not in the dollhouse, and never in the light bake", () => {
    const room = buildRoomScene({ layout: near, placed: [], youId: "" });
    showNextRooms(room, near, [east]);
    const eye = new THREE.Vector3(0, 0, 1.6);
    cutWalls(room, near, eye, "eyes");
    expect(room.next!.visible).toBe(true);
    const restore = stageForCapture(room);
    expect(room.next!.visible).toBe(false);
    restore();
    expect(room.next!.visible).toBe(true);
    cutWalls(room, near, new THREE.Vector3(9, -9, 9), "dollhouse");
    expect(room.next!.visible).toBe(false);
    showNextRooms(room, near, []);
    expect(room.next).toBeUndefined();
    expect(room.root.getObjectByName("next rooms")).toBeUndefined();
  });
});

describe("Room.Beyond in the store", () => {
  beforeEach(() => useRoomStore.getState().reset());
  const store = () => useRoomStore.getState();

  it("is kept for the room it was sent for, and dropped with it", () => {
    store().setRoomBeyond({ num: 1, room_lifetime: "a", beyond: [east] });
    expect(store().roomBeyond).toEqual([]);
    store().setRoomLayout(near);
    store().setRoomBeyond({ num: 1, room_lifetime: "a", beyond: [east] });
    expect(store().roomBeyond).toEqual([east]);
    store().setRoomLayout({ ...near, things: [thing("#5")] } as unknown as RoomLayout);
    expect(store().roomBeyond).toEqual([east]);
    store().setRoomLayout(far);
    expect(store().roomBeyond).toEqual([]);
  });

  it("does not change for a light that looks the same", () => {
    store().setRoomLayout(near);
    store().setRoomBeyond({ num: 1, room_lifetime: "a", beyond: [east] });
    const before = store().roomBeyond;
    const at = (lux: number) => ({ num: 1, room_lifetime: "a", beyond: [{ ...east, layout: { ...far, light: lit(lux) } as unknown as RoomLayout }] });
    store().setRoomBeyond(at(401));
    expect(store().roomBeyond).toBe(before);
    store().setRoomBeyond(at(800));
    expect(store().roomBeyond).not.toBe(before);
  });
});
