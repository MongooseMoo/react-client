import * as THREE from "three";
import { describe, expect, it } from "vitest";

import { finishSurface, materialSurface, type RoomLayout, SURFACE_KINDS } from "../gmcp/Room";
import { placeThings } from "./roomLayout";
import surfaceRoom from "./roomLayout.surface-25828.sample.json";
import { buildRoomScene, disposeRoomScene } from "./roomScene";
import {
  applySurface,
  latewood,
  markSurfaceGrain,
  MAX_STRENGTH,
  PATTERNS,
  patternData,
  PATTERN_SIZE,
  RING_MEAN,
  surfaceRoughness,
  thingSurface,
} from "./roomSurface";

// The Living Room #25828 as `$gmcp_room:layout_data(#25828, #2784)` sent it on 2026-11-28, cut to four things: the
// sofa #29293 (cotton, wool knit and oak parts), the metal door #287686 (brushed steel and brass parts), the low table
// #29611 (pine) and a charging cable #36340 (rubber, smooth).
const live = surfaceRoom as unknown as RoomLayout;
const OAK = { kind: "wood_grain", feature_m: 0.00201, relief_m: 3e-5, roughness: 0.489, roughness_spread: 0.207, colour_spread: 0.25 };

describe("materialSurface", () => {
  it("reads the live floor's oak and the walls' drywall", () => {
    expect(finishSurface(live, "floor")).toEqual(OAK);
    expect(finishSurface(live, "wall")).toEqual({ kind: "smooth", feature_m: 0, relief_m: 2e-5, roughness: 0.8, roughness_spread: 0.1, colour_spread: 0.05 });
  });

  it("reads brushed steel's anisotropy from the live door", () => {
    const door = live.things.find((t) => t.id === "#287686")!;
    expect(thingSurface(door)).toEqual({ kind: "brushed", feature_m: 2e-5, relief_m: 1e-6, roughness: 0.271, roughness_spread: 0.15, colour_spread: 0.05, anisotropy: 3.4 });
  });

  it("reads nothing where nothing whole is sent", () => {
    expect(materialSurface({ species: "He" })).toBeUndefined();
    expect(materialSurface({ surface: { ...OAK, kind: "marbled" } })).toBeUndefined();
    expect(materialSurface({ surface: { ...OAK, roughness: 1.5 } })).toBeUndefined();
    expect(materialSurface({ surface: { ...OAK, relief_m: 0.5 } })).toBeUndefined();
    expect(materialSurface({ surface: { ...OAK, feature_m: -1 } })).toBeUndefined();
    const { colour_spread: _, ...partial } = OAK;
    expect(materialSurface({ surface: partial })).toBeUndefined();
    expect(finishSurface({ ...live, finishes: { floor: { name: "oak", surface: OAK }, wall: { surface: OAK } } }, "wall")).toBeUndefined();
  });

  it("keeps the rest when only anisotropy is out of range", () => {
    expect(materialSurface({ surface: { ...OAK, anisotropy: 0.5 } })).toEqual(OAK);
  });

  it("takes a thing's largest component's surface", () => {
    const thing = { ...live.things[0], material: [
      { species: "oak", fraction: 0.3, surface: OAK },
      { species: "He", fraction: 0.7 },
    ] };
    expect(thingSurface(thing)).toBeUndefined();
    expect(thingSurface({ ...thing, material: [{ species: "oak", fraction: 1, surface: OAK }] })).toEqual(OAK);
  });
});

describe("surfaceRoughness", () => {
  it("keeps brushed steel's geometric-mean alpha and its measured ratio in three's anisotropic GGX", () => {
    const { roughness, anisotropy } = surfaceRoughness({ ...OAK, kind: "brushed", roughness: 0.271, anisotropy: 3.4 });
    // three: alphaB = roughness^2; alphaT = mix(alphaB, 1, anisotropy^2).
    const alphaB = roughness ** 2;
    const alphaT = alphaB + (1 - alphaB) * anisotropy ** 2;
    expect(alphaT / alphaB).toBeCloseTo(3.4, 6);
    expect(Math.sqrt(alphaT * alphaB)).toBeCloseTo(0.271 ** 2, 6);
  });

  it("passes an isotropic roughness through", () => {
    expect(surfaceRoughness(OAK as never)).toEqual({ roughness: 0.489, anisotropy: 0 });
  });
});

describe("patterns", () => {
  it("has a pattern for every kind but smooth and liquid", () => {
    expect(SURFACE_KINDS.filter((k) => !PATTERNS[k])).toEqual(["smooth", "liquid"]);
  });

  it.each(Object.keys(PATTERNS))("centres %s's colour and roughness on 128, so the measured colour stays the mean", (kind) => {
    const { data, gScale, gRms } = patternData(PATTERNS[kind as keyof typeof PATTERNS]!);
    expect(data.length).toBe(PATTERN_SIZE * PATTERN_SIZE * 4);
    let colour = 0, rough = 0, lo = 255, hi = 0;
    for (let k = 0; k < PATTERN_SIZE * PATTERN_SIZE; k++) {
      colour += data[k * 4 + 2];
      rough += data[k * 4 + 3];
      lo = Math.min(lo, data[k * 4 + 2]);
      hi = Math.max(hi, data[k * 4 + 2]);
    }
    expect(colour / (PATTERN_SIZE * PATTERN_SIZE)).toBeCloseTo(127.5, 0);
    expect(rough / (PATTERN_SIZE * PATTERN_SIZE)).toBeCloseTo(127.5, 0);
    expect(hi - lo).toBeGreaterThan(100);
    expect(gScale).toBeGreaterThan(0);
    expect(gRms).toBeGreaterThan(0);
    expect(gRms).toBeLessThanOrEqual(Math.SQRT2);
  });

  it.each(Object.keys(PATTERNS))("repeats %s seamlessly: one tile on, every value is the same", (kind) => {
    const pattern = PATTERNS[kind as keyof typeof PATTERNS]!;
    for (let k = 0; k < 200; k++) {
      const x = ((k * 0.6180339) % 1) * pattern.along, y = ((k * 0.7548776) % 1) * pattern.across;
      const here = pattern.at(x, y);
      for (const there of [pattern.at(x + pattern.along, y), pattern.at(x, y + pattern.across)]) {
        expect(there.h).toBeCloseTo(here.h, 6);
        expect(there.a).toBeCloseTo(here.a, 6);
        expect(there.r).toBeCloseTo(here.r, 6);
      }
    }
  });

  it("centres the rings on the latewood's true mean", () => {
    let sum = 0;
    for (let k = 0; k < 100000; k++) sum += latewood((k + 0.5) / 100000);
    expect(RING_MEAN).toBeCloseTo(sum / 100000, 5);
  });
});

describe("applySurface", () => {
  it("patches three's own physical shader at every chunk it needs", () => {
    const material = new THREE.MeshPhysicalMaterial();
    applySurface(material, { ...OAK, kind: "brushed", feature_m: 2e-5, relief_m: 1e-6, roughness: 0.271, anisotropy: 3.4 } as never);
    expect(material.anisotropy).toBeGreaterThan(0);
    const shader = { vertexShader: THREE.ShaderLib.physical.vertexShader, fragmentShader: THREE.ShaderLib.physical.fragmentShader, uniforms: {} } as unknown as THREE.WebGLProgramParametersWithUniforms;
    material.onBeforeCompile(shader, undefined as never);
    expect(shader.vertexShader).toContain("attribute vec4 surfaceGrain;");
    expect(shader.fragmentShader).toContain("diffuseColor.rgb *= 1.0 + surfaceColourSpread * surfaceAlbedo;");
    expect(shader.fragmentShader).toContain("tbn = mat3(normalize(cross(normal, along)), along, normal);");
    expect(shader.fragmentShader).toContain("normal = normalize(normal - surfaceBump);");
    expect(Object.keys(shader.uniforms)).toEqual(expect.arrayContaining(["surfaceDetail", "surfaceMacro", "surfaceTile", "surfaceStrength"]));
    expect(material.defines).toMatchObject({ SURFACE_DETAIL: "", SURFACE_TILE: "" });
    expect(material.customProgramCacheKey()).toBe("surface:1:0:0");
  });

  it("patches the standard shader too, draws rings for wood and nothing tiled for a smooth surface", () => {
    const wood = new THREE.MeshStandardMaterial();
    applySurface(wood, OAK as never);
    expect(wood.defines).toHaveProperty("SURFACE_RINGS");
    const shader = { vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader, uniforms: {} } as unknown as THREE.WebGLProgramParametersWithUniforms;
    wood.onBeforeCompile(shader, undefined as never);
    expect(shader.fragmentShader).toContain("surfaceRingIntegral");
    expect(wood.roughness).toBe(0.489);
    const plain = new THREE.MeshStandardMaterial();
    applySurface(plain, { ...OAK, kind: "smooth", feature_m: 0 } as never);
    expect(plain.defines).not.toHaveProperty("SURFACE_TILE");
    expect(plain.customProgramCacheKey()).toBe("surface:0:0:0");
  });

  it("never draws a slope steeper than MAX_STRENGTH", () => {
    const wool = new THREE.MeshStandardMaterial();
    applySurface(wool, { kind: "knit", feature_m: 0.002, relief_m: 0.0005, roughness: 0.862, roughness_spread: 0.162, colour_spread: 0.1 });
    expect(wool.userData.surfaceUniforms.surfaceStrength.value).toBeLessThanOrEqual(MAX_STRENGTH);
  });
});

describe("markSurfaceGrain", () => {
  const detailed = () => {
    const material = new THREE.MeshStandardMaterial();
    applySurface(material, OAK as never);
    return material;
  };
  const grain = (mesh: THREE.Mesh) => Array.from((mesh.geometry.getAttribute("surfaceGrain") as THREE.BufferAttribute).array.slice(0, 4));

  it("marks a box built in metres along its longest side, its thickness as thinnest", () => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(3, 1, 0.02), detailed());
    markSurfaceGrain(mesh);
    expect(grain(mesh).slice(0, 3)).toEqual([1, 0, 2]);
  });

  it("marks a unit part through its matrix's scale", () => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), detailed());
    mesh.matrixAutoUpdate = false;
    mesh.matrix.makeScale(0.1, 2, 0.5);
    markSurfaceGrain(mesh);
    expect(grain(mesh).slice(0, 3)).toEqual([2, 1, 0]);
    expect(grain(mesh)[3]).toBeGreaterThanOrEqual(0);
    expect(grain(mesh)[3]).toBeLessThan(1);
  });

  it("leaves a mesh without surface detail alone", () => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial());
    markSurfaceGrain(mesh);
    expect(mesh.geometry.getAttribute("surfaceGrain")).toBeUndefined();
  });
});

describe("the room scene", () => {
  const meshes = (root: THREE.Object3D) => {
    const all: THREE.Mesh[] = [];
    root.traverse((o) => { if (o instanceof THREE.Mesh) all.push(o); });
    return all;
  };

  it("draws the live room's sent surfaces: oak floor, knit and cotton sofa, brushed door, every detailed mesh marked", () => {
    const scene = buildRoomScene({ layout: live, placed: placeThings(live), youId: "" });
    const floor = meshes(scene.root).find((m) => m.userData.part === "floor")!;
    expect((floor.material as THREE.Material).userData.surface).toEqual(OAK);
    const kinds = (id: string) => new Set(meshes(scene.things.get(id)!).map((m) => (m.material as THREE.Material).userData.surface?.kind));
    expect(kinds("#29293")).toEqual(new Set(["woven", "knit", "wood_grain"]));
    expect(kinds("#287686")).toEqual(new Set(["brushed", "smooth"]));
    const door = meshes(scene.things.get("#287686")!).find((m) => (m.material as THREE.Material).userData.surface?.kind === "brushed")!;
    expect(door.material).toBeInstanceOf(THREE.MeshPhysicalMaterial);
    expect((door.material as THREE.MeshPhysicalMaterial).anisotropy).toBeGreaterThan(0);
    for (const mesh of meshes(scene.root)) {
      if ((mesh.material as THREE.Material).userData.surface) expect(mesh.geometry.getAttribute("surfaceGrain")).toBeDefined();
    }
    disposeRoomScene(scene);
  });

  it("shares one material per look and surface", () => {
    const scene = buildRoomScene({ layout: live, placed: placeThings(live), youId: "" });
    const oak = new Set(meshes(scene.root).filter((m) => (m.material as THREE.Material).userData.surface?.kind === "wood_grain"
      && (m.material as THREE.MeshStandardMaterial).userData.surface.feature_m === 0.00201).map((m) => m.material));
    // The floor (oak finish, #B5956E satin) and the sofa's four oak legs (oak's measured look, #B5956E satin) are
    // one look with one surface, so one material.
    expect(oak.size).toBe(1);
    disposeRoomScene(scene);
  });

  it("draws no detail where no surface is sent", () => {
    const bare: RoomLayout = JSON.parse(JSON.stringify(live), (key, value) => (key === "surface" ? undefined : value));
    const scene = buildRoomScene({ layout: bare, placed: placeThings(bare), youId: "" });
    for (const mesh of meshes(scene.root)) {
      expect((mesh.material as THREE.Material).userData.surface).toBeUndefined();
      expect(mesh.geometry.getAttribute("surfaceGrain")).toBeUndefined();
    }
    disposeRoomScene(scene);
  });
});
