import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { figureParams } from "../avatar/figure";
import type { ActionMotion, LayoutFormPart, RoomAction } from "../gmcp/Room";
import { figureFrames, frameEnd, sentFrames } from "./bodyFrames";
import { EASE_MS, FigureActions, limbMatrices, MOMENT_MS } from "./figureAction";
import { figureGeometry } from "./figureMesh";
import SAMPLE from "./gaits.moo.sample.json";

/**
 * Gaits as the live game fitted them to a person 1.75 m tall in the posture each is for (`$mw_body:motion_for` of
 * `:gait_for`, with `frame_parts` of `frames_of`, 2026-12-25): a walk of 0.74 m steps every 0.528 s, a run of 1.07 m
 * every 0.36 s, and the rest.
 */
const GAITS = SAMPLE as unknown as Record<string, { frames: LayoutFormPart[]; motion: ActionMotion }>;

function person(name: string) {
  const posture = name === "crawl" || name === "prone" ? "reclining" : name === "scoot" ? "sitting" : "standing";
  const params = figureParams({ build: "average", posture }, { height: 1.75, frames: sentFrames(GAITS[name].frames, 0, 1.75, posture) });
  const frames = figureFrames(params);
  if (!frames) throw new Error(`no frames for ${name}`);
  const mesh = new THREE.Mesh(figureGeometry(params));
  mesh.userData.frames = frames;
  const group = new THREE.Group();
  group.add(mesh);
  return { frames, params, mesh, motion: GAITS[name].motion, things: new Map<string, THREE.Object3D>([["#1", group]]) };
}
const travel = (motion?: ActionMotion, seconds = 0): RoomAction => ({ num: 1, room_lifetime: "r", id: "#1", lifetime: "p", action: "travel", name: motion ? "walk" : "", seconds, motion });

describe("a gait", () => {
  it("keeps a planted foot where it is on the ground, and lands it as the step is heard", () => {
    const { frames, motion } = person("walk");
    const step = 0.74;
    const speed = step / (motion.period / 2);
    const ankle = (side: "right" | "left", t: number) => frames[`${side}_shin`].origin.clone().applyMatrix4(limbMatrices(frames, [{ motion, t, ease: 1 }])[`${side}_foot`]);
    const landed = ankle("right", 0).y;
    expect(landed).toBeCloseTo(step / 2, 1);
    for (let share = 0; share <= 0.5; share += 0.05) {
      const t = share * motion.period;
      expect(Math.abs(ankle("right", t).y + speed * t - landed)).toBeLessThan(0.03);
      // At its longest reach the heel or the toe is 2 cm off: the hips do not sink the whole way, or the walker would bob.
      expect(ankle("right", t).z).toBeLessThan(frames.right_shin.origin.z + 0.022);
      expect(ankle("left", t + motion.period / 2).y).toBeCloseTo(ankle("right", t).y, 2);
    }
    // The walker stood still for half a step before the first was heard.
    expect((1 - (motion.start as number)) * motion.period).toBeCloseTo(0.264, 3);
  });

  it("bends the legs in every gait without parting a joint", () => {
    for (const name of Object.keys(GAITS)) {
      const { frames, motion } = person(name);
      for (let i = 0; i < 24; i++) {
        const at = limbMatrices(frames, [{ motion, t: (i / 24) * motion.period, ease: 1 }]);
        for (const side of ["right", "left"] as const) {
          for (const [joint, a, b] of [
            [frameEnd(frames[`${side}_thigh`]), "still", `${side}_thigh`],
            [frames[`${side}_thigh`].origin, `${side}_thigh`, `${side}_shin`],
            [frames[`${side}_shin`].origin, `${side}_shin`, `${side}_foot`],
            [frameEnd(frames[`${side}_upper_arm`]), "trunk", `${side}_upper_arm`],
          ] as const) {
            expect(joint.clone().applyMatrix4(at[a as "still"]).distanceTo(joint.clone().applyMatrix4(at[b as "still"])), `${name} ${b}`).toBeLessThan(1e-6);
          }
        }
      }
    }
  });

  it("goes on under a gesture and over a changed scene, and stops with the journey", () => {
    const { frames, motion, mesh, things } = person("walk");
    const rest = mesh.geometry;
    const actions = new FigureActions();
    actions.begin(travel(motion, 60), things);
    actions.step(0);
    actions.pause();
    actions.resume(things, () => "moved");
    expect(actions.step(1000)).toBe(true);
    const high: ActionMotion = { period: 0, parts: [{ part: "right_hand", keys: [[0, [-0.4, -0.1, 1.8]]] }] };
    actions.begin({ ...travel(high), action: "social", name: "wave" }, things);
    actions.step(1000);
    actions.step(1000 + EASE_MS);
    const both = limbMatrices(frames, [{ motion, t: 0.3, ease: 1 }, { motion: high, t: 0, ease: 1 }]);
    expect(both.right_foot.equals(limbMatrices(frames, [{ motion, t: 0.3, ease: 1 }]).right_foot)).toBe(true);
    expect(new THREE.Vector3().setFromMatrixPosition(both.right_hand).z).not.toBeCloseTo(0, 1);
    expect(actions.step(1000 + MOMENT_MS)).toBe(true);
    expect(mesh.geometry).not.toBe(rest);
    actions.begin(travel(), things);
    expect(actions.step(3000)).toBe(true);
    expect(actions.step(3000 + EASE_MS)).toBe(false);
    expect(mesh.geometry).toBe(rest);
  });

  it("comes to rest by itself when the journey's time is up and no end is told", () => {
    const { motion, things } = person("walk");
    const actions = new FigureActions();
    actions.begin(travel(motion, 2), things);
    expect(actions.step(0)).toBe(true);
    expect(actions.step(2000)).toBe(true);
    expect(actions.step(2000 + EASE_MS)).toBe(false);
  });
});

describe("somebody on their front or on all fours", () => {
  it("is drawn back up, each part where the game has it", () => {
    for (const name of ["crawl", "prone"]) {
      const { frames, params, mesh } = person(name);
      for (const part of GAITS[name].frames) {
        const f = frames[part.role as "head"];
        const middle = f.origin.clone().addScaledVector(f.z, f.size.z / 2);
        expect(middle.distanceTo(new THREE.Vector3(-part.center[0], -part.center[1], part.center[2]))).toBeLessThan(1e-5);
      }
      const box = new THREE.Box3().setFromObject(mesh);
      expect(box.min.z).toBeGreaterThan(-0.02);
      expect(box.max.z).toBeLessThan(name === "crawl" ? 0.75 : 0.4);
      expect(params.top).toBeCloseTo(name === "crawl" ? 0.5875 : 0.2975, 3);
    }
  });
});
