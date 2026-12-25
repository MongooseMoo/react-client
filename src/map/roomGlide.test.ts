import * as THREE from "three";
import { describe, expect, it } from "vitest";
import type { LayoutPose, RoomLayout } from "../gmcp/Room";
import { placeFramed } from "./mooFrames.fixture";
import { drawnPoses, GLIDE_FARTHEST_M, glideBodies } from "./roomGlide";
import { buildRoomScene, disposeRoomScene, updateRoomBodies } from "./roomScene";

const person = (x: number, yaw = 0, lifetime = "life"): RoomLayout => ({
  num: 1, size: [10, 10, 3], exits: [], things: [{
    id: "#p", name: "Ann", kind: "person", lifetime, fixed: false, mounted: false,
    shapes: [{ box: [[x - 0.2, x + 0.2], [-0.15, 0.15], [0, 1.8]] }],
    pose: { centre_m: [x, 0, 0.9], dimensions_m: [0.4, 0.3, 1.8], body_quaternion: [Math.cos(yaw / 2), 0, 0, Math.sin(yaw / 2)],
      box: true, figure_height_m: 1.8, posture: "standing" } as LayoutPose,
  }],
} as RoomLayout);

function walk(from: RoomLayout, to: RoomLayout) {
  const before = placeFramed(from);
  const after = placeFramed(to);
  const room = buildRoomScene({ layout: from, placed: before, youId: "" });
  expect(updateRoomBodies(room, before, after)).toBe(true);
  const label = () => room.labelPoints.get("#p")?.[0].x ?? Number.NaN;
  return { room, before, after, label };
}

describe("glideBodies", () => {
  it("walks a person from where they were drawn to where the game has them, label and all", () => {
    const { room, before, after, label } = walk(person(0), person(1));
    const moved = new THREE.Matrix4();
    const glide = glideBodies(room, drawnPoses(before), after, { moved: (_id, delta) => moved.premultiply(delta) });
    expect(label()).toBeCloseTo(0);
    expect(glide?.step(1000)).toBe(true);
    // A metre at 2 m/s takes 500 ms.
    expect(glide?.step(1250)).toBe(true);
    expect(label()).toBeCloseTo(0.5);
    expect(glide?.step(1500)).toBe(false);
    expect(label()).toBeCloseTo(1);
    // What is drawn over the person ends where it was placed.
    expect(new THREE.Vector3().applyMatrix4(moved).length()).toBeCloseTo(0);
    disposeRoomScene(room);
  });

  it("goes on from where the person is drawn when the next step comes early", () => {
    const { room, before, after, label } = walk(person(0), person(1));
    const glide = glideBodies(room, drawnPoses(before), after);
    glide?.step(0);
    glide?.step(250);
    const drawn = glide?.land();
    expect(label()).toBeCloseTo(1);
    const next = placeFramed(person(2));
    expect(updateRoomBodies(room, after, next)).toBe(true);
    const on = glideBodies(room, drawnPoses(after, drawn), next);
    expect(label()).toBeCloseTo(0.5);
    on?.step(300);
    expect(on?.step(900)).toBe(false);
    expect(label()).toBeCloseTo(2);
    disposeRoomScene(room);
  });

  it("turns a person on the spot the short way round", () => {
    const { room, before, after } = walk(person(0), person(0, Math.PI / 2));
    const facing = () => new THREE.Vector3(1, 0, 0).transformDirection(room.things.get("#p")?.matrixWorld ?? new THREE.Matrix4());
    const end = facing();
    const glide = glideBodies(room, drawnPoses(before), after);
    expect(facing().angleTo(end)).toBeCloseTo(Math.PI / 2);
    glide?.step(0);
    glide?.step(75);
    expect(facing().angleTo(end)).toBeCloseTo(Math.PI / 4);
    expect(glide?.step(150)).toBe(false);
    expect(facing().angleTo(end)).toBeCloseTo(0);
    disposeRoomScene(room);
  });

  it("draws a teleport, another lifetime and an unmoved person where they are at once", () => {
    const far = walk(person(0), person(GLIDE_FARTHEST_M + 0.5));
    expect(glideBodies(far.room, drawnPoses(far.before), far.after)).toBeNull();
    expect(far.label()).toBeCloseTo(GLIDE_FARTHEST_M + 0.5);
    const other = placeFramed(person(1, 0, "another"));
    expect(glideBodies(far.room, drawnPoses(far.before), other)).toBeNull();
    expect(glideBodies(far.room, drawnPoses(far.after), far.after)).toBeNull();
    disposeRoomScene(far.room);
  });
});
