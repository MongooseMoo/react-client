import * as THREE from "three";
import { afterEach, describe, expect, it, vi } from "vitest";

import { livingRoomLayout } from "./roomLayout.fixture";
import { placeThings } from "./roomLayout";
import { buildRoomScene, disposeRoomScene } from "./roomScene";

// The environment capture needs a GL context; the bake's schedule, staging and grid are what is tested here.
vi.mock("./roomLighting", async (original) => ({
  ...(await original<typeof import("./roomLighting")>()),
  captureRoomLight: vi.fn(() => new THREE.Texture()),
}));

const { BAKE_FRAME_MS, BAKE_PASSES, lightRoom, MAX_PROBES, PROBE_CLEARANCE, probeCounts, relocateProbe, RoomProbeGrid, solidBoxes, stageForCapture } = await import("./roomBounce");
const { captureRoomLight } = await import("./roomLighting");

const litRoom = () => {
  const layout = livingRoomLayout();
  const lamp = { ...layout.things[0], id: "#lamp", name: "lamp", kind: "object" as const, classes: [],
    pose: { centre_m: [1, 0.5, 1.2] as [number, number, number], dimensions_m: [0.3, 0.3, 0.4] as [number, number, number], body_quaternion: [1, 0, 0, 0] as [number, number, number, number], box: true },
    light: { lumens: 800, cct: 2700, shape: "point", radius: 0.05, on: true } };
  layout.things = [...layout.things, lamp];
  layout.light = { lux: 120 };
  return { layout, room: buildRoomScene({ layout, placed: placeThings(layout), youId: "#99" }) };
};

afterEach(() => vi.restoreAllMocks());

describe("probe grid over the room", () => {
  it("spaces probes half a metre apart, never past MAX_PROBES", () => {
    expect(probeCounts([4, 4.4, 2.6])).toEqual([8, 9, 5]);
    expect(probeCounts([0.3, 0.3, 0.3])).toEqual([1, 1, 1]);
    const hall = probeCounts([30, 20, 9]);
    expect(hall[0] * hall[1] * hall[2]).toBeLessThanOrEqual(MAX_PROBES);
    expect(hall[0] * hall[1] * hall[2]).toBeGreaterThan(MAX_PROBES * 0.7);
  });

  it("fills the room's inside exactly: floor at z 0, walls at the room's bounds", () => {
    const grid = new RoomProbeGrid([5, 4, 2.5]);
    expect(grid.boundingBox.min.toArray()).toEqual([-2.5, -2, 0]);
    expect(grid.boundingBox.max.toArray()).toEqual([2.5, 2, 2.5]);
    const p = grid.getProbePosition(0, 0, 0, new THREE.Vector3());
    expect(p.toArray()).toEqual([-2.5 + 0.25, -2 + 0.25, 0.25]);
  });
});

describe("probes keep out of solid things", () => {
  const room = new THREE.Box3(new THREE.Vector3(-2, -2, 0), new THREE.Vector3(2, 2, 2.5));
  const sofa = new THREE.Box3(new THREE.Vector3(-2, -1, 0), new THREE.Vector3(-1.1, 1, 0.8));

  it("moves a probe inside a box out through its nearest face that stays in the room", () => {
    const p = relocateProbe(new THREE.Vector3(-1.2, 0, 0.4), [sofa], room);
    expect(p.x).toBeCloseTo(-1.1 + PROBE_CLEARANCE, 12);
    expect(p.toArray().slice(1)).toEqual([0, 0.4]);
    // Nearest face is the sofa's back at x = -2, against the wall: outside the room, so the seat's top.
    const back = relocateProbe(new THREE.Vector3(-1.98, 0, 0.6), [sofa], room);
    expect(back.toArray()).toEqual([-1.98, 0, 0.8 + PROBE_CLEARANCE]);
    const top = relocateProbe(new THREE.Vector3(-1.5, 0, 0.75), [sofa], room);
    expect(top.z).toBeCloseTo(0.8 + PROBE_CLEARANCE, 12);
  });

  it("leaves a probe in open air where it is, and one under a table top under it", () => {
    const tableTop = new THREE.Box3(new THREE.Vector3(-0.6, -0.4, 0.72), new THREE.Vector3(0.6, 0.4, 0.75));
    expect(relocateProbe(new THREE.Vector3(0.5, 0.5, 1), [sofa, tableTop], room).toArray()).toEqual([0.5, 0.5, 1]);
    expect(relocateProbe(new THREE.Vector3(0, 0, 0.25), [sofa, tableTop], room).toArray()).toEqual([0, 0, 0.25]);
  });

  it("moves again when the first way out lands in another box", () => {
    const cabinet = new THREE.Box3(new THREE.Vector3(-1.1, -0.5, 0), new THREE.Vector3(-0.5, 0.5, 1));
    const p = relocateProbe(new THREE.Vector3(-1.2, 0, 0.4), [sofa, cabinet], room);
    expect(sofa.containsPoint(p) || cabinet.containsPoint(p)).toBe(false);
    expect(room.containsPoint(p)).toBe(true);
  });

  it("gives every probe of a room's grid a place in the room and outside its solid things", () => {
    const { room: scene } = litRoom();
    const grid = new RoomProbeGrid([5, 4, 2.5]);
    grid.obstacles = solidBoxes(scene);
    expect(grid.obstacles.length).toBeGreaterThan(0);
    const p = new THREE.Vector3();
    for (let ix = 0; ix < grid.resolution.x; ix++) for (let iy = 0; iy < grid.resolution.y; iy++) for (let iz = 0; iz < grid.resolution.z; iz++) {
      grid.getProbePosition(ix, iy, iz, p);
      expect(grid.boundingBox.containsPoint(p)).toBe(true);
      // Inside a box only where no face of it was reachable inside the room within a few moves.
      expect(grid.obstacles.filter((b) => b.containsPoint(p)).length).toBe(0);
    }
    disposeRoomScene(scene);
  });

  it("counts things as solid, people not (they move; the bake leaves them out)", () => {
    const { room } = litRoom();
    const person = room.things.get("#9");
    expect(person?.userData.form).toBe("person");
    const personBox = new THREE.Box3().setFromObject(person as THREE.Object3D);
    const boxes = solidBoxes(room);
    expect(boxes.some((b) => b.equals(personBox) || personBox.containsBox(b))).toBe(false);
    const table = new THREE.Box3().setFromObject(room.things.get("#1") as THREE.Object3D);
    expect(boxes.some((b) => table.containsBox(b))).toBe(true);
    disposeRoomScene(room);
  });
});

describe("the room as a capture sees it", () => {
  it("whole walls and ceiling, no people, markers, overlays or glows, all put back after", () => {
    const { room } = litRoom();
    const walls = Object.values(room.walls);
    walls[0].scale.z = 0.12;
    walls[1].visible = false;
    room.ceiling.visible = false;
    const person = room.things.get("#9") as THREE.Group;
    const glow = [...room.things.get("#lamp")?.children ?? []].flatMap((c) => c instanceof THREE.Mesh ? [c.material as THREE.MeshStandardMaterial] : [])
      .find((m) => m.userData.emitter) as THREE.MeshStandardMaterial;
    const glowing = glow.emissiveIntensity;
    expect(glowing).toBeGreaterThan(0);
    const outline = new THREE.Object3D();
    const restore = stageForCapture(room, [outline]);
    expect(walls.every((w) => w.scale.z === 1 && w.visible)).toBe(true);
    expect(room.ceiling.visible).toBe(true);
    expect(person.visible).toBe(false);
    expect(outline.visible).toBe(false);
    expect(room.exits.every((e) => !e.visible)).toBe(true);
    expect(glow.emissiveIntensity).toBe(0);
    restore();
    expect(walls[0].scale.z).toBe(0.12);
    expect(walls[1].visible).toBe(false);
    expect(room.ceiling.visible).toBe(false);
    expect(person.visible).toBe(true);
    expect(outline.visible).toBe(true);
    expect(glow.emissiveIntensity).toBe(glowing);
    disposeRoomScene(room);
  });
});

describe("bounce light counted once", () => {
  it("adds the environment's diffuse light only where no probe grid lights the surface", () => {
    const chunk = THREE.ShaderChunk.lights_fragment_maps;
    expect(chunk).toContain("if ( probeGrid < 0 ) iblIrradiance += getIBLIrradiance( geometryNormal );");
    // Without a grid in the scene, as before.
    expect(chunk).toMatch(/#else\s+iblIrradiance \+= getIBLIrradiance\( geometryNormal \);\s+#endif/);
  });
});

describe("baking over frames", () => {
  const fakeRenderer = () => ({ shadowMap: { needsUpdate: false } }) as unknown as THREE.WebGLRenderer;

  it("captures the environment at once, bakes every probe once per pass in order, then turns the grid on and recaptures", async () => {
    const { layout, room } = litRoom();
    const scene = new THREE.Scene();
    scene.add(room.root);
    const calls: Array<{ start: number; count: number; pass: number; personShown: boolean; gridShown: boolean }> = [];
    const person = room.things.get("#9") as THREE.Group;
    let clock = 0;
    vi.spyOn(performance, "now").mockImplementation(() => clock);
    const bake = vi.spyOn(RoomProbeGrid.prototype, "bake").mockImplementation(function (this: InstanceType<typeof RoomProbeGrid>, _r, _s, options = {}) {
      calls.push({ start: options.start ?? 0, count: options.count ?? 0, pass: options.pass ?? 0, personShown: person.visible, gridShown: this.visible });
      clock += (options.count ?? 0) * 0.5; // half a millisecond a probe
    });
    vi.mocked(captureRoomLight).mockClear();
    const steps: Array<() => boolean> = [];
    const light = lightRoom(fakeRenderer(), scene, room, layout, () => [], (step) => { steps.push(step); return () => {}; });
    expect(captureRoomLight).toHaveBeenCalledTimes(1);
    expect(light.grid.visible).toBe(false);
    expect(steps).toHaveLength(0);
    const baking = light.bake();
    expect(light.bake()).toBe(baking);
    expect(steps).toHaveLength(1);
    let frames = 0;
    while (steps[0]()) frames++;
    const stats = await baking;
    const total = light.grid.resolution.x * light.grid.resolution.y * light.grid.resolution.z;
    for (let pass = 0; pass < BAKE_PASSES; pass++) {
      const ranges = calls.filter((c) => c.pass === pass);
      expect(ranges[0].start).toBe(0);
      ranges.forEach((r, i) => { if (i > 0) expect(r.start).toBe(ranges[i - 1].start + ranges[i - 1].count); });
      expect(ranges.reduce((n, r) => n + r.count, 0)).toBe(total);
    }
    // First frame one probe (to measure), then as many as fit in the frame's budget.
    expect(calls[0].count).toBe(1);
    expect(Math.max(...calls.map((c) => c.count))).toBe(Math.floor(BAKE_FRAME_MS / 0.5));
    expect(calls.every((c) => !c.personShown && !c.gridShown)).toBe(true);
    expect(person.visible).toBe(true);
    expect(light.grid.visible).toBe(true);
    expect(captureRoomLight).toHaveBeenCalledTimes(2);
    // The recapture starts from the first environment, one pass.
    expect(vi.mocked(captureRoomLight).mock.calls[1].slice(4, 5)).toEqual([1]);
    expect(stats).toMatchObject({ probes: total, passes: BAKE_PASSES, frames: frames + 1 });
    expect(bake).toHaveBeenCalledTimes(calls.length);
    light.dispose();
    expect(light.grid.parent).toBeNull();
    disposeRoomScene(room);
  });

  it("stops baking when disposed", () => {
    const { layout, room } = litRoom();
    const bake = vi.spyOn(RoomProbeGrid.prototype, "bake").mockImplementation(() => {});
    const steps: Array<() => boolean> = [];
    const cancel = vi.fn();
    const light = lightRoom(fakeRenderer(), new THREE.Scene(), room, layout, () => [], (step) => { steps.push(step); return cancel; });
    void light.bake();
    expect(steps[0]()).toBe(true);
    light.dispose();
    expect(cancel).toHaveBeenCalled();
    expect(steps[0]()).toBe(false);
    expect(bake).toHaveBeenCalledTimes(1);
    disposeRoomScene(room);
  });
});
