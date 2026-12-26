/**
 * Light bouncing off a room's own surfaces, varying across the room: a grid of irradiance probes (three's
 * `LightProbeGridWebGL`, L2 spherical harmonics) baked over the room's inside from its real lights and surfaces, so a red
 * sofa tints the wall beside it, the floor under a table is dimmer than the open floor, and a person in a dark corner is
 * dark. The room's prefiltered environment stays for reflections; where the grid lights a
 * surface it no longer adds its diffuse light (the `lights_fragment_maps` change below), so bounce light is counted once.
 *
 * Baked when the room is built (a light, finish, exit or fixed thing changed), never when a person moves: people are
 * left out of the bake and lit by it. A dedicated worker computes diffuse transfer. The first frame draws with direct light.
 */
import * as THREE from "three";
import { LightProbeGridWebGL } from "three/examples/jsm/lighting/LightProbeGridWebGL.js";
import type { LayoutVector, RoomLayout } from "../gmcp/Room";
import { lightingInput, REFLECTION_SIZE, sendLighting } from "./roomLightInput";
import type { RoomScene } from "./roomScene";

// three r187's `lights_fragment_maps` adds the environment's diffuse light to every surface. Where a probe grid lights the
// fragment (`probeGrid`, worked out in `lights_fragment_begin`, which runs first), the grid's irradiance is that light, so
// the environment adds only its reflection there. Changed in three's shared chunk, so every material takes it alike.
const ENV_DIFFUSE = "iblIrradiance += getIBLIrradiance( geometryNormal );";
if (!THREE.ShaderChunk.lights_fragment_maps.includes(ENV_DIFFUSE)) {
  throw new Error("three's lights_fragment_maps no longer adds the environment's diffuse light as roomBounce.ts expects");
}
THREE.ShaderChunk.lights_fragment_maps = THREE.ShaderChunk.lights_fragment_maps.replace(
  ENV_DIFFUSE,
  `#if NUM_LIGHT_PROBE_GRIDS > 0
			if ( probeGrid < 0 ) ${ENV_DIFFUSE}
			#else
			${ENV_DIFFUSE}
			#endif`,
);

/** The probes' spacing in an ordinary room, metres. Chosen from bake times measured on desktop and software GPUs. */
export const PROBE_SPACING = 0.5;
/** The most probes a room gets; a larger room spaces them wider. Bounds the bake on a modest device. */
export const MAX_PROBES = 800;
/** Clearance past the nearest solid face, in metres. */
export const PROBE_CLEARANCE = 0.05;
/** Reuse ray visibility for further transfers until even reflective rooms are near convergence. */
export const BAKE_PASSES = 6;

/** Probes along x, y and z for a room of `size`: PROBE_SPACING apart, or wider when that would exceed MAX_PROBES. */
export function probeCounts(size: LayoutVector, spacing = PROBE_SPACING, maxProbes = MAX_PROBES): [number, number, number] {
  const volume = size[0] * size[1] * size[2];
  const step = Math.max(spacing, Math.cbrt(volume / maxProbes));
  const counts = size.map((s) => Math.max(1, Math.round(s / step))) as [number, number, number];
  // Rounding may land just over; widen the largest count's spacing until within.
  while (counts[0] * counts[1] * counts[2] > maxProbes) {
    const i = counts.indexOf(Math.max(...counts));
    counts[i] -= 1;
  }
  return counts;
}

/**
 * Where a probe at `point` captures from: there, unless it lies inside a solid thing's box (`boxes`), whose inside would
 * show it the room through the thing's back faces and light the floor beneath as open floor. Then it moves out through
 * the box's nearest face that stays inside the room (`room`) and leads into no other box, PROBE_CLEARANCE past it (the
 * nearest face at all when every way out does, looking again from there, a few times). Changes `point` and returns it.
 */
export function relocateProbe(point: THREE.Vector3, boxes: THREE.Box3[], room: THREE.Box3, clearance = PROBE_CLEARANCE): THREE.Vector3 {
  for (let tries = 0; tries < 4; tries++) {
    const box = boxes.find((b) => b.containsPoint(point));
    if (!box) break;
    const exits: Array<{ to: THREE.Vector3; distance: number }> = [];
    for (const axis of ["x", "y", "z"] as const) {
      for (const to of [box.min[axis] - clearance, box.max[axis] + clearance]) {
        if (to < room.min[axis] || to > room.max[axis]) continue;
        exits.push({ to: point.clone().setComponent("xyz".indexOf(axis), to), distance: Math.abs(to - point[axis]) });
      }
    }
    if (!exits.length) break;
    exits.sort((a, b) => a.distance - b.distance);
    // The nearest way out that is in no other box; else the nearest, and look again from there.
    point.copy((exits.find((e) => !boxes.some((b) => b.containsPoint(e.to))) ?? exits[0]).to);
  }
  return point;
}

/** A probe grid over the room's inside whose probes keep out of solid things (`relocateProbe`). */
export class RoomProbeGrid extends LightProbeGridWebGL {
  /** World boxes of the solid things in the room when baked. */
  obstacles: THREE.Box3[] = [];

  constructor(size: LayoutVector, counts = probeCounts(size)) {
    // The room frame is z-up with its floor at z = 0; three's grid takes width along x, height along y, depth along z.
    super(size[0], size[1], size[2], ...counts);
    this.position.set(0, 0, size[2] / 2);
    this.updateBoundingBox();
    this.name = "bounce light";
  }

  override getProbePosition(ix: number, iy: number, iz: number, target: THREE.Vector3): THREE.Vector3 {
    return relocateProbe(super.getProbePosition(ix, iy, iz, target), this.obstacles, this.boundingBox);
  }
}

/** The boxes of the room's solid things: opaque meshes that cast a shadow, not people (they move; the bake leaves them out). */
export function solidBoxes(room: RoomScene): THREE.Box3[] {
  const boxes: THREE.Box3[] = [];
  for (const group of room.things.values()) {
    if (group.userData.form === "person") continue;
    group.traverse((o) => {
      if (o instanceof THREE.Mesh && o.castShadow && (o.material as THREE.Material).userData?.castsShadow) {
        boxes.push(new THREE.Box3().setFromObject(o));
      }
    });
  }
  return boxes;
}

/**
 * Sets the room as a capture sees it and returns what puts it back: walls whole and the ceiling on (the view cuts and
 * hides them), people, the rooms beyond the doorways (their light is sent as the openings'), the view's markers, outlines, doorway overlays and floor grid hidden (`hide` adds more), each
 * sent light's glow dark and the sun and Moon discs off (both are already their lights; Frostbite p.73 notes captured
 * emissives double-count).
 */
export function stageForCapture(room: RoomScene, hide: THREE.Object3D[] = []): () => void {
  const walls = Object.values(room.walls);
  const wallState = walls.map((w) => ({ z: w.scale.z, visible: w.visible }));
  const ceilingShown = room.ceiling.visible;
  for (const w of walls) { w.scale.z = 1; w.visible = true; }
  room.ceiling.visible = true;
  const hidden: THREE.Object3D[] = [...room.exits, ...room.markers.values(), ...(room.next ? [room.next] : []), ...hide];
  room.root.traverse((o) => { if (o.userData.part === "grid") hidden.push(o); });
  for (const group of room.things.values()) if (group.userData.form === "person") hidden.push(group);
  const was = hidden.map((o) => o.visible);
  for (const o of hidden) o.visible = false;
  const glows = new Set<THREE.MeshStandardMaterial>();
  room.root.traverse((o) => {
    if (o instanceof THREE.Mesh && (o.material as THREE.Material).userData?.emitter) glows.add(o.material as THREE.MeshStandardMaterial);
  });
  const glowing = [...glows].map((m) => [m, m.emissiveIntensity] as const);
  for (const [m] of glowing) m.emissiveIntensity = 0;
  const sky = room.lights.sky?.material as THREE.ShaderMaterial | undefined;
  const discs = sky ? [sky.uniforms.sunRadiance.value.clone(), sky.uniforms.moonRadiance.value.clone()] : [];
  if (sky) { sky.uniforms.sunRadiance.value.set(0, 0, 0); sky.uniforms.moonRadiance.value.set(0, 0, 0); }
  room.root.updateMatrixWorld(true);
  return () => {
    walls.forEach((w, i) => { w.scale.z = wallState[i].z; w.visible = wallState[i].visible; });
    room.ceiling.visible = ceilingShown;
    hidden.forEach((o, i) => { o.visible = was[i]; });
    for (const [m, intensity] of glowing) m.emissiveIntensity = intensity;
    if (sky) { sky.uniforms.sunRadiance.value.copy(discs[0]); sky.uniforms.moonRadiance.value.copy(discs[1]); }
    room.root.updateMatrixWorld(true);
  };
}

export interface BakeStats {
  probes: number;
  counts: [number, number, number];
  passes: number;
  elapsedMs: number;
  busyMs: number;
  longestMs: number;
  solveMs: number;
}

export interface RoomLight {
  readonly environment: THREE.Texture;
  grid: RoomProbeGrid;
  bake: () => Promise<BakeStats>;
  dispose: () => void;
}

// Three r187 reads 27 floats per probe from seven RGBA volumes, each with
// a duplicate slice at both ends so linear filtering never crosses volumes.
export function probeAtlas(grid: RoomProbeGrid, moments: Float32Array): THREE.Data3DTexture {
  const { x, y, z } = grid.resolution;
  if (moments.length !== x * y * z * 27 || !moments.every(Number.isFinite)) throw new Error("Invalid room light coefficients");
  const stride = x * y * 4;
  const data = new Uint16Array(stride * (z + 2) * 7);
  for (let block = 0; block < 7; block++) {
    const start = block * (z + 2) * stride;
    for (let i = 0; i < x * y * z; i++) {
      for (let c = 0; c < 4 && block * 4 + c < 27; c++) {
        data[start + stride + 4 * i + c] = THREE.DataUtils.toHalfFloat(THREE.MathUtils.clamp(moments[27 * i + 4 * block + c], -65504, 65504));
      }
    }
    data.copyWithin(start, start + stride, start + 2 * stride);
    data.copyWithin(start + (z + 1) * stride, start + z * stride, start + (z + 1) * stride);
  }
  const texture = new THREE.Data3DTexture(data, x, y, (z + 2) * 7);
  texture.type = THREE.HalfFloatType;
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

// Three r187's CompressedCubeTexture accepts RGBA as well as compressed
// data and includes level zero in its per-face mip chains (as PMREM expects).
// Install black textures up front so the worker result changes no shader variants.
function reflectionCube() {
  const faces = Array.from({ length: 6 }, () => ({
    width: REFLECTION_SIZE, height: REFLECTION_SIZE,
    mipmaps: [] as { width: number; height: number; data: Uint16Array }[],
  }));
  let length = 0;
  for (let width = REFLECTION_SIZE; width >= 8; width >>= 1) length += width * width * 6 * 4;
  const pixels = new Uint16Array(length);
  let offset = 0;
  for (let width = REFLECTION_SIZE; width >= 8; width >>= 1) {
    for (const face of faces) {
      const end = offset + width * width * 4;
      face.mipmaps.push({ width, height: width, data: pixels.subarray(offset, end) });
      offset = end;
    }
  }
  const texture = new THREE.CompressedCubeTexture(faces, undefined, THREE.HalfFloatType);
  texture.isPMREMTexture = true;
  texture.needsUpdate = true;
  return { texture, pixels };
}

export function lightRoom(
  room: RoomScene,
  layout: RoomLayout,
  hide: () => THREE.Object3D[] = () => [],
): RoomLight {
  const grid = new RoomProbeGrid(layout.size);
  room.root.add(grid);
  const { x, y, z } = grid.resolution;
  grid.texture = probeAtlas(grid, new Float32Array(x * y * z * 27));
  const reflections = reflectionCube();
  room.root.traverse(object => {
    if (object instanceof THREE.Mesh && object.material instanceof THREE.MeshStandardMaterial) {
      object.material.envMap = reflections.texture;
    }
  });
  let baking: Promise<BakeStats> | undefined;
  let disposed = false;
  let frame: number | undefined;
  let worker: Worker | undefined;
  let abort: (() => void) | undefined;

  function staged<T>(fn: () => T): T {
    const restore = stageForCapture(room, hide());
    try { return fn(); } finally { restore(); }
  }

  function stop() {
    if (frame !== undefined) cancelAnimationFrame(frame);
    worker?.terminate();
    worker = undefined;
    abort = undefined;
  }

  const bake = () => baking ??= new Promise<BakeStats>((resolve, reject) => {
    const started = performance.now();
    const fail = (reason: unknown) => {
      stop();
      reject(reason);
    };
    abort = () => fail(new DOMException("Room replaced", "AbortError"));
    if (disposed) return abort();
    frame = requestAnimationFrame(() => {
      frame = undefined;
      if (disposed) return;
      const snapshot = performance.now();
      try {
        const input = staged(() => {
          grid.obstacles = solidBoxes(room);
          return lightingInput(room, grid, BAKE_PASSES);
        });
        worker = new Worker(new URL("./roomLight.worker.ts", import.meta.url), { type: "module" });
        worker.onerror = event => fail(new Error(event.message));
        worker.onmessageerror = () => fail(new Error("Unreadable lighting result"));
        worker.onmessage = ({ data }) => {
          if (!worker || disposed) return;
          stop();
          const upload = performance.now();
          try {
            if (data.error) throw new Error(data.error);
            if (data.cube?.length !== reflections.pixels.length) throw new Error("Invalid room reflection texture");
            const atlas = probeAtlas(grid, data.moments);
            grid.texture?.dispose();
            grid.texture = atlas;
            reflections.pixels.set(data.cube);
            reflections.texture.needsUpdate = true;
            const end = performance.now();
            resolve({ probes: x * y * z, counts: [x, y, z], passes: BAKE_PASSES, elapsedMs: end - started,
              busyMs: sent - snapshot + end - upload, longestMs: Math.max(sent - snapshot, end - upload), solveMs: data.solveMs });
          } catch (error) {
            fail(error);
          }
        };
        sendLighting(worker, input);
        const sent = performance.now();
      } catch (error) {
        fail(error);
      }
    });
  });

  return {
    environment: reflections.texture,
    grid,
    bake,
    dispose() {
      if (disposed) return;
      disposed = true;
      abort?.();
      grid.removeFromParent();
      grid.texture?.dispose();
      grid.dispose();
      reflections.texture.dispose();
    },
  };
}
