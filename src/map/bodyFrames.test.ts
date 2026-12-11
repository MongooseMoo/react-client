import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { PLAN_CHARACTERS } from "../avatar/bodyPlans.fixture";
import { figureParams } from "../avatar/figure";
import { FRAME_NAMES, type LayoutFormPart } from "../gmcp/Room";
import { type BodyFrames, figureFrames, frameEnd, frameMatrix, reclineMatrix, sentFrames } from "./bodyFrames";
import WIRE from "./bodyFrames.wire.sample.json";
import { figureGeometry, figureParts } from "./figureMesh";
import { framedParams, mooParts } from "./mooFrames.fixture";

const POSTURES = ["standing", "sitting", "reclining"] as const;
const person = (posture: (typeof POSTURES)[number], build = "average", height = 1.75) => framedParams({ posture, build }, { height });
const close = (a: THREE.Vector3, b: THREE.Vector3, within = 1e-6) => expect(a.distanceTo(b)).toBeLessThan(within);

describe("body frames", () => {
  it("gives every frame the wire names, with unit axes square to each other: x the wearer's left, y back, z along", () => {
    for (const posture of POSTURES) {
      const frames = figureFrames(person(posture)) ?? {};
      expect(Object.keys(frames).sort()).toEqual([...FRAME_NAMES].sort());
      for (const [name, f] of Object.entries(frames)) {
        for (const a of [f.x, f.y, f.z]) expect(a.length(), name).toBeCloseTo(1, 5);
        expect(f.x.dot(f.y), name).toBeCloseTo(0, 5);
        expect(f.x.dot(f.z), name).toBeCloseTo(0, 5);
        close(f.y, f.z.clone().cross(f.x), 1e-5);
        expect(f.size.toArray().every((n) => n > 0), name).toBe(true);
      }
    }
    // Standing, the figure faces +y in its own frame: back is -y, the wearer's left is -x.
    const f = figureFrames(person("standing")) as BodyFrames;
    close(f.torso.y, new THREE.Vector3(0, -1, 0));
    close(f.torso.x, new THREE.Vector3(-1, 0, 0));
    expect(f.left_hand.origin.x).toBeLessThan(0);
  });

  it("reads the sent frames joined at the joints: the knee, elbow and wrist each one point, for every build, height and posture", () => {
    for (const posture of ["standing", "sitting"] as const) {
      for (const build of ["slender", "average", "stocky"]) {
        for (const height of [1.5, 1.75, 2.0]) {
          const f = person(posture, build, height).frames as BodyFrames;
          for (const name of ["left", "right"] as const) {
            close(f[`${name}_thigh`].origin, frameEnd(f[`${name}_shin`]), 1e-5);
            close(f[`${name}_upper_arm`].origin, frameEnd(f[`${name}_forearm`]), 1e-5);
            close(frameEnd(f[`${name}_hand`]), f[`${name}_forearm`].origin, 1e-5);
          }
          close(frameEnd(f.waist), f.torso.origin, 1e-5);
          // The crown is the figure's top.
          expect(frameEnd(f.head).z).toBeCloseTo(person(posture, build, height).top, 4);
        }
      }
    }
  });

  it("draws each limb between its frame's ends: the arm bent at the elbow, the standing leg at the knee", () => {
    for (const posture of ["standing", "sitting"] as const) {
      const p = person(posture);
      const f = p.frames as BodyFrames;
      const parts = figureParts(p);
      const box = (name: string) => parts.filter((x) => x.name === name).map((x) => new THREE.Box3().setFromBufferAttribute(x.geometry.getAttribute("position") as THREE.BufferAttribute));
      // Each side's forearm reaches the wrist (its lower end, rounded by the forearm's own radius, half its frame's
      // width) and stops at the elbow; the upper arm, rounded by its own, reaches the shoulder.
      for (const [i, name] of [[0, "left"], [1, "right"]] as const) {
        const fore = box("forearm")[i];
        const foreR = f[`${name}_forearm`].size.x / 2;
        const upperR = f[`${name}_upper_arm`].size.x / 2;
        const wrist = f[`${name}_forearm`].origin;
        expect(fore.min.z).toBeCloseTo(wrist.z - foreR, 2);
        const elbow = f[`${name}_upper_arm`].origin;
        expect(fore.max.z).toBeGreaterThanOrEqual(elbow.z - 1e-5);
        expect(fore.max.z).toBeLessThan(elbow.z + foreR * 0.2);
        expect(box("upper arm")[i].max.z).toBeCloseTo(frameEnd(f[`${name}_upper_arm`]).z + upperR, 2);
        expect(box("shin")[i].min.z).toBeCloseTo(f[`${name}_shin`].origin.z - f[`${name}_shin`].size.x / 2, 2);
      }
    }
  });

  it("draws every segment as wide and deep as the frame the MOO sends for it, for every build", () => {
    for (const build of ["thin", "average", "muscular", "pudgy"]) {
      const p = framedParams({ build }, { height: 1.75 });
      const f = p.frames as BodyFrames;
      const parts = figureParts(p);
      // A part's extent across and front to back (the figure's x and y), and up (z).
      const size = (name: string, i = 0) => new THREE.Box3().setFromBufferAttribute(parts.filter((x) => x.name === name)[i].geometry.getAttribute("position") as THREE.BufferAttribute).getSize(new THREE.Vector3());
      const across = (name: string, frame: keyof BodyFrames, i = 0) => {
        const got = size(name, i);
        const want = f[frame].size;
        // Within the facets' shortfall from a true circle (20 sides: under 2%).
        expect(got.x / want.x, `${build} ${name} width`).toBeGreaterThan(0.97);
        expect(got.x / want.x, `${build} ${name} width`).toBeLessThan(1.001);
        expect(got.y / want.y, `${build} ${name} depth`).toBeGreaterThan(0.97);
        expect(got.y / want.y, `${build} ${name} depth`).toBeLessThan(1.001);
      };
      across("hips", "waist");
      across("torso", "torso");
      across("neck", "neck");
      // Hands fill their frames (hanging straight, a hand frame's axes are the figure's, turned half round).
      across("hand", "left_hand", 0);
      across("hand", "right_hand", 1);
      for (const [i, side] of [[0, "left"], [1, "right"]] as const) {
        expect(size("foot", i).toArray(), `${build} ${side} foot`).toEqual(f[`${side}_foot`].size.toArray().map((n) => expect.closeTo(n, 6)));
        // Each limb segment as thick as its own frame (within its ten facets' shortfall from a circle, cos 18 degrees).
        for (const [name, frame] of [["upper arm", `${side}_upper_arm`], ["forearm", `${side}_forearm`], ["thigh", `${side}_thigh`], ["shin", `${side}_shin`]] as const) {
          const ratio = size(name, i).y / f[frame].size.y;
          expect(ratio, `${build} ${side} ${name}`).toBeGreaterThan(0.95);
          expect(ratio, `${build} ${side} ${name}`).toBeLessThan(1.001);
        }
      }
      // The head as wide, deep and tall as its frame.
      const head = size("head");
      expect(head.x / f.head.size.x, `${build} head width`).toBeGreaterThan(0.97);
      expect(head.y / f.head.size.y, `${build} head depth`).toBeGreaterThan(0.97);
      expect(head.z / f.head.size.z, `${build} head height`).toBeGreaterThan(0.97);
      for (const [k, n] of [[head.x, f.head.size.x], [head.y, f.head.size.y], [head.z, f.head.size.z]]) expect(k, build).toBeLessThan(n * 1.001);
    }
  });

  it("reads a lying body's frames back to the standing ones, and lays them down by the one matrix the figure is laid down with", () => {
    const standing = person("standing");
    const p = person("reclining");
    for (const name of FRAME_NAMES) {
      close((p.frames as BodyFrames)[name].origin, (standing.frames as BodyFrames)[name].origin, 1e-5);
      close((p.frames as BodyFrames)[name].z, (standing.frames as BodyFrames)[name].z, 1e-5);
    }
    const lying = figureFrames(p) as BodyFrames;
    const m = reclineMatrix(p);
    for (const name of FRAME_NAMES) close(lying[name].origin, (p.frames as BodyFrames)[name].origin.clone().applyMatrix4(m));
    // The head lies toward -y, face up; the figure's drawn top of the head is where the head frame ends (its faceted
    // ball a few millimetres inside the round it is cut from). Nothing lies below the floor.
    expect(frameEnd(lying.head).y).toBeLessThan(lying.left_foot.origin.y);
    close(lying.head.y, new THREE.Vector3(0, 0, -1), 1e-5);
    const g = figureGeometry(p);
    expect((g.boundingBox as THREE.Box3).min.y).toBeCloseTo(frameEnd(lying.head).y, 2);
    expect((g.boundingBox as THREE.Box3).min.z).toBeGreaterThan(-0.01);
  });

  it("follows a humanoid plan's hunch, droop and digitigrade legs as sent, and gives an animal none", () => {
    for (const ch of PLAN_CHARACTERS) {
      const p = framedParams(ch.appearance, { height: ch.height });
      const f = figureFrames(p);
      if (p.plan.kind === "human") continue;
      if (p.plan.kind !== "humanoid") {
        expect(f, ch.name).toBeUndefined();
        continue;
      }
      expect(f, ch.name).toBeDefined();
      if (!f) continue;
      // A hunched plan leans its torso forward (+y in the figure's own frame) from the hips.
      if (p.plan.hunch > 0) expect(frameEnd(f.torso).y, ch.name).toBeGreaterThan(f.torso.origin.y);
      for (const name of ["left", "right"] as const) close(f[`${name}_thigh`].origin, frameEnd(f[`${name}_shin`]), 1e-5);
    }
  });

  it("maps frame units onto the frame: (0, 0, 0) its lower end, t = 1 its upper end, u = 0.5 half its width to the wearer's left", () => {
    const f = (figureFrames(person("standing")) as BodyFrames).left_forearm;
    const m = frameMatrix(f);
    close(new THREE.Vector3(0, 0, 0).applyMatrix4(m), f.origin);
    close(new THREE.Vector3(0, 0, 1).applyMatrix4(m), frameEnd(f));
    close(new THREE.Vector3(0.5, 0, 0).applyMatrix4(m), f.origin.clone().addScaledVector(f.x, f.size.x / 2));
    close(new THREE.Vector3(0, -0.5, 0.5).applyMatrix4(m), f.origin.clone().addScaledVector(f.y, -f.size.y / 2).addScaledVector(f.z, f.size.z / 2));
    // The wearer's left is the figure's -x.
    expect(new THREE.Vector3(0.5, 0, 0).applyMatrix4(m).x).toBeLessThan(f.origin.x);
  });

  it("draws a human or humanoid figure sent no frames as the plain placeholder", () => {
    for (const appearance of [{ build: "average" }, { body_plan: "werewolf" }]) {
      const g = figureGeometry(figureParams(appearance, { height: 1.75, footprint: { width: 0.5, depth: 0.5 } }));
      const box = g.boundingBox as THREE.Box3;
      expect(box.max.z).toBeCloseTo(1.75, 2);
      expect(box.max.x - box.min.x).toBeLessThanOrEqual(0.5);
    }
  });
});

describe("sent body frames", () => {
  it("reads a live person's body form (Room.Layout from the game, 1.83 m average) as the frames the game's table gives that figure", () => {
    for (const posture of POSTURES) {
      const sent = WIRE.by_posture[posture];
      const read = sentFrames(sent.parts as LayoutFormPart[], sent.box[2], WIRE.figure_height_m, posture);
      expect(read, posture).toBeDefined();
      const table = framedParams({ ...WIRE.appearance, posture }, { height: WIRE.figure_height_m });
      for (const name of FRAME_NAMES) {
        const a = (read as { frames: BodyFrames }).frames[name];
        const b = (table.frames as BodyFrames)[name];
        for (const k of ["origin", "x", "y", "z", "size"] as const) {
          expect(a[k].distanceTo(b[k]), `${posture} ${name} ${k}: ${a[k].toArray()} vs ${b[k].toArray()}`).toBeLessThan(1e-3);
        }
      }
      if (posture === "reclining") expect(read?.reclineLift).toBeCloseTo(table.reclineLift as number, 3);
    }
  });

  it("reads a stand's frames, roles the frames' own names", () => {
    const parts = mooParts(figureParams({ build: "average" }, { height: 1.75 }), 1.75) as LayoutFormPart[];
    expect(parts.map((p) => p.role).sort()).toEqual([...FRAME_NAMES].sort());
    expect(sentFrames(parts, 1.75, 1.75, "standing")).toBeDefined();
  });

  it("reads nothing unless every frame is sent", () => {
    const parts = WIRE.by_posture.standing.parts.filter((p) => p.role !== "neck") as LayoutFormPart[];
    expect(sentFrames(parts, 1.83, 1.83, "standing")).toBeUndefined();
    expect(sentFrames(undefined, 1.83, 1.83, "standing")).toBeUndefined();
  });
});
