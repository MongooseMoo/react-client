import * as THREE from "three";
import { drawableLayout, type LayoutBeyond, formPartsProblem, wornProblems } from "../gmcp/Room";
import { meshFilesSettled } from "../map/meshFiles";
import { placeThings } from "../map/roomLayout";
import { showNextRooms } from "../map/nextRoom";
import { roomPost } from "../map/roomPost";
import { roomRenderer } from "../map/roomRenderer";
import { buildRoomScene, disposeRoomScene, type RoomScene } from "../map/roomScene";
import { roomAir } from "../map/air";
import { fallingWeather, type RoomWeather } from "../map/weather";
import { type BakeStats, lightRoom, type RoomLight } from "../map/roomBounce";
import { describeParts, PREVIEW_VIEWS, previewLayout } from "./previewInput";

/**
 * The page `scripts/preview-layout.mjs` drives: draws a Room.Layout (or one thing's form parts) with the client's own
 * scene code and its lights (the input's `light`, else the neutral fill) with the light bounced off the room (`lightRoom`, baked with walls and
 * ceiling in place), then leaves the walls and ceiling out and turns the camera to each fixed view. Not part of the app:
 * nothing imports it, so the production bundle never holds it. See docs/room-layout.md, "Previewing forms".
 */

const WIDTH = 960;
const HEIGHT = 720;
const FOV = 35;

const { renderer } = roomRenderer();
renderer.setPixelRatio(1);
renderer.setSize(WIDTH, HEIGHT);
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(FOV, WIDTH / HEIGHT, 0.01, 100);
// Drawn through the same post steps as the 3D views: contact shadow, then tone mapping (`roomPost`).
const post = roomPost(renderer, scene, camera);
post.setSize(WIDTH, HEIGHT);
let room: RoomScene | undefined;
let light: RoomLight | undefined;
let weather: RoomWeather | undefined;
let roomDepth = 0;

declare global {
  interface Window {
    preview?: {
      load: (input: unknown) => Promise<{ things: Array<{ id: string; name: string; parts: number; geometry: string; problem?: string; worn: string[] }>; bounce: BakeStats }>;
      view: (name: string) => void;
      close: (target: string) => void;
      time: (frames: number) => number;
      plain: () => number;
    };
  }
}

window.preview = {
  /**
   * Draws `input` (see `previewLayout`); says, per thing, how many parts were sent and, when the client would not draw
   * them, the decoder's reason (`formPartsProblem`: the first part it rejects, and why), and why any worn or held
   * thing on a person or stand is not drawn (`wornProblems`), and what baking its bounce light took (`BakeStats`).
   */
  async load(input) {
    const sent = previewLayout(input);
    const layout = drawableLayout(sent);
    light?.dispose();
    if (weather) {
      scene.remove(weather.root);
      weather.dispose();
    }
    if (room) {
      scene.remove(room.root);
      disposeRoomScene(room);
    }
    roomDepth = layout.size[1];
    room = buildRoomScene({ layout, placed: placeThings(layout), youId: "" });
    // Mesh parts are drawn from their own files, not their hulls, where those can be had.
    await meshFilesSettled();
    // Lit as the 3D views light it: by the input's `light`, else the neutral fill (docs/room-layout.md, "Light"),
    // pre-exposed for that light. The preview has never drawn night vision; the contact shadow reaches as far as it
    // would in this room.
    post.setRoom(layout.size, false, room.exposure);
    // The things, not the room: its walls and ceiling would stand between the camera and them.
    for (const wall of Object.values(room.walls)) wall.visible = false;
    room.ceiling.visible = false;
    scene.add(room.root);
    light = lightRoom(renderer, scene, room, layout);
    const bounce = await light.bake();
    post.air.setAir(roomAir(layout, room.exposure));
    // The fixed views look in from outside.
    post.air.setEyes(false);
    weather = fallingWeather(layout, room.exposure);
    if (weather) scene.add(weather.root);
    // Room.Beyond's list, when the input carries one as `beyond`: seen in the views from inside the room.
    showNextRooms(room, layout, (layout as { beyond?: LayoutBeyond[] }).beyond ?? []);
    renderer.shadowMap.needsUpdate = true;
    return {
      bounce,
      things: sent.things.map((thing, i) => ({
        geometry: describeParts(layout.things[i]),
        id: thing.id,
        name: thing.name,
        parts: Array.isArray(thing.form_parts) ? thing.form_parts.length : 0,
        ...(thing.form_parts === undefined ? {} : { problem: formPartsProblem(thing.form_parts) }),
        worn: wornProblems(thing),
      })),
    };
  },
  /** Frames everything drawn from the named view (PREVIEW_VIEWS) and draws it. */
  view(name) {
    const from = PREVIEW_VIEWS[name];
    if (!from || !room) throw new Error(`No view ${name}, or nothing loaded.`);
    const drawn = new THREE.Box3();
    for (const group of room.things.values()) drawn.expandByObject(group);
    const sphere = drawn.getBoundingSphere(new THREE.Sphere());
    const distance = (sphere.radius / Math.sin(((FOV / 2) * Math.PI) / 180)) * 1.1;
    const direction = new THREE.Vector3(...from).normalize();
    camera.position.copy(sphere.center).addScaledVector(direction, distance);
    // Seen from above, north is up the picture; from any other side, up is up.
    camera.up.set(0, name === "top" ? 1 : 0, name === "top" ? 0 : 1);
    camera.near = Math.max(0.005, distance / 100);
    camera.far = distance * 10;
    camera.updateProjectionMatrix();
    camera.lookAt(sphere.center);
    post.render();
  },
  /**
   * A close look, to see surface detail: `floor:x:y` looks down at the floor point (x, y) from 0.9 m up, 0.65 m south
   * of it (`floor` alone: a metre in from the south wall's middle); `camera:x:y:z:tx:ty:tz` from (x, y, z) towards
   * (tx, ty, tz); a thing's id looks at that thing from about twice
   * its size away (at least 0.45 m), from the south-east and above.
   */
  close(target) {
    if (!room) throw new Error("Nothing loaded.");
    if (target.startsWith("camera:")) {
      const [x, y, z, tx, ty, tz] = target.split(":").slice(1).map(Number);
      camera.position.set(x, y, z);
      camera.up.set(0, 0, 1);
      camera.near = 0.01;
      camera.far = 30;
      camera.updateProjectionMatrix();
      camera.lookAt(tx, ty, tz);
    } else if (target === "floor" || target.startsWith("floor:")) {
      const [x, y] = target === "floor" ? [0, -roomDepth / 2 + 1] : target.split(":").slice(1).map(Number);
      camera.position.set(x, y - 0.65, 0.9);
      camera.up.set(0, 0, 1);
      camera.near = 0.01;
      camera.far = 30;
      camera.updateProjectionMatrix();
      camera.lookAt(x, y, 0);
    } else {
      const group = room.things.get(target);
      if (!group) throw new Error(`No thing ${target}.`);
      const sphere = new THREE.Box3().setFromObject(group).getBoundingSphere(new THREE.Sphere());
      const distance = Math.max(0.45, sphere.radius * 2);
      camera.position.copy(sphere.center).addScaledVector(new THREE.Vector3(0.5, -1, 0.45).normalize(), distance);
      camera.up.set(0, 0, 1);
      camera.near = 0.005;
      camera.far = 30;
      camera.updateProjectionMatrix();
      camera.lookAt(sphere.center);
    }
    post.render();
  },
  /** Draws the current view `frames` times and returns the mean milliseconds per frame, waiting for the GPU each time. */
  time(frames) {
    const gl = renderer.getContext();
    post.render();
    gl.finish();
    const start = performance.now();
    for (let i = 0; i < frames; i++) {
      post.render();
      gl.finish();
    }
    return (performance.now() - start) / frames;
  },
  /** Takes the surface detail off every material that has it, for a timing without it; returns how many. */
  plain() {
    if (!room) throw new Error("Nothing loaded.");
    const plain = new Set<THREE.Material>();
    room.root.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || Array.isArray(o.material) || !o.material.userData.surface) return;
      plain.add(o.material);
    });
    for (const m of plain) {
      m.onBeforeCompile = () => {};
      m.customProgramCacheKey = () => "plain";
      // Only the detail's own defines: a physical material's STANDARD and PHYSICAL stay.
      m.defines = Object.fromEntries(Object.entries(m.defines ?? {}).filter(([name]) => !name.startsWith("SURFACE_")));
      m.needsUpdate = true;
    }
    return plain.size;
  },
};
