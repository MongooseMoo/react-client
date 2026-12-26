import * as THREE from "three";
import { describe, expect, it } from "vitest";
import type { ActionMotion, LayoutFormPart, LayoutThing, LayoutVector, RoomAction } from "../gmcp/Room";
import { EASE_MS, FigureActions } from "./figureAction";
import { FormFigure, ownForm } from "./formFigure";
import { placeThings } from "./roomLayout";
import { buildRoomScene } from "./roomScene";
import { sampleLayout } from "./roomLayout.fixture";

const LAYOUT = sampleLayout();
/** A four-part animal, head at +x: a trunk, a leg of two pieces and a tail, metres from the middle of its box. */
const PARTS: LayoutFormPart[] = [
  { role: "trunk", shape: "sphere", center: [0, 0, 0.2], size: [1, 0.4, 0.4] },
  { role: "upper", shape: "cylinder", center: [0.3, 0.1, 0], size: [0.1, 0.1, 0.4] },
  { role: "lower", shape: "cylinder", center: [0.3, 0.1, -0.35], size: [0.08, 0.08, 0.3] },
  { role: "tail", shape: "cylinder", center: [-0.6, 0, 0.3], size: [0.4, 0.05, 0.05] },
] as LayoutFormPart[];

/** The leg swung a quarter turn forward (about -y) and its lower piece folded back as far; the tail left out. */
const SWING: ActionMotion = {
  period: 0,
  parts: [
    { part: "upper", at: [0, 0, 0.5], keys: [[0, [0, -Math.PI / 2, 0]]] },
    { part: "lower", on: "upper", at: [0, 0, 0.5], keys: [[0, [0, Math.PI / 2, 0]]] },
  ],
};

const animal = (parts = PARTS): LayoutThing => ({
  ...LAYOUT.things[0], id: "#9", lifetime: "a", name: "a beast", kind: "person", appearance: undefined, form_parts: parts,
  pose: { centre_m: [1, 1, 0.5], dimensions_m: [1.6, 0.4, 1], body_quaternion: [1, 0, 0, 0], posture: "standing", box: true },
} as unknown as LayoutThing);

function scene(thing = animal()) {
  const layout = { ...LAYOUT, things: [thing] };
  return buildRoomScene({ layout, placed: placeThings(layout), youId: "#1" });
}
const middle = (group: THREE.Object3D, role: string) => {
  const mesh = group.children.find((child) => child.userData.role === role) as THREE.Mesh;
  return new THREE.Vector3().setFromMatrixPosition(mesh.matrix);
};
const near = (at: THREE.Vector3, [x, y, z]: LayoutVector) => {
  expect(at.distanceTo(new THREE.Vector3(x, y, z)), `${at.toArray()} for ${[x, y, z]}`).toBeLessThan(1e-6);
};

describe("a body drawn from its own form", () => {
  it("is drawn part by part where the game has it, and a person on the human skeleton is not", () => {
    const group = scene().things.get("#9") as THREE.Group;
    expect(group.children.map((mesh) => mesh.userData.role)).toEqual(["trunk", "upper", "lower", "tail"]);
    const tail = group.children[3] as THREE.Mesh;
    near(new THREE.Vector3().setFromMatrixPosition(tail.matrixWorld), [0.4, 1, 0.8]);
    // Its parts are its body: a click picks the animal, not a piece of it.
    expect(group.children.every((mesh) => mesh.userData.inspect === undefined)).toBe(true);
    expect(ownForm(undefined)).toBe(false);
    expect(ownForm([])).toBe(false);
  });

  it("turns a part about its hinge and takes what it carries along", () => {
    const group = scene().things.get("#9") as THREE.Group;
    const figure = FormFigure.of(group) as FormFigure;
    figure.pose([{ motion: SWING, t: 0, ease: 1 }]);
    // The hinge is the upper piece's top, (0.3, 0.1, 0.2): the piece now points forward from it, the lower hangs from its end.
    near(middle(group, "upper"), [0.5, 0.1, 0.2]);
    near(middle(group, "lower"), [0.7, 0.1, 0.05]);
    near(middle(group, "tail"), [-0.6, 0, 0.3]);
    figure.pose([{ motion: SWING, t: 0, ease: 0 }]);
    near(middle(group, "upper"), [0.3, 0.1, 0]);
    figure.pose([{ motion: SWING, t: 0, ease: 1 }]);
    figure.release();
    near(middle(group, "lower"), [0.3, 0.1, -0.35]);
  });

  it("moves as one the parts sent as one", () => {
    const group = scene().things.get("#9") as THREE.Group;
    const motion: ActionMotion = { period: 0, parts: [{ part: "upper", with: ["lower"], at: [0, 0, 0.5], keys: [[0, [0, -Math.PI / 2, 0]]] }] };
    (FormFigure.of(group) as FormFigure).pose([{ motion, t: 0, ease: 1 }]);
    near(middle(group, "lower"), [0.85, 0.1, 0.2]);
  });

  it("walks while it travels and comes to rest at the journey's end; a movement of parts it has not leaves it still", () => {
    const { things } = scene();
    const group = things.get("#9") as THREE.Group;
    const actions = new FigureActions();
    const travel = (motion?: ActionMotion): RoomAction =>
      ({ num: 1, room_lifetime: "r", id: "#9", lifetime: "a", action: "travel", name: "walk", seconds: 10, motion });
    actions.begin(travel({ ...SWING, moving: 1 }), things);
    actions.step(0);
    actions.step(EASE_MS);
    near(middle(group, "upper"), [0.5, 0.1, 0.2]);
    actions.begin(travel(), things);
    actions.step(EASE_MS);
    expect(actions.step(3 * EASE_MS)).toBe(false);
    near(middle(group, "upper"), [0.3, 0.1, 0]);
    actions.begin(travel({ period: 0, parts: [{ part: "right_hand", keys: [[0, [1, 1, 1]]] }] }), things);
    actions.step(0);
    actions.step(EASE_MS);
    near(middle(group, "upper"), [0.3, 0.1, 0]);
  });
});
