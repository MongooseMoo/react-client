import { framedParams } from "./mooFrames.fixture";
import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { TEST_CHARACTERS } from "../avatar/characters.fixture";
import type { RoomAction } from "../gmcp/Room";
import { figureFrames, frameEnd } from "./bodyFrames";
import { EASE_MS, FigureActions, limbMatrices, MOMENT_MS, MOTIONS, motionFor } from "./figureAction";
import { figureGeometry, type LimbRange } from "./figureMesh";

const params = framedParams(TEST_CHARACTERS[0].appearance, { height: 1.75 });
const sent = figureFrames(params);
if (!sent) throw new Error("the fixture has no body frames");
const frames = sent;

function person() {
  const geometry = figureGeometry(params);
  const mesh = new THREE.Mesh(geometry);
  mesh.userData.frames = frames;
  const held = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1));
  held.userData.limb = "right_hand";
  held.matrixAutoUpdate = false;
  mesh.add(held);
  const group = new THREE.Group();
  group.add(mesh);
  return { geometry, mesh, held, things: new Map<string, THREE.Object3D>([["#1", group]]) };
}
const act = (action: string, name: string, seconds = 0): RoomAction => ({ num: 1, room_lifetime: "r", id: "#1", lifetime: "p", action, name, seconds });
const highest = (g: THREE.BufferGeometry, limbs: LimbRange[], limb: string) => {
  let top = Number.NEGATIVE_INFINITY;
  for (const range of limbs) {
    if (range.limb !== limb) continue;
    for (let i = range.start; i < range.start + range.count; i++) top = Math.max(top, g.getAttribute("position").getZ(i));
  }
  return top;
};

describe("a person's limbs", () => {
  it("covers every vertex, with both hands on their own sides", () => {
    const geometry = figureGeometry(params);
    const limbs = geometry.userData.limbs as LimbRange[];
    expect(limbs.reduce((sum, range) => sum + range.count, 0)).toBe(geometry.getAttribute("position").count);
    for (const hand of ["right_hand", "left_hand"] as const) {
      const range = limbs.find((l) => l.limb === hand) as LimbRange;
      const at = new THREE.Vector3().fromBufferAttribute(geometry.getAttribute("position"), range.start);
      expect(at.distanceTo(frames[hand].origin)).toBeLessThan(0.3);
    }
  });

  it("raises an arm forward and sideways, and bends the elbow without parting it", () => {
    const hand = frames.right_hand.origin;
    const forward = limbMatrices(frames, { rightUp: Math.PI / 2 }).right_hand;
    const front = frames.torso.y.clone().negate();
    expect(hand.clone().applyMatrix4(forward).sub(hand).dot(front)).toBeGreaterThan(0.3);
    const side = limbMatrices(frames, { rightOut: Math.PI / 2 }).right_hand;
    expect(hand.clone().applyMatrix4(side).sub(hand).dot(frames.torso.x)).toBeLessThan(-0.3);
    const bent = limbMatrices(frames, { rightUp: 0.7, rightBend: 1.2 });
    const elbow = frameEnd(frames.right_forearm);
    expect(elbow.clone().applyMatrix4(bent.right_upper_arm).distanceTo(elbow.clone().applyMatrix4(bent.right_forearm))).toBeLessThan(0.02);
  });

  it("bows forward, not back", () => {
    const crown = frameEnd(frames.head);
    const bowed = crown.clone().applyMatrix4(limbMatrices(frames, MOTIONS.bow()).head);
    expect(bowed.sub(crown).dot(frames.torso.y.clone().negate())).toBeGreaterThan(0.2);
  });
});

describe("an action", () => {
  it("raises the hand and what it holds, then leaves the figure exactly as it was", () => {
    const { geometry, mesh, held, things } = person();
    const limbs = geometry.userData.limbs as LimbRange[];
    const rest = held.matrix.clone();
    const before = Array.from(geometry.getAttribute("position").array);
    const actions = new FigureActions();
    actions.begin(act("social", "wave"), things);
    expect(actions.step(1000)).toBe(true);
    expect(actions.step(1000 + EASE_MS * 2)).toBe(true);
    expect(highest(mesh.geometry, limbs, "right_hand")).toBeGreaterThan(highest(geometry, limbs, "right_hand") + 0.3);
    expect(held.matrix.equals(rest)).toBe(false);
    expect(Array.from(geometry.getAttribute("position").array)).toEqual(before);
    expect(actions.step(1000 + MOMENT_MS)).toBe(false);
    expect(mesh.geometry).toBe(geometry);
    expect(held.matrix.equals(rest)).toBe(true);
  });

  it("lasts as long as the game says, and goes on over a rebuilt scene only for someone still there", () => {
    const { geometry, mesh, things } = person();
    const actions = new FigureActions();
    actions.begin(act("work", "felling", 8), things);
    actions.step(0);
    actions.pause();
    expect(mesh.geometry).toBe(geometry);
    actions.resume(things, () => true);
    expect(actions.step(7900)).toBe(true);
    actions.pause();
    actions.resume(things, () => false);
    expect(actions.size).toBe(0);
    expect(mesh.geometry).toBe(geometry);
  });

  it("shows each kind, and something plain for one it does not know", () => {
    expect([act("social", "bow"), act("ability", ""), act("craft", "stir"), act("work", "ground_mining"), act("work", "crop_harvest"), act("social", "zorch"), act("later", "x")].map(motionFor))
      .toEqual(["bow", "cast", "hands", "swing", "reach", "slight", "slight"]);
  });
});
