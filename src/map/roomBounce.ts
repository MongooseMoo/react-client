/**
 * Light bouncing off a room's own surfaces, varying across the room: a grid of irradiance probes (three's
 * `LightProbeGridWebGL`, L2 spherical harmonics) baked over the room's inside from its real lights and surfaces, so a red
 * sofa tints the wall beside it, the floor under a table is dimmer than the open floor, and a person in a dark corner is
 * dark. The room's single captured environment (`captureRoomLight`) stays for reflections; where the grid lights a
 * surface it no longer adds its diffuse light (the `lights_fragment_maps` change below), so bounce light is counted once.
 *
 * Baked when the room is built (a light, finish, exit or fixed thing changed), never when a person moves: people are
 * left out of the bake and lit by it. The bake is spread over animation frames, a few milliseconds each, so input is
 * never held up; until it finishes the room is lit as before, by the captured environment alone.
 */
import * as THREE from "three";
import { LightProbeGridWebGL } from "three/examples/jsm/lighting/LightProbeGridWebGL.js";
import type { LayoutVector, RoomLayout } from "../gmcp/Room";
import { captureRoomLight } from "./roomLighting";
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
/** Each probe's cube capture, pixels on a face (three's default): ample for L2 harmonics. */
export const PROBE_CUBE_SIZE = 8;
/** How far a probe that fell inside a solid thing is moved past its nearest face, metres; beyond the cube camera's near plane. */
export const PROBE_CLEARANCE = 0.05;
/** The cube camera's near plane, metres: a probe this close to a face still sees it. */
const PROBE_NEAR = 0.02;
/** Most of a frame's time the bake may take, milliseconds, so turning the view stays smooth while it runs. */
export const BAKE_FRAME_MS = 6;
/**
 * Passes of the bake: each lets light bounce once more. Light keeps bouncing in a real room until it is absorbed, so the
 * bake runs until little is left: in the live Living Room (walls and ceiling of reflectance 0.81) the floor centre's
 * bounce light measured 16.9 lux after 2 passes, 21.4 after 6 and 21.8 after 10, where Sumpner's interreflection (the
 * game's own room-average figure) gives 22.8. Six passes leave under 2% of it out.
 */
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

/** What a finished bake measured, for the preview's report and the bake budget. */
export interface BakeStats {
  probes: number;
  counts: [number, number, number];
  /** Capture passes: direct light, then one per further bounce. */
  passes: number;
  /** From the start of the bake to the room lit by it, milliseconds of clock time. */
  elapsedMs: number;
  /** Time spent baking, summed over the frames it ran in, milliseconds (the main thread's share). */
  busyMs: number;
  /** The longest single frame's bake, milliseconds. */
  longestMs: number;
  frames: number;
}

export interface RoomLight {
  /** The captured environment every surface reflects (and takes diffuse light from where no grid lights it). */
  readonly environment: THREE.Texture;
  /** The probe grid; lights the room once the bake completes. */
  grid: RoomProbeGrid;
  /** Schedules the first probe for the next frame. Repeated calls share the same bake. */
  bake: () => Promise<BakeStats>;
  /** Stops a bake still running and frees the environment and the grid. */
  dispose: () => void;
}

/** Calls `step` once per animation frame until it returns false; returns what cancels it. */
type Frames = (step: () => boolean) => () => void;

const animationFrames: Frames = (step) => {
  let handle = 0;
  const run = () => { if (step()) handle = requestAnimationFrame(run); };
  handle = requestAnimationFrame(run);
  return () => cancelAnimationFrame(handle);
};

/**
 * Lights a newly built room: captures its environment at once (so the first frame is lit). Calling `bake()` builds the probe grid over
 * the following frames, BAKE_FRAME_MS at most each, in BAKE_PASSES passes (direct light, then each further bounce sampling the
 * pass before), and when done turns the grid on and captures the environment again, now lit by the grid, for
 * reflections. `hide` is asked each time for what else the view shows that is not the room (the selection outline).
 * The promise resolves when the grid lights the room, for the caller to draw it; a failed bake rejects it.
 */
export function lightRoom(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  room: RoomScene,
  layout: RoomLayout,
  hide: () => THREE.Object3D[] = () => [],
  frames: Frames = animationFrames,
): RoomLight {
  // Captured from scratch on entry; once the grid lights the room, captured once more, lit by the grid and mirroring
  // the first capture (no pass without an environment, so no material needs a shader built anew).
  const capture = (start: THREE.Texture | null) => {
    const restore = stageForCapture(room, hide());
    const environment = start ? captureRoomLight(renderer, scene, room.root, layout.size, 1, start) : captureRoomLight(renderer, scene, room.root, layout.size);
    restore();
    renderer.shadowMap.needsUpdate = true;
    return environment;
  };
  const grid = new RoomProbeGrid(layout.size);
  grid.visible = false;
  room.root.add(grid);
  let environment = capture(null);

  const total = grid.resolution.x * grid.resolution.y * grid.resolution.z;
  const far = Math.max(400, Math.hypot(...layout.size) * 2);
  const stats: BakeStats = { probes: total, counts: [grid.resolution.x, grid.resolution.y, grid.resolution.z], passes: BAKE_PASSES, elapsedMs: 0, busyMs: 0, longestMs: 0, frames: 0 };
  let pass = 0;
  let next = 0;
  // Milliseconds per probe, from the last frame; the first frame bakes one probe to measure it (and compile the shaders).
  let perProbe = 0;
  let cancel = () => {};
  let disposed = false;
  grid.obstacles = solidBoxes(room);
  let baking: Promise<BakeStats> | undefined;
  const bake = () => baking ??= new Promise<BakeStats>((resolve, reject) => {
    const started = performance.now();
    cancel = frames(() => {
      if (disposed) return false;
      const t0 = performance.now();
      const count = Math.min(total - next, perProbe > 0 ? Math.max(1, Math.floor(BAKE_FRAME_MS / perProbe)) : 1);
      const restore = stageForCapture(room, hide());
      try {
        grid.bake(renderer, scene, { start: next, count, pass, cubemapSize: PROBE_CUBE_SIZE, near: PROBE_NEAR, far });
      } catch (error) {
        reject(error);
        return false;
      } finally {
        restore();
        renderer.shadowMap.needsUpdate = true;
      }
      next += count;
      if (next === total) { pass += 1; next = 0; }
      const done = pass === BAKE_PASSES;
      if (done) {
        grid.visible = true;
        const previous = environment;
        environment = capture(previous);
        previous.dispose();
      }
      const spent = performance.now() - t0;
      perProbe = spent / count;
      stats.busyMs += spent;
      stats.longestMs = Math.max(stats.longestMs, spent);
      stats.frames += 1;
      if (done) {
        stats.elapsedMs = performance.now() - started;
        resolve(stats);
      }
      return !done;
    });
  });
  return {
    get environment() { return environment; },
    grid,
    bake,
    dispose: () => {
      disposed = true;
      cancel();
      grid.removeFromParent();
      grid.dispose();
      environment.dispose();
    },
  };
}
