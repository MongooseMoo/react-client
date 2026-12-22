import { describe, expect, it } from "vitest";
import type { LayoutThing, RoomLayout } from "../gmcp/Room";
import { doorwayOutline, placeFrom, placeWords, pointAt, POINTER_STEP, type Standing, thingOutlines, turnWords, wallAt, wrap } from "./pointing";
import { livingRoomLayout } from "./roomLayout.fixture";

const box = (name: string, x: [number, number], y: [number, number], kind: LayoutThing["kind"] = "object"): LayoutThing =>
  ({ id: name, name, kind, fixed: false, mounted: false, shapes: [{ box: [x, y, [0, 1]] }] });

const layout: RoomLayout = {
  num: 1, size: [6, 6, 3],
  exits: [{ name: "north", to: 2, at: [2, 3, 0], width: 1 }, { name: "up", to: 3, at: [-2, 0, 3], width: 1, facing: [0, 0, 1] }],
  things: [box("chair", [-0.3, 0.3], [1, 1.5]), box("shelf", [-0.5, 0.5], [2.5, 3]), box("Pat", [1.5, 1.9], [-0.2, 0.2], "person")],
};
const targets = [
  ...layout.things.map(thing => ({ name: thing.name, outlines: thingOutlines(thing) })),
  ...layout.exits.map(exit => ({ name: exit.name, outlines: [doorwayOutline(exit, layout)], vertical: exit.name === "up" })),
];
const facing = (heading: number, at: [number, number] = [0, 0]): Standing => ({ at, heading, height: 1.6 });
const pointed = (from: Standing, turn: number) => {
  const found = pointAt(from, turn, targets, layout);
  return found && [found.target.name, Math.round(found.place.distance * 10) / 10];
};

describe("pointing", () => {
  it("finds the first thing in the way, not what stands behind it", () => {
    expect(pointed(facing(0), 0)).toEqual(["chair", 1]);
    expect(pointed(facing(0, [0, 2]), 0)).toEqual(["shelf", 0.5]);
  });

  it("keeps left and right with the character as they turn", () => {
    expect(pointed(facing(0), 90)).toEqual(["Pat", 1.5]);
    expect(pointed(facing(180), -90)).toEqual(["Pat", 1.5]);
    expect(pointed(facing(90), 0)).toEqual(["Pat", 1.5]);
  });

  it("finds a doorway in its wall and passes the way up", () => {
    expect(pointed(facing(0, [2, 1]), 0)).toEqual(["north", 2]);
    expect(pointed(facing(0), -90)).toBeUndefined();
  });

  it("leaves the doorway just come through behind", () => {
    const door = { outlines: [doorwayOutline({ name: "north", to: 2, at: [0, 2.7, 0], width: 1 }, layout)] };
    const inside = facing(180, [0, 2.8]);
    expect(pointAt(inside, 0, [door], layout)).toBeUndefined();
    expect(pointAt(inside, 180, [door], layout)?.place.distance).toBeCloseTo(0.2);
  });

  it("passes what the character stands on", () => {
    expect(pointed(facing(0, [0, 1.2]), 0)).toEqual(["shelf", 1.3]);
  });

  it("misses nothing between two steps, however small", () => {
    const pin = box("pin", [0.3, 0.302], [1.9, 1.902]);
    const seen = Array.from({ length: 24 }, (_, i) => pointAt(facing(0), i * POINTER_STEP, [{ outlines: thingOutlines(pin) }], layout));
    expect(seen.filter(Boolean).length).toBeGreaterThan(0);
  });

  it("names the wall and how far it is", () => {
    const sides = [0, 90, 180, -90].map(turn => wallAt(facing(0, [1, 0]), turn, layout));
    expect(sides.map(wall => wall && [wall.side, wall.place.distance])).toEqual([["north", 3], ["east", 2], ["south", 3], ["west", 4]]);
  });

  it("follows a floor that is not a rectangle, whichever way its outline runs, and hides what is round the corner", () => {
    // An L: the north-east quarter is not floor.
    const outline: [number, number][] = [[-3, -3], [3, -3], [3, 0], [0, 0], [0, 3], [-3, 3]];
    for (const floor_outline of [outline, [...outline].reverse()]) {
      const room = { ...layout, floor_outline };
      const wall = wallAt(facing(0, [2, -2]), 0, room);
      expect([wall?.side, wall?.place.distance]).toEqual(["north", 2]);
      const hidden = [{ outlines: thingOutlines(box("lamp", [1.8, 2.2], [1.5, 2])) }];
      expect(pointAt(facing(0, [2, -2]), 0, hidden, room)).toBeUndefined();
      expect(pointAt(facing(0, [2, -2]), 0, hidden, layout)).toBeDefined();
    }
  });

  it("tells the place of a target from its nearest side and the way to its middle", () => {
    const place = (from: Standing, name: string) => placeWords(placeFrom(from, targets.find(t => t.name === name)?.outlines ?? []) as never);
    expect(place(facing(0), "chair")).toBe("1.0 m, ahead");
    expect(place(facing(180), "chair")).toBe("1.0 m, behind");
    expect(place(facing(45), "Pat")).toBe("1.5 m, 45 degrees right");
    expect(place(facing(0, [0, 1.2]), "chair")).toBe("here");
    expect(placeFrom(facing(0), [])).toBeUndefined();
  });

  it("places every thing in a real room's layout", () => {
    const room = livingRoomLayout();
    for (const thing of room.things) {
      const place = placeFrom(facing(0), thingOutlines(thing));
      expect(place && Number.isFinite(place.distance + place.turn), thing.name).toBe(true);
    }
  });

  it("says turns in words", () => {
    expect([0, 90, -90, 180, -30, 359, 200].map(turnWords)).toEqual(
      ["ahead", "right", "left", "behind", "30 degrees left", "ahead", "160 degrees left"]);
    expect([wrap(-180), wrap(375)]).toEqual([180, 15]);
  });
});

