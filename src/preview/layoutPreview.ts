import * as THREE from "three";
import { drawableLayout, formPartsProblem, wornProblems } from "../gmcp/Room";
import { placeThings } from "../map/roomLayout";
import { roomPost } from "../map/roomPost";
import { roomRenderer } from "../map/roomRenderer";
import { buildRoomScene, disposeRoomScene, type RoomScene } from "../map/roomScene";
import { type BakeStats, lightRoom, type RoomLight } from "../map/roomBounce";
import { PREVIEW_VIEWS, previewLayout } from "./previewInput";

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
// Drawn through the same post steps as the 3D views: contact shadow, adaptation, then tone mapping (`roomPost`).
const post = roomPost(renderer, scene, camera);
post.setSize(WIDTH, HEIGHT);
let room: RoomScene | undefined;
let light: RoomLight | undefined;

declare global {
  interface Window {
    preview?: {
      load: (input: unknown) => Promise<{ things: Array<{ id: string; name: string; parts: number; problem?: string; worn: string[] }>; bounce: BakeStats }>;
      view: (name: string) => void;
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
    if (room) {
      scene.remove(room.root);
      disposeRoomScene(room);
    }
    room = buildRoomScene({ layout, placed: placeThings(layout), youId: "" });
    // Lit as the 3D views light it: by the input's `light`, else the neutral fill (docs/room-layout.md, "Light"),
    // pre-exposed for that light. The preview has never drawn night vision; the contact shadow reaches as far as it
    // would in this room, and the eye adapts to the room's light as in the 3D views.
    post.setRoom(layout.size, room.lights.adaptation, false, room.exposure);
    // The things, not the room: its walls and ceiling would stand between the camera and them.
    for (const wall of Object.values(room.walls)) wall.visible = false;
    room.ceiling.visible = false;
    scene.add(room.root);
    light = lightRoom(renderer, scene, room, layout);
    const bounce = await light.baked;
    renderer.shadowMap.needsUpdate = true;
    return {
      bounce,
      things: sent.things.map((thing) => ({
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
};
