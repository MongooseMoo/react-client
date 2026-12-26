import * as THREE from "three";
import { afterEach, expect, it } from "vitest";
import type { ActionMotion, LayoutHeld, RoomAction, RoomLayout } from "../gmcp/Room";
import { armouredPerson, SWORD } from "./bodyFrames.fixture";
import { type BodyFrames, frameEnd } from "./bodyFrames";
import { EASE_MS, FigureActions, limbMatrices } from "./figureAction";
import { partAt } from "./motion";
import { placeThings } from "./roomLayout";
import { buildRoomScene, disposeRoomScene, holdTool, type RoomScene } from "./roomScene";

/** As the live game fitted an axe's swing to a person at a thing in front of them (`$mw_body:motion_for`, 2026-12-25). */
const CHOP: ActionMotion = JSON.parse('{"period":1.4,"parts":[{"part":"right_hand","keys":[[0.0,[-0.11910490150179,-0.535798782086065,1.10478622250827]],[0.7,[-0.11910490150179,-0.215398782086065,1.95918622250827]]]},{"part":"left_hand","keys":[[0.0,[-0.0822963808984077,-0.710778324934021,0.987943369086634]],[0.7,[-0.11910490150179,-0.107099283052124,2.14329537086597]]]},{"part":"torso","keys":[[0.0,[0.35,0.0,0.0]],[0.7,[0.0,0.0,0.0]]]},{"part":"head","keys":[[0.0,[0.730725602428199,-0.0577853336493523,0.0]]]},{"part":"tool","keys":[[0.0,[0.172324534660028,-0.819192616329385,-0.547017104033889]],[0.7,[0.0,0.507020126563394,0.861934215157769]]]}]}');
const chop = (tool: LayoutHeld = SWORD): RoomAction => ({ num: 1, room_lifetime: "r", id: "#1", lifetime: "#1", action: "work", name: "felling", seconds: 8, motion: CHOP, tool });

let room: RoomScene | undefined;
afterEach(() => {
  if (room) disposeRoomScene(room);
  room = undefined;
});

function drawn(held: LayoutHeld[]) {
  const bench = { ...armouredPerson("#2", 1), id: SWORD.id, kind: "object", appearance: undefined, form_parts: undefined };
  const layout: RoomLayout = { num: 1, room_lifetime: "r", size: [6, 6, 3], things: [armouredPerson("#1", 0, { garments: [], held }), bench], exits: [] } as unknown as RoomLayout;
  const built = buildRoomScene({ layout, placed: placeThings(layout), youId: "" });
  room = built;
  const figure = built.things.get("#1")?.children.find((child) => child.userData.frames) as THREE.Mesh;
  return { built, figure, lying: built.things.get(SWORD.id) as THREE.Object3D, frames: figure.userData.frames as BodyFrames,
    actions: new FigureActions((mesh, tool) => holdTool(built, mesh, tool)) };
}
const toolMeshes = (figure: THREE.Mesh) => figure.children.filter((child): child is THREE.Mesh => child.userData.heldId === SWORD.id);

it("puts the tool in the hand, pointing as the game says, and puts everything back", () => {
  const { built, figure, lying, frames, actions } = drawn([]);
  const before = figure.children.length;
  actions.begin(chop(), built.things);
  expect(toolMeshes(figure)).toHaveLength(SWORD.form_parts.length);
  expect(lying.visible).toBe(false);
  actions.step(0);
  for (const ms of [1400, 1400 * 1.7, 1400 * 2.3]) {
    actions.step(ms);
    const t = ms / 1000;
    const at = limbMatrices(frames, [{ motion: CHOP, t, ease: 1 }]);
    const hand = frames.right_hand;
    const palm = hand.origin.clone().add(frameEnd(hand)).multiplyScalar(0.5).applyMatrix4(at.right_hand);
    const sent = partAt(CHOP.parts[4].keys, CHOP.period, t);
    const way = new THREE.Vector3(-sent[0], -sent[1], sent[2]).transformDirection(at.trunk);
    const [blade, , grip] = toolMeshes(figure);
    const middle = (mesh: THREE.Mesh) => {
      mesh.geometry.computeBoundingBox();
      return (mesh.geometry.boundingBox as THREE.Box3).getCenter(new THREE.Vector3()).applyMatrix4(mesh.matrix);
    };
    expect(middle(grip).distanceTo(palm)).toBeLessThan(0.01);
    expect(middle(blade).sub(middle(grip)).normalize().dot(way)).toBeGreaterThan(0.999);
  }
  actions.step(8000);
  expect(actions.size).toBe(0);
  expect(figure.children).toHaveLength(before);
  expect(lying.visible).toBe(true);
});

it("uses the one already in the hand, and hides anything else held there", () => {
  const { built, figure, actions } = drawn([SWORD]);
  const before = figure.children.length;
  actions.begin(chop(), built.things);
  expect(figure.children).toHaveLength(before);
  actions.end("#1");
  const axe = { ...SWORD, id: "#7" };
  actions.begin(chop(axe), built.things);
  actions.step(EASE_MS);
  expect(toolMeshes(figure).every((mesh) => !mesh.visible)).toBe(true);
  actions.pause();
  expect(toolMeshes(figure).every((mesh) => mesh.visible)).toBe(true);
  expect(figure.children).toHaveLength(before);
  actions.resume(built.things, () => "put");
  expect(figure.children).toHaveLength(before + axe.form_parts.length);
  actions.end("#1");
  expect(figure.children).toHaveLength(before);
});
