import * as THREE from "three";
import { type LayoutBeyond, type RoomLayout, roomLight, sideOpen } from "../gmcp/Room";
import { FILL_LUX } from "./lightUnits";
import { exitWall, outlineDoor, placeThings } from "./roomLayout";
import { clearLayered } from "./matter";
import { buildRoomScene, disposeMeshes, type RoomScene, WALL_THICKNESS } from "./roomScene";

/**
 * The rooms seen through this room's doorways (`Room.Beyond`), drawn from your eyes. Each is built as any room is, from
 * its own sent layout, and stands where the MOO says; which of its things you can see from where you stand is the MOO's
 * answer too. It is lit evenly at its own sent light level instead of by its own lamps: a light in a three.js scene has
 * no walls, so the next room's lamps would light this one.
 */

/** How much of the room's light a face turned down gets, against one turned up: enough to read shapes by. */
const DOWNWARD = 0.45;

/** `material` as an evenly lit one: its colour reflecting `lux`, with what it emits, in cd/m^2 times `exposure`. */
function evenlyLit(material: THREE.Material, lux: number, exposure: number): THREE.Material {
  if (!(material instanceof THREE.MeshStandardMaterial)) return material;
  const lit = new THREE.MeshBasicMaterial({
    color: material.color.clone().multiplyScalar((lux / Math.PI) * exposure),
    vertexColors: material.vertexColors,
    side: material.side,
    transparent: material.transparent || (material instanceof THREE.MeshPhysicalMaterial && material.transmission > 0),
    opacity: material instanceof THREE.MeshPhysicalMaterial && material.transmission > 0 ? 1 - 0.8 * material.transmission : material.opacity,
    depthWrite: material.depthWrite,
    polygonOffset: material.polygonOffset,
    polygonOffsetFactor: material.polygonOffsetFactor,
    polygonOffsetUnits: material.polygonOffsetUnits,
  });
  const emitted = material.emissive.clone().multiplyScalar(material.emissiveIntensity);
  lit.onBeforeCompile = (shader) => {
    shader.uniforms.emitted = { value: emitted };
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vUp;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvUp = normalize(mat3(modelMatrix) * normal).z;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vUp;\nuniform vec3 emitted;")
      .replace("#include <opaque_fragment>", `outgoingLight = outgoingLight * mix(${DOWNWARD.toFixed(2)}, 1.0, vUp * 0.5 + 0.5) + emitted;\n#include <opaque_fragment>`);
  };
  lit.customProgramCacheKey = () => "next room";
  return lit;
}

/** Leaves out the wall of `far` that its doorway back into `near` is in: `near` draws the wall the two share. */
function openSharedWall(scene: RoomScene, near: RoomLayout, { exit, at, layout: far }: LayoutBeyond): void {
  const door = near.exits.find((e) => e.name === exit);
  const apart = (p: readonly number[]) => (door ? Math.hypot(p[0] + at[0] - door.at[0], p[1] + at[1] - door.at[1]) : 0);
  const [back] = far.exits.filter((e) => e.to === near.num).sort((a, b) => apart(a.at) - apart(b.at));
  if (!back) return;
  const edge = outlineDoor(far, back)?.index;
  if (edge !== undefined) {
    for (const wall of Object.values(scene.walls)) for (const piece of wall.children) if (piece.userData.edge === edge) piece.visible = false;
    return;
  }
  const wall = exitWall(back, far.size);
  if (wall) scene.walls[wall].visible = false;
}

/**
 * Where the next room's middle is drawn: where it was sent, and, when `near` has walls, behind the thickness of the one
 * between them on each side the two rooms touch. Walls are drawn outside a room's measure, so two rooms sent wall to
 * wall would each stand in the other's.
 */
function standsAt(near: RoomLayout, { at, layout }: LayoutBeyond): [number, number, number] {
  if (sideOpen(near, "wall")) return [...at];
  const past = (i: 0 | 1) => (Math.abs(at[i]) >= (near.size[i] + layout.size[i]) / 2 - 1e-6 ? Math.sign(at[i]) * WALL_THICKNESS : 0);
  return [at[0] + past(0), at[1] + past(1), at[2]];
}

/** Everything beyond `near`'s doorways, in its frame, exposed as `near` is (`exposure`). `sky`: whether `near` already draws one. */
export function buildNextRooms(near: RoomLayout, beyond: readonly LayoutBeyond[], exposure: number, sky: boolean): THREE.Group {
  const root = new THREE.Group();
  root.name = "next rooms";
  let skyDrawn = sky;
  for (const entry of beyond) {
    const { layout } = entry;
    const scene = buildRoomScene({ layout, placed: placeThings(layout), youId: "", exposure });
    if (!sideOpen(near, "wall")) openSharedWall(scene, near, entry);
    // Its doorways, floor grid, rings round small figures and lights are for the room you are in.
    for (const object of [...scene.exits, ...scene.markers.values()]) object.visible = false;
    // The even light below draws plain materials: what lies on things shows only in the room you are in.
    for (const layered of scene.matter.values()) clearLayered(layered);
    const dome = scene.lights.sky;
    for (const object of scene.lights.objects) object.removeFromParent();
    const lux = roomLight(layout)?.lux ?? FILL_LUX;
    const lit = new Map<THREE.Material, THREE.Material>();
    scene.root.traverse((object) => {
      if (object.userData.part === "grid") object.visible = false;
      if (!(object instanceof THREE.Mesh) || Array.isArray(object.material)) return;
      object.castShadow = object.receiveShadow = false;
      if (!lit.has(object.material)) lit.set(object.material, evenlyLit(object.material, lux, exposure));
      object.material = lit.get(object.material);
    });
    for (const [was, is] of lit) if (was !== is) was.dispose();
    if (dome) {
      if (skyDrawn) disposeMeshes(dome);
      else root.add(dome);
      skyDrawn = true;
    }
    scene.root.name = `beyond ${entry.exit}`;
    scene.root.position.set(...standsAt(near, entry));
    root.add(scene.root);
  }
  return root;
}

/** Draws `beyond` with `room`, in place of what was beyond its doorways before. Shown from your eyes only (`cutWalls`). */
export function showNextRooms(room: RoomScene, near: RoomLayout, beyond: readonly LayoutBeyond[]): void {
  if (room.next) {
    disposeMeshes(room.next);
    room.next.removeFromParent();
  }
  room.next = undefined;
  if (!beyond.length) return;
  room.next = buildNextRooms(near, beyond, room.exposure, Boolean(room.lights.sky));
  // The dollhouse, as it starts, looks into this room alone.
  room.next.visible = room.ceiling.visible;
  room.root.add(room.next);
  room.next.updateMatrixWorld(true);
}
