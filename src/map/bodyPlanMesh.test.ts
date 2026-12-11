import { framedParams } from "./mooFrames.fixture";
import * as THREE from "three";
import { describe, expect, it } from "vitest";

import { BODY_PLANS } from "../avatar/bodyPlan";
import { GAME_LOOKS, LIVE_FORM_CHARACTERS, PLAN_CHARACTERS, REAL_SIZE_FORM_CHARACTERS, TAXON_FORMS } from "../avatar/bodyPlans.fixture";
import { contrast, INK_DARK } from "../avatar/colour";
import { type figureParams, NEUTRAL_CLOTHING } from "../avatar/figure";
import { type BodyFrames, frameEnd } from "./bodyFrames";
import { FACET_SHADES, planParts } from "./bodyPlanMesh";
import { figureGeometry, headOutline } from "./figureMesh";
import { placeThings } from "./roomLayout";
import { livingRoomLayout } from "./roomLayout.fixture";
import {
  buildRoomScene,
  CRYSTAL_ROUGHNESS,
  DOLLHOUSE_FOV,
  DOLLHOUSE_NEAR,
  dollhousePose,
  markerOpacity,
  orbitNearest,
  screenBox,
  updateTinyMarkers,
  WHEEL_NOTCHES,
  wheelStep,
  wheelZoom,
  wheelZoomPoint,
  ZOOM_NEAREST,
  type ZoomPick,
  zoomFocus,
} from "./roomScene";

const boxCorners = (b: THREE.Box3): THREE.Vector3[] =>
  [0, 1, 2, 3, 4, 5, 6, 7].map((i) => new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z));

const params = (name: string) => {
  const ch = PLAN_CHARACTERS.find((c) => c.name === name);
  if (!ch) throw new Error(name);
  const [width, depth] = ch.box ?? [0.4, 0.4];
  return framedParams(ch.appearance, { height: ch.height, base: "#3a7bd5", footprint: { width, depth } });
};
const names = (name: string) => planParts(params(name)).map((part) => part.name);
const bounds = (p: ReturnType<typeof figureParams>) => {
  const g = figureGeometry(p);
  const box = new THREE.Box3().setFromBufferAttribute(g.getAttribute("position") as THREE.BufferAttribute);
  return { g, box };
};

describe("body plan figures", () => {
  it("builds every plan's figure within the 5,000-triangle budget", () => {
    for (const ch of [...PLAN_CHARACTERS, ...LIVE_FORM_CHARACTERS]) {
      const [width, depth] = ch.box ?? [0.4, 0.4];
      const { g } = bounds(framedParams(ch.appearance, { height: ch.height, footprint: { width, depth } }));
      const triangles = (g.getIndex()?.count ?? 0) / 3;
      expect(triangles, ch.name).toBeGreaterThan(20);
      expect(triangles, ch.name).toBeLessThan(5000);
    }
  });

  it("gives each humanoid plan its own head", () => {
    expect(names("werewolf")).toEqual(expect.arrayContaining(["muzzle", "nose", "ear", "tail", "thigh", "shin", "paw"]));
    expect(names("zombie")).toEqual(expect.arrayContaining(["mouth", "pupil"]));
    expect(names("rakghoul")).toEqual(expect.arrayContaining(["jaw"]));
    expect(names("devolved primate")).toEqual(expect.arrayContaining(["brow", "face", "muzzle"]));
    expect(names("quartz")).toEqual(expect.arrayContaining(["spur"]));
    expect(names("shark head")).toEqual(expect.arrayContaining(["snout", "underside", "fin", "gill"]));
  });

  it("draws a crystal covering as flat facets shaded toward the accent: the plan's, or the sent second colour", () => {
    for (const part of planParts(params("quartz"))) {
      expect(part.tone).toBe("#f4f8fc");
      expect(part.shade?.length).toBe(part.geometry.getAttribute("position").count);
    }
    for (const part of planParts(params("quartz, game look"))) expect(part.tone).toBe("#808080");
    expect(planParts(params("zombie")).every((part) => part.tone === undefined)).toBe(true);
  });

  it("colours a duck's wings and head from the sent look", () => {
    const parts = planParts(params("mallard duck, game look"));
    expect(parts.filter((x) => x.name === "wing").map((x) => x.colour)).toEqual(["#808080", "#808080"]);
    expect(parts.find((x) => x.name === "head")?.colour).toBe("#2e7d32");
    expect(parts.find((x) => x.name === "body")?.colour).toBe("#6b4423");
  });

  it("gives a fur covering a bushy tail and others a thin one", () => {
    const tail = (appearance: Record<string, unknown>) => {
      const part = planParts(framedParams(appearance, { height: 2 })).find((x) => x.name === "tail");
      const box = new THREE.Box3().setFromBufferAttribute(part?.geometry.getAttribute("position") as THREE.BufferAttribute);
      return box.max.x - box.min.x;
    };
    expect(tail({ body_plan: "werewolf" })).toBeGreaterThan(tail({ body_plan: "werewolf", covering: { kind: "scales" } }) * 1.3);
  });

  it("draws the shark head's body like the person's and its head in the form's grey", () => {
    const parts = planParts(params("shark head, game look"));
    expect(parts.find((x) => x.name === "snout")?.colour).toBe("#9a9893");
    expect(parts.filter((x) => x.name === "upper arm" || x.name === "forearm").map((x) => x.colour)).toEqual(["#e8c547", "#e8c547", "#e8c547", "#e8c547"]);
  });

  it("stands a humanoid's crown at the box's top and leans a hunched plan forward", () => {
    for (const name of ["werewolf", "zombie", "devolved primate", "shark head"]) {
      const p = params(name);
      expect(bounds(p).box.max.z, name).toBeGreaterThan(p.height * 0.93);
      expect(bounds(p).box.max.z, name).toBeLessThan(p.height * 1.12);
    }
    // The werewolf's head is ahead of its hips (+y is where it faces).
    const wolf = planParts(params("werewolf"));
    const nose = new THREE.Box3().setFromBufferAttribute(wolf.find((x) => x.name === "nose")?.geometry.getAttribute("position") as THREE.BufferAttribute);
    expect(nose.min.y).toBeGreaterThan(0.15);
  });

  it("fits each animal to its box, facing +y with its head at the front", () => {
    for (const name of ["mallard duck", "snake", "song bird"]) {
      const ch = PLAN_CHARACTERS.find((c) => c.name === name);
      const [w, d] = ch?.box ?? [0, 0];
      const { box } = bounds(params(name));
      expect(box.max.x - box.min.x, name).toBeLessThanOrEqual(w * 1.01);
      // The song bird stands its box's height and its beak-to-tail length is its own, past a box shallower than that.
      if (name !== "song bird") expect(box.max.y - box.min.y, name).toBeLessThanOrEqual(d * 1.01);
      // A snake raises its head by a tenth of its length or more, above a box lower than that.
      if (name !== "snake") expect(box.max.z, name).toBeLessThanOrEqual((ch?.height ?? 0) * 1.01);
      const head = planParts(params(name)).find((x) => x.name === "head");
      const at = new THREE.Box3().setFromBufferAttribute(head?.geometry.getAttribute("position") as THREE.BufferAttribute);
      expect(at.getCenter(new THREE.Vector3()).y, name).toBeGreaterThan(0);
    }
  });

  it("draws an unknown plan as one plain pillar the box's height, in the person colour", () => {
    const p = params("unknown plan");
    const parts = planParts(p);
    expect(parts.map((x) => x.name)).toEqual(["placeholder"]);
    expect(parts[0].colour).toBe("#3a7bd5");
    const { box } = bounds(p);
    expect(box.max.z).toBeCloseTo(1.2, 2);
    expect(box.max.x - box.min.x).toBeLessThanOrEqual(0.6);
  });

  it("stands the werewolf on its toes with shallow bends, not in a squat: the knee bent no tighter than 120 degrees, set high", () => {
    // The werewolf's frames as the MOO sends them ($mw_body.plan_shapes digitigrade legs).
    const p = params("werewolf");
    const H = p.height;
    const f = p.frames as BodyFrames;
    const hip = frameEnd(f.left_thigh);
    const knee = f.left_thigh.origin;
    const hock = f.left_shin.origin;
    const bend = (hip.clone().sub(knee).angleTo(hock.clone().sub(knee)) * 180) / Math.PI;
    expect(bend).toBeGreaterThanOrEqual(120);
    expect(knee.z).toBeGreaterThan(H * 0.28);
    expect(hock.z).toBeGreaterThan(H * 0.1);
    // The figure built from them: the thigh's lowest point is the knee, less the thigh's own radius (half its frame's
    // width): the knee is drawn where the frames put it, as thick as the MOO's thigh.
    const thigh = planParts(params("werewolf")).find((x) => x.name === "thigh");
    const box = new THREE.Box3().setFromBufferAttribute(thigh?.geometry.getAttribute("position") as THREE.BufferAttribute);
    expect(box.min.z).toBeCloseTo(knee.z - f.left_thigh.size.x / 2, 2);
  });

  it("sets the shark's eyes standing out of its snout, far enough forward to be seen face-on, and tapers the head into the neck", () => {
    const parts = planParts(params("shark head"));
    const boxOf = (part: { geometry: THREE.BufferGeometry }) => new THREE.Box3().setFromBufferAttribute(part.geometry.getAttribute("position") as THREE.BufferAttribute);
    const snout = boxOf(parts.find((x) => x.name === "snout") as { geometry: THREE.BufferGeometry });
    const middle = snout.getCenter(new THREE.Vector3());
    const half = snout.getSize(new THREE.Vector3()).multiplyScalar(0.5);
    for (const eye of parts.filter((x) => x.name === "eye")) {
      const at = boxOf(eye).getCenter(new THREE.Vector3()).sub(middle).divide(half);
      // On or outside the snout's surface (an ellipsoid filling its box), and in its front half.
      expect(at.length()).toBeGreaterThan(0.95);
      expect(at.y).toBeGreaterThan(0.5);
    }
    const taper = boxOf(parts.find((x) => x.name === "taper") as { geometry: THREE.BufferGeometry });
    expect(taper.max.x - taper.min.x).toBeGreaterThan(half.x);
    expect(taper.min.z).toBeLessThan(snout.min.z);
    expect(parts.some((x) => x.name === "mouth")).toBe(true);
  });

  it("gives the primate fur that stands out from black and a lighter face, chest, hands and feet, with or without a sent look", () => {
    for (const name of ["devolved primate", "devolved primate, game look"]) {
      const p = params(name);
      const plan = p.plan.kind === "humanoid" ? p.plan : undefined;
      expect(contrast(plan?.accent ?? "", p.colours.skin), name).toBeGreaterThanOrEqual(2);
      expect(p.colours.hands, name).toBe(plan?.accent);
      expect(p.colours.feet, name).toBe(plan?.accent);
      expect(planParts(p).filter((x) => x.name === "chest").length, name).toBeGreaterThan(0);
    }
    expect(contrast(params("devolved primate").colours.skin, INK_DARK)).toBeGreaterThanOrEqual(3);
    // A sent body colour is drawn as sent, however dark.
    expect(params("devolved primate, game look").colours.skin).toBe("#3b2417");
  });

  it("cuts a crystal body into lighter and darker faces with points on the shoulders, drawn glossy", () => {
    expect(Math.min(...FACET_SHADES)).toBeLessThan(0);
    expect(Math.max(...FACET_SHADES)).toBeGreaterThan(0.5);
    const parts = planParts(params("quartz"));
    expect(parts.filter((x) => x.name === "shard").length).toBeGreaterThanOrEqual(3);
    const shades = new Set(parts.flatMap((x) => [...(x.shade ?? [])]));
    expect([...shades].some((t) => t < 0) && [...shades].some((t) => t > 0.5)).toBe(true);
    const layout = livingRoomLayout();
    const ch = PLAN_CHARACTERS.find((c) => c.name === "quartz");
    layout.things = [{ id: "#q", name: "q", kind: "person", fixed: true, mounted: false, shapes: [{ box: [[-0.2, 0.2], [-0.2, 0.2], [0, 1.8]] }], appearance: ch?.appearance }];
    const room = buildRoomScene({ layout, placed: placeThings(layout), youId: "" });
    const material = (room.things.get("#q")?.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial;
    expect(material.roughness).toBe(CRYSTAL_ROUGHNESS);
    expect(material.roughness).toBeLessThan(0.5);
    expect(material.flatShading).toBe(true);
    // Everyone else keeps the plain figure material.
    layout.things[0].appearance = PLAN_CHARACTERS.find((c) => c.name === "zombie")?.appearance;
    const plain = (buildRoomScene({ layout, placed: placeThings(layout), youId: "" }).things.get("#q")?.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial;
    expect(plain.roughness).toBe(0.8);
  });

  it("gives a label point above an animal fitted lower than its box (guard)", () => {
    // A duck in a tall narrow box: fitted by its width, it stands well below the box's top.
    const p = framedParams({ body_plan: "mallard duck" }, { height: 1.5, footprint: { width: 0.2, depth: 0.5 } });
    const g = figureGeometry(p);
    const outline = headOutline(g, p.top - p.headHeight * 1.05);
    expect(outline.length).toBeGreaterThan(1);
    expect(Number.isFinite(outline[0].z)).toBe(true);
  });
});

/** One person in a 10 x 10 m room (the live check's), alone or beside a plain person, in the box `box` (across, front to back, up). */
const formRoom = (appearance: unknown, box: [number, number, number], at: [number, number] = [0, 0]) => {
  const layout = livingRoomLayout();
  layout.size = [10, 10, 2.5];
  layout.exits = [];
  const [w, d, h] = box;
  layout.things = [
    { id: "#a", name: "a", kind: "person", fixed: true, mounted: false, shapes: [{ box: [[at[0] - w / 2, at[0] + w / 2], [at[1] - d / 2, at[1] + d / 2], [0, h]] }], appearance: appearance as never },
    { id: "#h", name: "h", kind: "person", fixed: true, mounted: false, shapes: [{ box: [[-3.2, -2.8], [1.8, 2.2], [0, 1.75]] }], appearance: { body_plan: "human body" } },
  ];
  const placed = placeThings(layout);
  const room = buildRoomScene({ layout, placed, youId: "" });
  const drawn = new THREE.Box3().setFromObject(room.things.get("#a") as THREE.Object3D);
  return { layout, placed, room, drawn };
};
const live = (name: string) => {
  const ch = LIVE_FORM_CHARACTERS.find((c) => c.name === name);
  if (!ch) throw new Error(name);
  return { appearance: ch.appearance, box: [...(ch.box ?? [0.4, 0.4]), ch.height] as [number, number, number] };
};
/** The Dollhouse's opening camera on `layout`, in a 960 x 600 picture. */
const overview = (layout: ReturnType<typeof livingRoomLayout>) => {
  const camera = new THREE.PerspectiveCamera(DOLLHOUSE_FOV, 960 / 600, 0.05, 200);
  camera.up.set(0, 0, 1);
  const pose = dollhousePose(layout);
  camera.position.set(...pose.position);
  camera.lookAt(...pose.target);
  camera.updateMatrixWorld();
  return camera;
};

describe("forms in the boxes the game sends (live check of 2026-11-20)", () => {
  const SNAKE_BOXES: Array<[string, [number, number, number]]> = [
    ["as sent: 0.16 x 0.16 m, 3.08 m tall", live("snake, as sent").box],
    ["thin and low: 0.1 x 1 x 0.08 m", [0.1, 1, 0.08]],
    ["a small cube: 0.1 m", [0.1, 0.1, 0.1]],
  ];

  it("draws a snake with a body 3 cm in radius or more, a raised head and bands of the sent brown, in any of these boxes", () => {
    const brown = GAME_LOOKS.snake.covering.colours[0].hex;
    for (const [what, [w, d, h]] of SNAKE_BOXES) {
      const parts = planParts(framedParams(live("snake, as sent").appearance, { height: h, footprint: { width: w, depth: d } }));
      const boxOf = (part: { geometry: THREE.BufferGeometry }) => new THREE.Box3().setFromBufferAttribute(part.geometry.getAttribute("position") as THREE.BufferAttribute);
      const segments = parts.filter((x) => x.name === "segment");
      // The body's thickness: the median segment's height, as a segment lying on the floor stands its diameter high.
      const heights = segments.map((s) => { const b = boxOf(s); return b.max.z - b.min.z; }).sort((a, b) => a - b);
      const thick = heights[Math.floor(heights.length / 2)];
      // A 3 cm radius drawn with six sides round stands 2 x 0.03 x cos 30 degrees = 5.2 cm high at the least.
      expect(thick, what).toBeGreaterThanOrEqual(0.06 * Math.cos(Math.PI / 6) * 0.99);
      const all = new THREE.Box3();
      for (const s of segments) all.union(boxOf(s));
      // It covers floor a viewer can see: at least 0.25 m one way and 0.12 m the other (an S or a coil, never a dot).
      expect(Math.max(all.max.x - all.min.x, all.max.y - all.min.y), what).toBeGreaterThanOrEqual(0.25);
      expect(Math.min(all.max.x - all.min.x, all.max.y - all.min.y), what).toBeGreaterThanOrEqual(0.12);
      const head = boxOf(parts.find((x) => x.name === "head") as { geometry: THREE.BufferGeometry });
      expect(head.getCenter(new THREE.Vector3()).z, what).toBeGreaterThan(thick * 1.5);
      const colours = new Set(segments.map((s) => s.colour));
      expect(colours.has(brown), what).toBe(true);
      expect(colours.size, what).toBeGreaterThanOrEqual(2);
    }
  });

  it("shows a snake in the Dollhouse's whole-room view of the 10 m room: the snake as sent 20 px across, in any box 10", () => {
    for (const [what, box] of SNAKE_BOXES) {
      const { layout, drawn } = formRoom(live("snake, as sent").appearance, box);
      const seen = screenBox(boxCorners(drawn), overview(layout), 960, 600);
      expect(seen && seen.x1 - seen.x0, what).toBeGreaterThanOrEqual(what.startsWith("as sent") ? 20 : 10);
      expect(seen && seen.y1 - seen.y0, what).toBeGreaterThanOrEqual(6);
    }
  });

  it("zooms the wheel onto a duck, snake or song bird at the figure as drawn, from far enough to frame all of it", () => {
    for (const name of ["snake, as sent", "mallard duck, as sent", "song bird, as sent"]) {
      const { appearance, box } = live(name);
      const { layout, placed, room, drawn } = formRoom(appearance, box);
      const camera = overview(layout);
      const middle = drawn.getCenter(new THREE.Vector3()).project(camera);
      const at = { x: ((middle.x + 1) / 2) * 960, y: ((1 - middle.y) / 2) * 600 };
      const pick = wheelZoomPoint(camera, at, { width: 960, height: 600 }, room, placed, layout);
      expect(pick, name).toBeDefined();
      expect(drawn.clone().expandByScalar(0.05).containsPoint(pick?.point ?? new THREE.Vector3(99, 99, 99)), name).toBe(true);
      const radius = drawn.getBoundingSphere(new THREE.Sphere()).radius;
      expect(pick?.nearest ?? 0, name).toBeGreaterThanOrEqual(radius / Math.sin(((DOLLHOUSE_FOV / 2) * Math.PI) / 180));
    }
  });

  it("keeps a person's zoom on their face, as before (guard)", () => {
    const { layout, placed, room } = formRoom({ body_plan: "human body" }, [0.4, 0.4, 1.75]);
    const person = placed.find((p) => p.thing.id === "#a") as (typeof placed)[number];
    const camera = overview(layout);
    const face = zoomFocus(person.bounds, layout);
    const seen = face.clone().project(camera);
    const pick = wheelZoomPoint(camera, { x: ((seen.x + 1) / 2) * 960, y: ((1 - seen.y) / 2) * 600 }, { width: 960, height: 600 }, room, placed, layout);
    expect(pick?.point.toArray()).toEqual(face.toArray());
    expect(pick?.nearest).toBeLessThan(2);
  });

  it("hangs each animal's label just over its figure as drawn, not at a person's height (guard)", () => {
    for (const name of ["snake, as sent", "mallard duck, as sent", "song bird, as sent"]) {
      const { appearance, box } = live(name);
      const { room, drawn } = formRoom(appearance, box);
      const points = room.labelPoints.get("#a") ?? [];
      expect(points.length, name).toBeGreaterThan(0);
      for (const p of points) expect(p.z, name).toBeLessThanOrEqual(drawn.max.z + 0.01);
      expect(Math.max(...points.map((p) => p.z)), name).toBeGreaterThan(drawn.max.z - 0.05);
    }
  });

  it("dresses the shark-headed person in the neutral clothing when no garments are sent, as a person with none", () => {
    const p = framedParams(live("shark head, no garments").appearance, { height: 1.75 });
    for (const area of ["torso", "arms", "hips", "legs", "feet"] as const) expect(p.colours[area], area).toBe(NEUTRAL_CLOTHING);
    expect(p.colours.neck).toBe(p.colours.skin);
    expect(p.colours.hands).toBe(p.colours.skin);
    // Garments sent are drawn as sent; other plans get no clothing they were not sent.
    expect(framedParams(PLAN_CHARACTERS.find((c) => c.name === "shark head, game look")?.appearance, { height: 1.85 }).colours.torso).toBe("#e8c547");
    expect(framedParams({ body_plan: "zombie" }, { height: 1.75 }).colours.torso).toBe(BODY_PLANS.zombie.skin);
  });
});

const real = (name: string) => {
  const ch = REAL_SIZE_FORM_CHARACTERS.find((c) => c.name === name);
  if (!ch) throw new Error(name);
  return { appearance: ch.appearance, box: [...(ch.box ?? [0.4, 0.4]), ch.height] as [number, number, number] };
};
/** The camera after `notches` wheel notches toward `pick` from the Dollhouse's opening view, as RoomLayout3D's wheel does it. */
const wheelIn = (layout: ReturnType<typeof livingRoomLayout>, camera: THREE.PerspectiveCamera, pick: ZoomPick, notches: number) => {
  const target = new THREE.Vector3(...dollhousePose(layout).target);
  for (let i = 0; i < notches; i++) {
    wheelZoom(camera.position, target, pick.point, wheelStep(layout), pick.nearest, pick.pace);
    // OrbitControls then holds the camera at least its minDistance from what it turns round.
    const least = orbitNearest(pick);
    if (camera.position.distanceTo(target) < least) camera.position.sub(target).setLength(least).add(target);
  }
  camera.lookAt(target);
  camera.updateMatrixWorld();
  return target;
};
const pickAt = (layout: ReturnType<typeof livingRoomLayout>, room: ReturnType<typeof buildRoomScene>, placed: ReturnType<typeof placeThings>, drawn: THREE.Box3) => {
  const camera = overview(layout);
  const middle = drawn.getCenter(new THREE.Vector3()).project(camera);
  const pick = wheelZoomPoint(camera, { x: ((middle.x + 1) / 2) * 960, y: ((1 - middle.y) / 2) * 600 }, { width: 960, height: 600 }, room, placed, layout);
  if (!pick) throw new Error("no pick");
  return { camera, pick };
};

describe("animal forms at their real size (second live check of 2026-11-20)", () => {
  it("draws the song bird at its box's height, 12 cm, not shrunk to the box's 6 cm depth", () => {
    const { box } = real("song bird, real size");
    const { drawn } = formRoom(real("song bird, real size").appearance, box);
    expect(drawn.max.z - drawn.min.z).toBeGreaterThan(box[2] * 0.97);
    expect(drawn.max.z).toBeLessThanOrEqual(box[2] * 1.01);
    // Never wider than its box; its beak-to-tail length is a bird's, so it runs past a box shallower than that.
    expect(drawn.max.x - drawn.min.x).toBeLessThanOrEqual(box[0] * 1.01);
  });

  it("gives the song bird a breast, beak, eyes, wings, tail and legs that show outside its body", () => {
    const p = framedParams(real("song bird, real size").appearance, { height: 0.12, footprint: { width: 0.08, depth: 0.06 } });
    const parts = planParts(p);
    const boxOf = (name: string) => {
      const b = new THREE.Box3();
      for (const part of parts.filter((x) => x.name === name)) b.union(new THREE.Box3().setFromBufferAttribute(part.geometry.getAttribute("position") as THREE.BufferAttribute));
      return b;
    };
    const body = boxOf("body");
    const head = boxOf("head");
    // The breast stands out in front of the body, where it is seen face-on and from the side.
    expect(boxOf("breast").max.y).toBeGreaterThan(body.max.y + 0.03 * (body.max.y - body.min.y));
    // A small head on a plump body: narrower than the body.
    expect(head.max.x - head.min.x).toBeLessThan((body.max.x - body.min.x) * 0.8);
    // A beak reaching out from the head by at least a third of the head's length.
    expect(boxOf("beak").max.y - head.max.y).toBeGreaterThan((head.max.y - head.min.y) / 3);
    // Folded wings reaching back past the body's middle toward the tail.
    expect(boxOf("wing").min.y).toBeLessThan(body.getCenter(new THREE.Vector3()).y - 0.3 * (body.max.y - body.min.y));
    // Legs as long as a perching bird's: under a fifth of its height below the body.
    expect(body.min.z - boxOf("foot").max.z).toBeLessThan(0.2 * p.height);
    expect(boxOf("eye").max.z).toBeGreaterThan(head.getCenter(new THREE.Vector3()).z);
  });

  it("zooms the wheel onto the song bird, from its figure or its label, until the whole bird fills half the picture, and no nearer than the camera's near plane", () => {
    const { appearance, box } = real("song bird, real size");
    const { layout, placed, room, drawn } = formRoom(appearance, box, [-0.16, 1.98]);
    const { camera, pick } = pickAt(layout, room, placed, drawn);
    expect(drawn.clone().expandByScalar(0.02).containsPoint(pick.point)).toBe(true);
    const target = wheelIn(layout, camera, pick, WHEEL_NOTCHES);
    const seen = screenBox(boxCorners(drawn), camera, 960, 600);
    expect(seen).toBeDefined();
    if (!seen) return;
    expect(seen.y1 - seen.y0).toBeGreaterThanOrEqual(600 * 0.4);
    // All of it in the picture.
    expect(seen.x0).toBeGreaterThanOrEqual(0);
    expect(seen.x1).toBeLessThanOrEqual(960);
    expect(seen.y0).toBeGreaterThanOrEqual(0);
    expect(seen.y1).toBeLessThanOrEqual(600);
    // The camera's near plane never cuts into it.
    expect(drawn.distanceToPoint(camera.position)).toBeGreaterThan(DOLLHOUSE_NEAR * 2);
    // The arrow keys turn round the bird: the camera orbits the point the zoom left it on.
    expect(target.distanceTo(pick.point)).toBeLessThan(0.02);
  });

  it("keeps the person's, the duck's and the snake's zoom where it was: the same stop and the same pace per notch (guard)", () => {
    for (const name of ["person, for scale", "mallard duck, real size", "snake, real size"]) {
      const { appearance, box } = real(name);
      const { layout, placed, room, drawn } = formRoom(appearance, box);
      const { pick } = pickAt(layout, room, placed, name.startsWith("person") ? new THREE.Box3(new THREE.Vector3(-0.2, -0.2, 1.4), new THREE.Vector3(0.2, 0.2, 1.75)) : drawn);
      expect(pick.pace, name).toBe(1);
      expect(pick.nearest, name).toBeGreaterThanOrEqual(ZOOM_NEAREST);
      expect(orbitNearest(pick), name).toBe(ZOOM_NEAREST);
    }
  });

  it("rings a figure under 16 px tall in the Dollhouse's whole-room view, in its label's colour, and fades the ring out as it grows", () => {
    const { appearance, box } = real("song bird, real size");
    const { layout, room, drawn } = formRoom(appearance, box, [-0.16, 1.98]);
    const camera = overview(layout);
    updateTinyMarkers(room, camera, 960, 600, "dollhouse");
    const ring = room.markers.get("#a");
    const plain = room.markers.get("#h");
    expect(ring?.visible).toBe(true);
    expect((ring?.material as THREE.MeshBasicMaterial).opacity).toBe(1);
    // The plain person beside it is tall enough to see: no ring.
    expect(plain?.visible).toBe(false);
    // It lies on the floor round the bird, and the bird is drawn at its own size, not enlarged.
    expect(ring?.position.z).toBeLessThan(0.01);
    expect(Math.hypot((ring?.position.x ?? 9) - drawn.getCenter(new THREE.Vector3()).x, (ring?.position.y ?? 9) - drawn.getCenter(new THREE.Vector3()).y)).toBeLessThan(0.01);
    expect(new THREE.Box3().setFromObject(room.things.get("#a") as THREE.Object3D).max.z).toBeLessThanOrEqual(box[2] * 1.01);
    // Fading: full under 10 px, gone from 16 px.
    expect(markerOpacity(4)).toBe(1);
    expect(markerOpacity(13)).toBeGreaterThan(0);
    expect(markerOpacity(13)).toBeLessThan(1);
    expect(markerOpacity(16)).toBe(0);
    // Close up the ring is gone, and in Your eyes there is none.
    camera.position.set(-0.16, 1.98 - 0.3, 0.2);
    camera.lookAt(-0.16, 1.98, 0.06);
    camera.updateMatrixWorld();
    updateTinyMarkers(room, camera, 960, 600, "dollhouse");
    expect(ring?.visible).toBe(false);
    updateTinyMarkers(room, overview(layout), 960, 600, "eyes");
    expect(ring?.visible).toBe(false);
  });

  it("never hits a ring when the wheel or a click casts a ray into the room", () => {
    const { appearance, box } = real("song bird, real size");
    const { layout, room } = formRoom(appearance, box, [-0.16, 1.98]);
    updateTinyMarkers(room, overview(layout), 960, 600, "dollhouse");
    const ring = room.markers.get("#a") as THREE.Mesh;
    // The rings sit outside every thing's group, so a ray cast at the things never meets one.
    for (const group of room.things.values()) {
      let inside = false;
      group.traverse((o) => { if (o === ring) inside = true; });
      expect(inside).toBe(false);
    }
  });
});

describe("the taxa's body plans (body_plan from each $taxon anatomy)", () => {
  const taxonParams = (plan: string) => {
    const form = TAXON_FORMS.find((f) => f.plan === plan);
    if (!form) throw new Error(plan);
    const [width, depth, height] = form.box;
    return framedParams({ label: `a ${plan}`, body_plan: plan, posture: "standing" }, { height, footprint: { width, depth } });
  };
  const partNames = (plan: string) => planParts(taxonParams(plan)).map((x) => x.name);

  it("draws every taxon's plan as its own animal, within the triangle budget and its box, standing on the floor", () => {
    for (const { plan, box: [w, d, h] } of TAXON_FORMS) {
      const p = taxonParams(plan);
      expect(p.plan.kind, plan).toBe("animal");
      const { g, box } = bounds(p);
      const triangles = (g.getIndex()?.count ?? 0) / 3;
      expect(triangles, plan).toBeGreaterThan(20);
      expect(triangles, plan).toBeLessThan(5000);
      expect(box.max.x - box.min.x, plan).toBeLessThanOrEqual(w * 1.01);
      // A perching bird stands its box's height; its beak-to-tail length is its own (as the song bird's).
      if (p.plan.kind === "animal" && p.plan.animal !== "songbird") expect(box.max.y - box.min.y, plan).toBeLessThanOrEqual(d * 1.01);
      // figureParams draws a plan between 5 cm and 4 m tall.
      const tall = Math.min(4, Math.max(0.05, h));
      expect(box.max.z, plan).toBeLessThanOrEqual(tall * 1.01);
      expect(box.min.z, plan).toBeGreaterThan(-tall * 0.01);
    }
  });

  it("faces each animal with a head forward (+y)", () => {
    for (const { plan } of TAXON_FORMS) {
      if (plan === "jellyfish" || plan === "bivalve") continue;
      const head = planParts(taxonParams(plan)).find((x) => x.name === "head");
      expect(head, plan).toBeDefined();
      const at = new THREE.Box3().setFromBufferAttribute(head?.geometry.getAttribute("position") as THREE.BufferAttribute);
      expect(at.getCenter(new THREE.Vector3()).y, plan).toBeGreaterThan(0);
    }
  });

  it("gives each family its own parts: trunk and tusks, antlers, horns, shell, wings, flukes, claws, tentacles", () => {
    expect(partNames("elephant")).toEqual(expect.arrayContaining(["trunk", "tusk", "ear", "leg", "tail"]));
    expect(partNames("deer")).toEqual(expect.arrayContaining(["antler", "neck"]));
    expect(partNames("cow")).toContain("horn");
    expect(partNames("turtle")).toContain("shell");
    expect(partNames("armadillo")).toContain("shell");
    expect(partNames("dragon")).toEqual(expect.arrayContaining(["wing", "horn", "tail"]));
    expect(partNames("bat")).toContain("wing");
    expect(partNames("blue whale")).toEqual(expect.arrayContaining(["blowhole", "fin", "tail"]));
    expect(partNames("fish")).not.toContain("blowhole");
    expect(partNames("crustacean").filter((x) => x === "claw").length).toBe(4);
    expect(partNames("arachnid").filter((x) => x === "leg").length).toBe(16);
    expect(partNames("insect").filter((x) => x === "leg").length).toBe(12);
    expect(partNames("bee")).toEqual(expect.arrayContaining(["wing", "antenna", "band"]));
    expect(partNames("jellyfish").filter((x) => x === "tentacle").length).toBe(10);
    expect(partNames("octopus").filter((x) => x === "arm").length).toBe(16);
    expect(partNames("snail")).toEqual(expect.arrayContaining(["shell", "stalk"]));
    expect(partNames("land slug")).not.toContain("shell");
    expect(partNames("bivalve")).toEqual(["shell", "shell"]);
  });

  it("lays a whale's flukes level and a fish's tail fin upright", () => {
    const tailBox = (plan: string) => {
      const box = new THREE.Box3();
      for (const part of planParts(taxonParams(plan)).filter((x) => x.name === "tail")) box.union(new THREE.Box3().setFromBufferAttribute(part.geometry.getAttribute("position") as THREE.BufferAttribute));
      return box.getSize(new THREE.Vector3());
    };
    const whale = tailBox("whale");
    const fish = tailBox("fish");
    expect(whale.x).toBeGreaterThan(whale.z);
    expect(fish.z).toBeGreaterThan(fish.x);
  });

  it("stands a sprawling reptile low with its feet out past its body, and a horse tall on straight legs", () => {
    const croc = bounds(taxonParams("crocodile")).box;
    const horse = bounds(taxonParams("horse")).box;
    const body = (plan: string) => new THREE.Box3().setFromBufferAttribute(planParts(taxonParams(plan)).find((x) => x.name === "body")?.geometry.getAttribute("position") as THREE.BufferAttribute);
    // The crocodile's feet reach past its body's sides; the horse's legs stay under its body.
    expect(croc.max.x - croc.min.x).toBeGreaterThan((body("crocodile").max.x - body("crocodile").min.x) * 1.3);
    expect(horse.max.x - horse.min.x).toBeLessThan((body("horse").max.x - body("horse").min.x) * 1.3);
    // The horse's belly is well off the floor, the crocodile's close to it.
    expect(body("horse").min.z / horse.max.z).toBeGreaterThan(0.3);
    expect(body("crocodile").min.z / croc.max.z).toBeLessThan(0.4);
  });
});
