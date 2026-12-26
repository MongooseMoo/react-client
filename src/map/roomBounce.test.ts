import * as THREE from "three";
import { afterEach, describe, expect, it, vi } from "vitest";

import { livingRoomLayout } from "./roomLayout.fixture";
import { placeThings } from "./roomLayout";
import { buildRoomScene, disposeRoomScene } from "./roomScene";

import { BAKE_PASSES, lightRoom, MAX_PROBES, PROBE_CLEARANCE, probeAtlas, probeCounts, relocateProbe, RoomProbeGrid, solidBoxes, stageForCapture } from "./roomBounce";
import type { LightingInput } from "./roomLight.worker";

const litRoom = () => {
  const layout = livingRoomLayout();
  const lamp = { ...layout.things[0], id: "#lamp", name: "lamp", kind: "object" as const, classes: [],
    pose: { centre_m: [1, 0.5, 1.2] as [number, number, number], dimensions_m: [0.3, 0.3, 0.4] as [number, number, number], body_quaternion: [1, 0, 0, 0] as [number, number, number, number], box: true },
    light: { lumens: 800, cct: 2700, shape: "point", radius: 0.05, on: true } };
  layout.things = [...layout.things, lamp];
  layout.light = { lux: 120 };
  return { layout, room: buildRoomScene({ layout, placed: placeThings(layout), youId: "#99" }) };
};

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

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

describe("worker lighting", () => {
  function start() {
    const { room, layout } = litRoom();
    const post = vi.fn();
    const terminate = vi.fn();
    let send = (_data: unknown) => {};
    let startFrame = () => {};
    const cancel = vi.fn();
    vi.stubGlobal("Worker", class {
      postMessage = post;
      terminate = terminate;
      set onmessage(callback: (event: { data: unknown }) => void) {
        send = data => callback({ data });
      }
    });
    vi.stubGlobal("requestAnimationFrame", (step: () => void) => { startFrame = step; return 123; });
    vi.stubGlobal("cancelAnimationFrame", cancel);
    const light = lightRoom(room, layout);
    return { room, light, post, terminate, cancel, step: () => startFrame(), reply: (data: unknown) => send(data) };
  }

  it("releases all shadow targets on room changes", () => {
    const { room } = litRoom();
    const shadows = room.lights.shadowed.map(light => vi.spyOn(light.shadow, "dispose"));
    expect(shadows.length).toBeGreaterThan(0);
    disposeRoomScene(room);
    for (const dispose of shadows) expect(dispose).toHaveBeenCalledOnce();
  });

  it("packs the shader's 27 values in seven padded half-float volumes", () => {
    const grid = new RoomProbeGrid([1, 1, 2], [1, 1, 2]);
    const values = Float32Array.from({ length: 54 }, (_, i) => i + 1);
    const atlas = probeAtlas(grid, values);
    const data = Array.from(atlas.image.data as Uint16Array, THREE.DataUtils.fromHalfFloat);
    expect(data.slice(0, 16)).toEqual([1,2,3,4,1,2,3,4,28,29,30,31,28,29,30,31]);
    expect(data.slice(-8)).toEqual([52,53,54,0,52,53,54,0]);
    values[1] = Number.NaN;
    expect(() => probeAtlas(grid, values)).toThrow("Invalid");
    atlas.dispose();
    grid.dispose();
  });

  it("sends one staged snapshot and updates the already bound textures without scene renders", async () => {
    const { room, light, post, step, reply, terminate } = start();
    const env = light.environment;
    const oldVersion = env.version;
    const render = vi.spyOn(RoomProbeGrid.prototype, "bake");
    const baking = light.bake();
    expect(light.bake()).toBe(baking);
    expect(post).not.toHaveBeenCalled();
    step();
    expect(post).toHaveBeenCalledOnce();
    const [input, transfer] = post.mock.calls[0] as [LightingInput, Transferable[]];
    expect(input.header.slice(0, 7)).toEqual(new Float32Array([5,4,2.5,10,8,5,BAKE_PASSES]));
    expect(input.probes.length).toBe(400 * 3);
    expect(input.meshes.length).toBeGreaterThan(0);
    expect(room.things.get("#9")?.visible).toBe(true);
    structuredClone(input, { transfer });
    expect(input.meshes[0].positions.byteLength).toBe(0);
    room.root.traverse(o => {
      if (o instanceof THREE.Mesh) expect(o.geometry.attributes.position.array.byteLength).toBeGreaterThan(0);
    });
    const cubeSize = (env.image as { mipmaps: { data: Uint16Array }[] }[])[0].mipmaps.reduce((n, m) => n + 6 * m.data.length, 0);
    reply({ moments: new Float32Array(400 * 27).fill(1), cube: new Uint16Array(cubeSize), solveMs: 42 });
    await expect(baking).resolves.toMatchObject({ probes: 400, passes: BAKE_PASSES, solveMs: 42 });
    expect(env.version).toBeGreaterThan(oldVersion);
    expect(light.environment).toBe(env);
    expect(light.grid.texture?.image.data[0]).toBe(0x3c00);
    expect(render).not.toHaveBeenCalled();
    expect(terminate).toHaveBeenCalledOnce();
    const dispose = vi.spyOn(env, "dispose");
    light.dispose();
    expect(dispose).toHaveBeenCalledOnce();
    expect(light.grid.parent).toBeNull();
    disposeRoomScene(room);
  });

  it.each([true, false])("cancels a replaced room before or after dispatch (%s)", async sent => {
    const { light, room, step, reply, terminate, cancel } = start();
    const bake = light.bake();
    if (sent) step();
    light.dispose();
    await expect(bake).rejects.toMatchObject({ name: "AbortError" });
    if (sent) expect(terminate).toHaveBeenCalledOnce();
    else expect(cancel).toHaveBeenCalledWith(123);
    reply({ error: "late message" });
    expect(light.grid.parent).toBeNull();
    disposeRoomScene(room);
  });

  it("reports failure and keeps the direct view intact", async () => {
    const { light, room, step, reply, terminate } = start();
    const bake = light.bake();
    step();
    reply({ error: "module unavailable" });
    await expect(bake).rejects.toThrow("module unavailable");
    expect(terminate).toHaveBeenCalledOnce();
    expect(room.ceiling.visible).toBe(true);
    expect(light.grid.texture?.image.data.every(v => v === 0)).toBe(true);
    light.dispose();
    disposeRoomScene(room);
  });
});
