import { describe, expect, it } from "vitest";

import type { LayoutFormPart, LayoutThing, RoomLayout } from "../gmcp/Room";
import { livingRoomLayout, sampleLayout, translateLayoutThing } from "./roomLayout.fixture";
import laundry from "./roomLayout.sample-1770.json";
import livingSample from "./roomLayout.sample-25828.json";
import {
  type Bounds,
  bodyFootprint,
  labelOrder,
  mainMaterial,
  nearestWall,
  partFootprints,
  posedPart,
  personLabel,
  thingForm,
  thingKind,
  describeDoorway,
  describeExit,
  describePlace,
  describeWhere,
  displayName,
  exitWall,
  layoutPersonNamed,
  layoutSummary,
  placeLabels,
  placeLabelsOver,
  placeThings,
  selectedFirst,
  shortLabel,
  scaleBarLength,
  shapeFootprint,
  toSvg,
} from "./roomLayout";

describe("room layout geometry", () => {
  it("projects turned intrinsic body corners instead of rotating world bounds again", () => {
    const thing: LayoutThing = { ...sampleLayout().things[0], pose: { centre_m: [1, 2, 1],
      dimensions_m: [2, 1, 2], body_quaternion: [Math.cos(Math.PI / 8), 0, 0, Math.sin(Math.PI / 8)], box: true } };
    const hull = bodyFootprint(thing);
    expect(hull).toHaveLength(4);
    if (!hull) throw new Error("missing native body footprint");
    const area = Math.abs(hull.reduce((sum, point, i) => {
      const next = hull[(i + 1) % hull.length];
      return sum + point[0] * next[1] - next[0] * point[1];
    }, 0)) / 2;
    expect(area).toBeCloseTo(2);
    expect(Math.max(...hull.map(p => p[0]))).toBeCloseTo(1 + 1.5 * Math.SQRT1_2);
    if (!thing.pose) throw new Error("missing native pose");
    expect(bodyFootprint({ ...thing, pose: { ...thing.pose, box: false } })).toBeUndefined();
  });
  it("sees each form part from above: an upright round part as its widest ellipse, others as their outline, highest last", () => {
    // Turned a quarter anticlockwise, standing at (1, 2).
    const thing: LayoutThing = { ...sampleLayout().things[0], pose: { centre_m: [1, 2, 0.5],
      dimensions_m: [1, 1, 1], body_quaternion: [Math.SQRT1_2, 0, 0, Math.SQRT1_2], box: true }, form_parts: [
      { shape: "box", center: [0, 0, 0.45], size: [1, 0.6, 0.1] },
      { shape: "lathe", center: [0.3, 0, 0], size: [0.2, 0.1, 0.8], profile: [[0.4, 0], [0.8, 0.5], [0.2, 1]] },
      { shape: "cylinder", center: [-0.3, 0, -0.1], size: [0.1, 0.1, 0.6], basis: [[0, 0, 1], [0, 1, 0], [-1, 0, 0]] },
    ] };
    const [lying, vase, top] = partFootprints(thing);
    expect(top.part.shape).toBe("box");
    expect(top.footprint.type).toBe("polygon");
    if (top.footprint.type !== "polygon") throw new Error("box seen as an ellipse");
    // The 1 x 0.6 m top, turned: 0.6 m east-west and 1 m north-south about (1, 2).
    expect(Math.max(...top.footprint.points.map(([x]) => x))).toBeCloseTo(1.3);
    expect(Math.max(...top.footprint.points.map(([, y]) => y))).toBeCloseTo(2.5);
    // The vase stands upright: its widest ring, r 0.8 of 0.1 m by 0.05 m, its x axis turned to north.
    expect(vase.footprint).toEqual({ type: "ellipse", cx: expect.closeTo(1), cy: expect.closeTo(2.3), rx: expect.closeTo(0.08),
      ry: expect.closeTo(0.04), angle: expect.closeTo(Math.PI / 2) });
    // The cylinder lies along the host's x (north once turned): an outline 0.6 m long and 0.1 m wide.
    expect(lying.footprint.type).toBe("polygon");
    if (lying.footprint.type !== "polygon") throw new Error("lying cylinder seen as an ellipse");
    const ys = lying.footprint.points.map(([, y]) => y), xs = lying.footprint.points.map(([x]) => x);
    expect(Math.max(...ys) - Math.min(...ys)).toBeCloseTo(0.6);
    expect(Math.max(...xs) - Math.min(...xs)).toBeCloseTo(0.1, 2);
    expect(partFootprints({ ...thing, form_parts: undefined })).toEqual([]);
  });
  it("poses a jointed part from its rest pose: a hinge turns it about its pivot, a slide moves it along its axis", () => {
    // A door leaf 0.8 m wide from x 0 to 0.8, hinged on its west edge, opened a quarter turn anticlockwise.
    const leaf: LayoutFormPart = { shape: "box", center: [0.4, 0, 1], size: [0.8, 0.04, 2],
      joint: { type: "hinge", axis: [0, 0, 1], origin: [0, 0, 0], range: [0, Math.PI / 2], position: Math.PI / 2 } };
    const open = posedPart(leaf);
    expect(open.center.map((n) => Number(n.toFixed(9)))).toEqual([0, 0.4, 1]);
    expect(open.basis[0].map((n) => Number(n.toFixed(9)))).toEqual([0, 1, 0]);
    expect(open.basis[2]).toEqual([0, 0, 1]);
    expect(posedPart(leaf, 0)).toEqual({ center: [0.4, 0, 1], basis: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] });
    const drawer: LayoutFormPart = { shape: "box", center: [0, 0, 0.5], size: [0.4, 0.5, 0.15],
      joint: { type: "slide", axis: [0, -1, 0], range: [0, 0.35], position: 0.3 } };
    expect(posedPart(drawer).center).toEqual([0, -0.3, 0.5]);
    // The Plan draws it pulled out.
    const desk: LayoutThing = { ...sampleLayout().things[0], pose: { centre_m: [0, 0, 0.5], dimensions_m: [1, 1, 1],
      body_quaternion: [1, 0, 0, 0], box: true }, form_parts: [drawer] };
    const [{ footprint }] = partFootprints(desk);
    if (footprint.type !== "polygon") throw new Error("drawer seen as an ellipse");
    expect(Math.min(...footprint.points.map(([, y]) => y))).toBeCloseTo(-0.55);
  });
  it("uses the supplied world shapes without an acoustic position", () => {
    const layout = laundry as unknown as RoomLayout;
    const [washer] = placeThings(layout);
    expect(washer.bounds).toEqual({ x0: -2.8, x1: -2.2, y0: 1.0, y1: 1.65, z0: 0, z1: 0.85 });
  });

  it("shows names without colour markup, and marks you", () => {
    expect(displayName({ id: "#5", name: "[red]oak table[normal]" }, "#99")).toBe("oak table");
    expect(displayName({ id: "#99", name: "[bold]Q" }, "#99")).toBe("Q (you)");
    expect(describeExit({ name: "[cyan]west[normal]", to: 1, at: [-2.7, 0, 0], width: 0.9 }, [6, 8, 3])).toBe(
      "west: 0.9 m doorway in the west wall, midway between the north and south walls",
    );
    // The same without the name, for beside the exit's own button.
    expect(describeDoorway({ name: "[cyan]west[normal]", to: 1, at: [-2.7, 0, 0], width: 0.9 }, [6, 8, 3])).toBe(
      "0.9 m doorway in the west wall, midway between the north and south walls",
    );
    expect(describeDoorway({ name: "hatch", to: 1, at: [0, 0, 0], width: 0.9 }, [6, 8, 3])).toBe(
      "not in a wall, midway between the north and south walls, midway between the east and west walls",
    );
  });

  it("reads boxes as rectangles and spheres as circles from above", () => {
    expect(shapeFootprint({ box: [[-0.5, 0.5], [0.2, 1.0], [0.0, 0.75]] })).toEqual({
      type: "rect",
      bounds: { x0: -0.5, x1: 0.5, y0: 0.2, y1: 1.0, z0: 0, z1: 0.75 },
    });
    const circle = shapeFootprint({ sphere: [[0.1, 0.4, 0.9], 0.15] });
    expect(circle.type).toBe("circle");
    expect(circle.bounds.x0).toBeCloseTo(-0.05);
    expect(circle.bounds.y1).toBeCloseTo(0.55);
  });

  it("puts north up: larger north is smaller SVG y, east stays right", () => {
    expect(toSvg(1, 2)).toEqual([1, -2]);
    const [, northY] = toSvg(0, 2.5);
    const [, southY] = toSvg(0, -2.5);
    expect(northY).toBeLessThan(southY);
  });

  it("reads a translated physical record without moving unrelated things", () => {
    const [table, q] = placeThings(translateLayoutThing(sampleLayout(), "#99", [-1.0, 2.0, 0]));
    expect(table.bounds).toEqual({ x0: -0.5, x1: 0.5, y0: 0.2, y1: 1.0, z0: 0, z1: 1.05 });
    expect(q.bounds.x0).toBeCloseTo(0.0);
    expect(q.bounds.x1).toBeCloseTo(0.4);
    expect(q.bounds.y0).toBeCloseTo(0.0);
    expect(q.bounds.y1).toBeCloseTo(0.4);
    expect(q.bounds.z0).toBeCloseTo(0);
  });

  it("describes the measured height and opening without guessing whether travel is allowed", () => {
    const layout = sampleLayout();
    const door = { ...layout.exits[0], height_m: 2.1, leaf: 1 as const };
    for (const [open_fraction, words] of [[0, "closed"], [0.35, "partly open (35%)"], [1, "open"]] as const) {
      expect(describeExit({ ...door, open_fraction }, layout.size)).toContain(`2.1 m high, ${words}`);
    }
    expect(describeExit({ ...door, leaf: 0, open_fraction: 0 }, layout.size)).not.toContain("closed");
  });

  it("finds the wall a doorway is in, and none for a point inside the room or in a corner", () => {
    const size = sampleLayout().size;
    expect(exitWall(sampleLayout().exits[0], size)).toBe("west");
    expect(exitWall({ name: "north", to: 1, at: [0, 2.565, 0], width: 1 }, size)).toBe("north");
    expect(exitWall({ name: "down", to: 1, at: [0, 0, 0], width: 1 }, size)).toBeNull();
    expect(exitWall({ name: "northeast", to: 1, at: [1.7145, 2.3085, 0], width: 1 }, size)).toBeNull();
  });

  it("reads the real laundry room payload (room 1770, 2026-11-14)", () => {
    const layout = laundry as unknown as RoomLayout;
    // Default doorways sit 5% of the room in from their wall ($spatial_utils:coords_for_edge).
    expect(layout.exits.map((exit) => exitWall(exit, layout.size))).toEqual(["south", "west"]);
    const placed = placeThings(layout);
    expect(placed).toHaveLength(12);
    expect(placed.some((p) => p.thing.id === "#39832")).toBe(false);
    expect(layoutSummary("Laundry", layout)).toBe(
      "Layout of Laundry: 6.0 m east to west, 8.0 m north to south, 3.0 m high; 2 exits, 0 people, 13 things.",
    );
    expect(describeExit(layout.exits[0], layout.size)).toBe(
      "south: 0.9 m doorway in the south wall, midway between the east and west walls",
    );
    const pump = placed.find((p) => p.thing.id === "#10211") as (typeof placed)[number];
    expect(describeWhere(pump.thing, pump.bounds, layout.size)).toBe("against the south wall, against the west wall");
    const puddle = layout.things.find((thing) => thing.shapes.length === 0) as LayoutThing;
    expect(describeWhere(puddle, undefined, layout.size)).toBe("no size or place given");
  });

  it("says where things are in plain words", () => {
    const size: [number, number, number] = [4, 6, 2.5];
    expect(describePlace({ x0: -1.9, x1: -1.0, y0: 0.5, y1: 1.8, z0: 0, z1: 1 }, size)).toBe(
      "1.2 m from the north wall, near the west wall",
    );
    expect(describePlace({ x0: -0.5, x1: 0.5, y0: -3, y1: -2, z0: 0, z1: 1 }, size)).toBe(
      "against the south wall, midway between the east and west walls",
    );
    const [table, q] = placeThings(sampleLayout());
    expect(describeWhere(q.thing, q.bounds, sampleLayout().size)).toBe("0.6 m from the south wall, 0.5 m from the east wall");
    expect(describeWhere(table.thing, table.bounds, sampleLayout().size)).toBe(
      "1.6 m from the north wall, midway between the east and west walls",
    );
    expect(describeExit(sampleLayout().exits[0], sampleLayout().size)).toBe(
      "west: 0.9 m doorway in the west wall, 1.3 m from the south wall",
    );
  });

  it("sums the room up for the picture's label", () => {
    const layout = sampleLayout();
    expect(layoutSummary("Le Salon", layout)).toBe(
      "Layout of Le Salon: 3.8 m east to west, 5.1 m north to south, 2.4 m high; 1 exit, 1 person, 1 thing.",
    );
  });

  it("picks a 1, 2 or 5 scale bar near a quarter of the width", () => {
    expect(scaleBarLength(3.81)).toBe(0.5);
    expect(scaleBarLength(10)).toBe(2);
    expect(scaleBarLength(40)).toBe(10);
  });

  it("keeps labels from overlapping", () => {
    const fontSize = 0.2;
    const labels = placeLabels(
      [
        { id: "a", text: "chair", x: 0, y: 0, rx: 0.2, ry: 0.2 },
        { id: "b", text: "chair", x: 0.05, y: 0, rx: 0.2, ry: 0.2 },
        { id: "c", text: "chair", x: 0, y: 0.05, rx: 0.2, ry: 0.2 },
      ],
      fontSize,
    );
    const boxes = labels.map((l) => ({ x0: l.x - 0.4, x1: l.x + 0.4, y0: l.y - 0.13, y1: l.y + 0.13 }));
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        expect(a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1).toBe(false);
      }
    }
    expect(labels[0]).toMatchObject({ x: 0, y: 0 });
  });

  describe("3D labels (placeLabelsOver)", () => {
    const gap = 3;
    // The drawn label: 12 px text at line-height 1.2. Widths are the bold text's as Chromium draws it
    // (about 0.48 em a character; the old estimate of 0.58 em made "Hale Brennick" 96 px instead of 75).
    const height = 14.4;
    const width = (text: string) => text.length * 5.77;
    const frame = { x0: 4, x1: 272, y0: 4, y1: 203 };
    type Asked = { id: string; text: string; x: number; top: number };
    const ask = (requests: Asked[]) => requests.map((r) => ({ ...r, width: width(r.text), height }));
    const boxOf = (l: { text: string; x: number; y: number }) => ({ x0: l.x - width(l.text) / 2, x1: l.x + width(l.text) / 2, y0: l.y - height / 2, y1: l.y + height / 2 });
    // Each shown label spans the middle of what it names, its bottom at least `gap` and at most two label heights above its top, none overlapping.
    const attached = (requests: Asked[], labels: ReturnType<typeof placeLabelsOver>) => {
      for (const label of labels) {
        const asked = requests.find((r) => r.id === label.id) as Asked;
        const box = boxOf(label);
        expect(box.x0, label.id).toBeLessThan(asked.x);
        expect(box.x1, label.id).toBeGreaterThan(asked.x);
        expect(asked.top - box.y1, label.id).toBeGreaterThanOrEqual(gap - 1e-9);
        expect(asked.top - box.y1, label.id).toBeLessThanOrEqual(2 * height + 1e-9);
      }
      for (let i = 0; i < labels.length; i++) {
        for (let j = i + 1; j < labels.length; j++) {
          const a = boxOf(labels[i]);
          const b = boxOf(labels[j]);
          // Side by side they keep 6 px apart, so two names never read as one.
          expect(a.x0 - 6 < b.x1 && b.x0 - 6 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1, `${labels[i].id} against ${labels[j].id}`).toBe(false);
        }
      }
    };

    it("keeps a lone label centred over what it names, its bottom the gap above the top", () => {
      const labels = placeLabelsOver(ask([{ id: "a", text: "Winxie Wink", x: 120, top: 100 }]), gap, frame);
      expect(labels).toEqual([{ id: "a", text: "Winxie Wink", x: 120, y: 100 - gap - height / 2 }]);
    });

    it("moves the second of two clashing labels only as far as it must, staying over its figure", () => {
      const requests = [
        { id: "a", text: "Generic Janet", x: 120, top: 100 },
        { id: "b", text: "deepsqueak", x: 135, top: 102 },
      ];
      const labels = placeLabelsOver(ask(requests), gap, frame);
      expect(labels.map((l) => l.id)).toEqual(["a", "b"]);
      attached(requests, labels);
      // Up by a label and the third of a line kept between stacked labels, to the next quarter-label step.
      expect(Math.hypot(labels[1].x - 135, labels[1].y - (102 - gap - height / 2))).toBeLessThanOrEqual(height * 1.5 + 1e-9);
    });

    it("keeps Your eyes' row of heads to the rule: each label over its own head, never above two label heights", () => {
      // At eye level every standing head is on nearly the same row (the harness's Your eyes among 24), so labels
      // climb and slide as far as allowed. The old placement let one rise to 2.6 label heights and slide off its figure.
      const names = ["Kit Sarne", "Lio Danner", "Mott Ansel", "Esme Tarrow", "Faro Quint", "Gwen Ashby", "Ines Corvald", "Hale Brennick", "Dov Lindqvist", "Cleo Marsh"];
      const requests = names.map((text, i) => ({ id: `#p${i}`, text, x: 20 + i * 25, top: 104 + (i % 3) }));
      const labels = placeLabelsOver(ask(requests), gap, frame);
      expect(labels.length).toBeGreaterThan(4);
      attached(requests, labels);
    });

    it("keeps every label of a crowd over its own figure, leaving out the ones with no room", () => {
      const names = ["Kit Sarne", "Lio Danner", "Mott Ansel", "Esme Tarrow", "Faro Quint", "Gwen Ashby", "Ines Corvald", "Hale Brennick (you)"];
      const requests = names.map((text, i) => ({ id: `#p${i}`, text, x: 60 + (i % 4) * 45, top: 100 + Math.floor(i / 4) * 12 }));
      const labels = placeLabelsOver(ask(requests), gap, frame);
      expect(labels.length).toBeGreaterThan(3);
      attached(requests, labels);
    });

    it("keeps labels off every head but their own person's, moving them by the same rule or leaving them out", () => {
      // A thing's label asked for right where another person's head is drawn: it rises clear of the head.
      const head = { id: "#p1", x0: 110, x1: 130, y0: 80, y1: 100 };
      const thing = placeLabelsOver(ask([{ id: "#rack", text: "a newspaper rack", x: 120, top: 104 }]), gap, frame, [head]);
      expect(thing).toHaveLength(1);
      const box = boxOf(thing[0]);
      expect(box.x0 < head.x1 && head.x0 < box.x1 && box.y0 < head.y1 && head.y0 < box.y1).toBe(false);
      // Its own head never pushes a person's label away: it sits just above it as asked.
      expect(placeLabelsOver(ask([{ id: "#p1", text: "Bram Okoro", x: 120, top: 80 }]), gap, frame, [head])).toEqual([
        { id: "#p1", text: "Bram Okoro", x: 120, y: 80 - gap - height / 2 },
      ]);
      // A face filling the picture's middle leaves no free spot within two label heights: the label is left out.
      const face = { id: "#p1", x0: 20, x1: 256, y0: 30, y1: 200 };
      expect(placeLabelsOver(ask([{ id: "#rack", text: "a newspaper rack", x: 120, top: 120 }]), gap, frame, [face])).toEqual([]);
    });

    it("never slides a person's label off their head: it rises or is left out", () => {
      // The live check after 8 notches: a 72 px label sat 35 px to the side of its 10 px head, only its last
      // letter over it, reading as the neighbour's. Here the label above is at the frame's top (no room to rise)
      // and a neighbour's label takes the space over the head.
      const head = { id: "#s1", x0: 91, x1: 101, y0: 24, y1: 36 };
      const requests = [
        { id: "#s3", text: "Tangra Moss", x: 140, top: 24 },
        { id: "#s1", text: "Orrin Vale Ash", x: 96, top: 24 },
      ];
      const asked = requests.map((r) => ({ ...r, width: r.id === "#s1" ? 72 : 60, height }));
      const labels = placeLabelsOver(asked, gap, frame, [head, { id: "#s3", x0: 135, x1: 145, y0: 24, y1: 36 }]);
      expect(labels.map((l) => l.id)).toEqual(["#s3"]);
      // With room to rise, it rises over its own head instead of sliding.
      const roomy = placeLabelsOver(asked.map((r) => ({ ...r, top: 60 })), gap, frame, [{ ...head, y0: 60, y1: 72 }]);
      const own = roomy.find((l) => l.id === "#s1");
      expect(own).toBeDefined();
      expect(own?.x).toBeGreaterThanOrEqual(head.x0);
      expect(own?.x).toBeLessThanOrEqual(head.x1);
      expect(own?.y).toBeLessThan(60 - gap - height / 2);
    });

    it("keeps a third of a line between labels stacked one above the other, so a crowded shelf shows fewer, readable names", () => {
      // The armoury's close view: fifteen weapons on one shelf, each asking for a label a few pixels from the last.
      const requests = Array.from({ length: 15 }, (_, i) => ({ id: `#w${i}`, text: `weapon ${i}`, x: 100 + i * 4, top: 120 + i * 3 }));
      const labels = placeLabelsOver(ask(requests), gap, frame);
      attached(requests, labels);
      expect(labels.length).toBeLessThan(requests.length);
      for (let i = 0; i < labels.length; i++) {
        for (let j = i + 1; j < labels.length; j++) {
          const a = boxOf(labels[i]);
          const b = boxOf(labels[j]);
          const across = a.x0 - 6 < b.x1 && b.x0 - 6 < a.x1;
          const lead = height / 3 - 1e-9;
          expect(across && a.y0 - lead < b.y1 && b.y0 - lead < a.y1, `${labels[i].id} against ${labels[j].id}`).toBe(false);
        }
      }
    });

    it("always shows the selected thing's label when it is placed first, however crowded", () => {
      const requests = Array.from({ length: 15 }, (_, i) => ({ id: `#w${i}`, text: `weapon ${i}`, x: 100 + i * 4, top: 120 + i * 3 }));
      const crowded = placeLabelsOver(ask(requests), gap, frame);
      const left = requests.find((r) => !crowded.some((l) => l.id === r.id));
      expect(left).toBeDefined();
      const chosen = placeLabelsOver(ask(selectedFirst(requests, left?.id)), gap, frame);
      expect(chosen[0]).toEqual({ id: left?.id, text: left?.text, x: left?.x, y: (left?.top ?? 0) - gap - height / 2 });
    });

    it("keeps a label at the picture's edge inside it and still over its figure, or leaves it out", () => {
      const requests = [{ id: "a", text: "Hale Brennick (you)", x: 266, top: 130 }];
      const labels = placeLabelsOver(ask(requests), gap, frame);
      expect(labels).toHaveLength(1);
      expect(boxOf(labels[0]).x1).toBeLessThanOrEqual(frame.x1);
      attached(requests, labels);
      // A figure at the very edge with a name too short to reach in over it from inside the frame: left out, not moved off it.
      expect(placeLabelsOver(ask([{ id: "b", text: "Kit Sarne", x: 2, top: 130 }]), gap, frame)).toEqual([]);
    });
  });

  it("moves the selected request to the front and leaves the order alone otherwise", () => {
    const requests = [{ id: "a" }, { id: "b" }, { id: "c" }];
    expect(selectedFirst(requests, "c").map((r) => r.id)).toEqual(["c", "a", "b"]);
    expect(selectedFirst(requests, "a")).toBe(requests);
    expect(selectedFirst(requests, null)).toBe(requests);
    expect(selectedFirst(requests, "#gone")).toBe(requests);
  });

  it("keeps a Plan label off a shelf its thing is not on: the long sword's name stays by its own rack", () => {
    // The Many Worlds Armoury's north wall (SVG units, y down): the Ammunition shelves x -10..-6, the Melee
    // forms rack x -6..-2, each 0.5 m deep; the long sword lies in the Melee rack's west end, 1.05 m long.
    const fontSize = 0.35;
    const ammo = { id: "#159969", x0: -10, x1: -6, y0: -7.25, y1: -6.75 };
    const melee = { id: "#159003", x0: -6, x1: -2, y0: -7.25, y1: -6.75 };
    const sword = { id: "#159078", x0: -5.89, x1: -4.84, y0: -7.21, y1: -7.03 };
    const below = { id: "#w", x0: -5.9, x1: -4.8, y0: -6.95, y1: -6.85 };
    const footprints = [ammo, melee, sword, below];
    const request = (f: typeof sword, text: string) => ({
      id: f.id, text, x: (f.x0 + f.x1) / 2, y: (f.y0 + f.y1) / 2, rx: (f.x1 - f.x0) / 2, ry: (f.y1 - f.y0) / 2, footprint: f,
    });
    const asked = [
      request(melee, "Melee forms rack…"),
      request(ammo, "Ammunition shelves…"),
      request(below, "steel two-handed sword"),
      request(sword, "steel long sword"),
    ];
    const room = { x0: -10.5, x1: 10.5, y0: -9.5, y1: 9.5 };
    const labels = placeLabels(asked, fontSize, room, [], footprints);
    const label = labels.find((l) => l.id === sword.id);
    expect(label).toBeDefined();
    const halfW = ("steel long sword".length * 0.58 * fontSize) / 2 + fontSize * 0.25;
    const halfH = fontSize * 0.7;
    const box = { x0: (label?.x ?? 0) - halfW, x1: (label?.x ?? 0) + halfW, y0: (label?.y ?? 0) - halfH, y1: (label?.y ?? 0) + halfH };
    // Not over the Ammunition shelves, and centred within the sword's own rack.
    expect(box.x1 <= ammo.x0 || box.x0 >= ammo.x1 || box.y1 <= ammo.y0 || box.y0 >= ammo.y1).toBe(true);
    expect(label?.x).toBeGreaterThan(melee.x0);
    expect(label?.x).toBeLessThan(melee.x1);
    // With the sword selected (placed first), each rack's own name stays nearer its own rack than the other.
    const chosen = placeLabels(selectedFirst(asked, sword.id), fontSize, room, [], footprints);
    expect(chosen[0].id).toBe(sword.id);
    const away = (l: { x: number; y: number }, f: typeof ammo) => Math.hypot(Math.max(f.x0 - l.x, 0, l.x - f.x1), Math.max(f.y0 - l.y, 0, l.y - f.y1));
    for (const [rack, other] of [[ammo, melee], [melee, ammo]]) {
      const own = chosen.find((l) => l.id === rack.id);
      if (own) expect(away(own, rack), rack.id).toBeLessThanOrEqual(away(own, other));
    }
  });

  it("labels a shelf against the wall whose name is wider than it, sliding the name back inside the room", () => {
    // The Ammunition shelves, 4 m wide against the west wall at a font where their name is about 4.3 m long.
    const fontSize = 0.35;
    const ammo = { id: "#159969", x0: -10, x1: -6, y0: -7.5, y1: -7 };
    const melee = { id: "#159003", x0: -6, x1: -2, y0: -7.5, y1: -7 };
    const room = { x0: -10 + fontSize * 0.2, x1: 10 - fontSize * 0.2, y0: -9 + fontSize * 0.2, y1: 9 - fontSize * 0.2 };
    const labels = placeLabels(
      [{ id: ammo.id, text: "Ammunition shelves…", x: -8, y: -7.25, rx: 2, ry: 0.25, footprint: ammo }],
      fontSize, room, [], [ammo, melee],
    );
    expect(labels).toHaveLength(1);
    expect(labels[0].x).toBeLessThan(-6);
  });

  it("leaves a Plan label out rather than put it over another thing's footprint", () => {
    // A cup between two counters it is not on, its spots beside it taken: its name goes over neither counter.
    const fontSize = 0.2;
    const cup = { id: "c", x0: -0.1, x1: 0.1, y0: -0.1, y1: 0.1 };
    const counter = { id: "r", x0: -3, x1: 3, y0: -3, y1: -0.15 };
    const counter2 = { id: "s", x0: -3, x1: 3, y0: 0.15, y1: 3 };
    const labels = placeLabels(
      [{ id: "c", text: "cup", x: 0, y: 0, rx: 0.1, ry: 0.1, footprint: cup }],
      fontSize,
      undefined,
      [{ x0: -2, x1: 2, y0: -0.2, y1: 0.2 }],
      [cup, counter, counter2],
    );
    expect(labels).toHaveLength(0);
  });

  it("leaves out a label that has no free spot inside the room, and shortens long names", () => {
    const fontSize = 0.2;
    const room = { x0: -1, x1: 1, y0: -1, y1: 1 };
    const labels = placeLabels(
      [
        { id: "a", text: "table", x: 0, y: 0, rx: 0.1, ry: 0.1 },
        { id: "b", text: "a very long wide label", x: 0.9, y: 0.9, rx: 0.1, ry: 0.1 },
      ],
      fontSize,
      room,
    );
    expect(labels.map((l) => l.id)).toEqual(["a"]);
    expect(shortLabel("keyboard stand which holds electric keyboard")).toBe("keyboard stand which…");
    expect(shortLabel("oak table")).toBe("oak table");
  });
});

describe("what things are", () => {
  const living = livingRoomLayout();
  const byId = (id: string) => living.things.find((t) => t.id === id) as RoomLayout["things"][number];

  it("draws a thing by the first of its classes that has a drawing, nearest first", () => {
    expect(thingForm(byId("#1"))).toBe("table");
    expect(thingForm(byId("#2"))).toBe("seat");
    expect(thingForm(byId("#3"))).toBe("shelf");
    expect(thingForm({ ...byId("#1"), classes: ["tv", "table"] })).toBe("screen");
    expect(thingForm(byId("#8"))).toBe("box");
    expect(thingForm({ ...byId("#8"), classes: undefined })).toBe("box");
  });

  it("finds the main material and says what a thing is by its class and material", () => {
    expect(mainMaterial(byId("#2"))).toBe("cotton");
    expect(mainMaterial(byId("#8"))).toBeUndefined();
    expect(thingKind(byId("#1"))).toBe("table, wood");
    expect(thingKind(byId("#8"))).toBe("thing");
    expect(thingKind({ ...byId("#8"), classes: undefined })).toBe("");
    const placed = placeThings(living);
    const table = placed.find((p) => p.thing.id === "#1");
    expect(table && describeWhere(table.thing, table.bounds, living.size)).toBe(
      "midway between the north and south walls, midway between the east and west walls",
    );
  });

  it("says where a thing is by the server's support words when sent, in place of the wall words", () => {
    const table = placeThings(living).find((p) => p.thing.id === "#1") as ReturnType<typeof placeThings>[number];
    const radio: LayoutThing = { ...table.thing, id: "#77", name: "portable radio",
      relation: { kind: "on", target: "#1", text: "on the low table" }, state: { mode: "playing" } };
    expect(describeWhere(radio, table.bounds, living.size)).toBe("on the low table, playing");
    expect(describeWhere({ ...radio, shapes: [] }, undefined, living.size)).toBe("on the low table, playing");
    expect(describeWhere({ ...table.thing, mounted: true }, { ...table.bounds, z0: 1.2 }, living.size)).toBe(
      "midway between the north and south walls, midway between the east and west walls, mounted 1.2 m up",
    );
    expect(describeWhere({ ...table.thing, fixed: true }, table.bounds, living.size)).toMatch(/, fixed in place$/);
  });

  it("says what things in the live sample are by their nearest class and main material", () => {
    const live = livingSample as RoomLayout;
    const kind = (id: string) => thingKind(live.things.find((t) => t.id === id) as RoomLayout["things"][number]);
    expect(kind("#29617")).toBe("table, pine");
    expect(kind("#25860")).toBe("tv, lcd");
    expect(kind("#28049")).toBe("audio_play");
  });

  it("reads material components with extra keys, and an empty material as none", () => {
    const thing = (id: string) => livingSample.things.find((t) => t.id === id) as RoomLayout["things"][number];
    expect(mainMaterial(thing("#3963"))).toBe("plastic"); // entries carry phase, frozen_fraction, vapor_fraction too
    expect(mainMaterial(thing("#28049"))).toBeUndefined(); // sent as []
    expect(thingKind(thing("#28049"))).toBe("audio_play");
  });

  it("finds the wall a thing is nearest", () => {
    const placed = placeThings(living);
    const wall = (id: string) => nearestWall(placed.find((p) => p.thing.id === id)?.bounds as Bounds, living.size);
    expect(wall("#2")).toBe("north");
    expect(wall("#3")).toBe("west");
    expect(wall("#5")).toBe("south");
    expect(wall("#6")).toBe("east");
  });

  it("labels you first, then people, then things largest first, and not things on the walls", () => {
    const order = labelOrder(placeThings(living), "#99").map((p) => p.thing.id);
    expect(order.slice(0, 2)).toEqual(["#99", "#9"]);
    expect(order[2]).toBe("#2");
    expect(order).not.toContain("#4");
  });
});

describe("people's labels and names", () => {
  it("reads a person's label as the server sent it, without colour markup, and none when there is none", () => {
    const layout = livingRoomLayout();
    const person = layout.things.find((t) => t.id === "#9") as RoomLayout["things"][number];
    expect(personLabel(person)).toBeUndefined();
    expect(personLabel({ ...person, appearance: { label: "the [red]tall woman" } })).toBe("the tall woman");
    expect(personLabel({ ...person, appearance: { label: 7 } as never })).toBeUndefined();
  });

  it("finds the layout person for a Room.Players entry by name or full name, never an object", () => {
    const layout = livingRoomLayout();
    expect(layoutPersonNamed(layout, ["player 1", "Player 1, the Curious"])?.id).toBe("#99");
    expect(layoutPersonNamed(layout, ["nobody", "PERSON 1"])?.id).toBe("#9");
    expect(layoutPersonNamed(layout, ["sofa"])).toBeUndefined();
    expect(layoutPersonNamed(null, ["Player 1"])).toBeUndefined();
  });
});
