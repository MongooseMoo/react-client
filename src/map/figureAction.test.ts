import { framedParams } from "./mooFrames.fixture";
import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { TEST_CHARACTERS } from "../avatar/characters.fixture";
import type { ActionMotion, RoomAction } from "../gmcp/Room";
import { figureFrames, frameEnd } from "./bodyFrames";
import { EASE_MS, FigureActions, limbMatrices, MOMENT_MS } from "./figureAction";
import { partAt } from "./motion";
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
/** As the live game fitted them to a person 1.78 m tall (`$mw_body:motion_for`, 2026-12-25). */
const WAVE: ActionMotion = JSON.parse('{"period":0.5,"parts":[{"part":"right_hand","keys":[[0.0,[-0.409814994285714,-0.1068,1.85416666666667]],[0.5,[-0.587814994285714,-0.1068,1.81856666666667]]]}]}');
const SWING: ActionMotion = JSON.parse('{"period":1.4,"parts":[{"part":"right_hand","keys":[[0.0,[-0.0356,-0.4984,1.05066619047619]],[0.7,[-0.0356,-0.1424,1.90506619047619]]]},{"part":"left_hand","keys":[[0.0,[0.0356,-0.4272,1.10406619047619]],[0.7,[0.0356,-0.1068,1.85166619047619]]]},{"part":"torso","keys":[[0.0,[0.35,0.0,0.0]],[0.7,[0.0,0.0,0.0]]]}]}');
const still = (...parts: ActionMotion["parts"]): ActionMotion => ({ period: 0, parts });
const palm = (side: "right" | "left") => frames[`${side}_hand`].origin.clone().add(frameEnd(frames[`${side}_hand`])).multiplyScalar(0.5);
const act = (name: string, motion?: ActionMotion, seconds = 0): RoomAction => ({ num: 1, room_lifetime: "r", id: "#1", lifetime: "p", action: "social", name, seconds, motion });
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

  it("puts the middle of each hand where the game says, all through a movement, with no joint parted", () => {
    for (const motion of [WAVE, { ...SWING, parts: SWING.parts.filter((part) => part.part !== "torso") }]) {
      for (const t of [0, 0.1, 0.25, 0.6, 0.98, 1.3]) {
        const at = limbMatrices(frames, [{ motion, t, ease: 1 }]);
        for (const { part, keys } of motion.parts) {
          const side = part === "right_hand" ? "right" : "left";
          const [x, y, z] = partAt(keys, motion.period, t);
          expect(palm(side).applyMatrix4(at[`${side}_hand`]).distanceTo(new THREE.Vector3(-x, -y, z))).toBeLessThan(0.02);
          const elbow = frames[`${side}_upper_arm`].origin;
          expect(elbow.clone().applyMatrix4(at[`${side}_upper_arm`]).distanceTo(elbow.clone().applyMatrix4(at[`${side}_forearm`]))).toBeLessThan(1e-6);
          const shoulder = frameEnd(frames[`${side}_upper_arm`]);
          expect(shoulder.clone().applyMatrix4(at[`${side}_upper_arm`]).distanceTo(shoulder)).toBeLessThan(1e-6);
        }
      }
    }
  });

  it("reaches toward a place beyond the arm without stretching", () => {
    const at = limbMatrices(frames, [{ motion: still({ part: "right_hand", keys: [[0, [-0.2, -9, 1.4]]] }), t: 0, ease: 1 }]);
    const hand = palm("right").applyMatrix4(at.right_hand);
    const shoulder = frameEnd(frames.right_upper_arm);
    const arm = shoulder.distanceTo(frames.right_upper_arm.origin) + frames.right_upper_arm.origin.distanceTo(palm("right"));
    expect(hand.distanceTo(shoulder)).toBeCloseTo(arm, 2);
    expect(hand.y).toBeGreaterThan(shoulder.y + 0.5);
  });

  it("bows forward and turns the head to the wearer's left", () => {
    const crown = frameEnd(frames.head);
    const front = frames.torso.y.clone().negate();
    const bowed = crown.clone().applyMatrix4(limbMatrices(frames, [{ motion: still({ part: "torso", keys: [[0, [0.8, 0, 0]]] }), t: 0, ease: 1 }]).head);
    expect(bowed.sub(crown).dot(front)).toBeGreaterThan(0.2);
    const nose = frames.head.origin.clone().addScaledVector(front, 0.1);
    const looked = (key: [number, number, number]) => limbMatrices(frames, [{ motion: still({ part: "head", keys: [[0, key]] }), t: 0, ease: 1 }]).head;
    expect(nose.clone().applyMatrix4(looked([0, 0.5, 0])).sub(nose).dot(frames.torso.x)).toBeGreaterThan(0.03);
    expect(crown.clone().applyMatrix4(looked([0, 0, 0.5])).sub(crown).dot(frames.torso.x)).toBeGreaterThan(0.05);
  });

  it("goes from key to key and round again", () => {
    const keys = SWING.parts[0].keys;
    expect(partAt(keys, 1.4, 0)).toEqual(keys[0][1]);
    expect(partAt(keys, 1.4, 0.98)[2]).toBeCloseTo(keys[1][1][2], 6);
    expect(partAt(keys, 1.4, 1.4 * 0.85)[2]).toBeCloseTo((keys[0][1][2] + keys[1][1][2]) / 2, 6);
  });
});

describe("an action", () => {
  it("raises the hand and what it holds, then leaves the figure exactly as it was", () => {
    const { geometry, mesh, held, things } = person();
    const limbs = geometry.userData.limbs as LimbRange[];
    const rest = held.matrix.clone();
    const before = Array.from(geometry.getAttribute("position").array);
    const actions = new FigureActions();
    actions.begin(act("wave", WAVE), things);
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
    actions.begin(act("felling", SWING, 8), things);
    actions.step(0);
    actions.pause();
    expect(mesh.geometry).toBe(geometry);
    actions.resume(things, () => "put");
    expect(actions.step(7900)).toBe(true);
    actions.pause();
    actions.resume(things, () => "gone");
    expect(actions.size).toBe(0);
    expect(mesh.geometry).toBe(geometry);
  });

  it("never guesses a movement from a word, and leaves what is going on alone", () => {
    const { geometry, mesh, things } = person();
    const actions = new FigureActions();
    actions.begin(act("wave"), things);
    expect(actions.size).toBe(0);
    expect(mesh.geometry).toBe(geometry);
    actions.begin(act("felling", SWING, 8), things);
    actions.begin(act("smile"), things);
    expect(actions.size).toBe(1);
  });

  it("leaves a part it does not know at rest", () => {
    const at = limbMatrices(frames, [{ motion: still({ part: "tail", keys: [[0, [1, 1, 1]]] }), t: 0, ease: 1 }]);
    expect(at.right_hand.equals(new THREE.Matrix4())).toBe(true);
  });
});
