import { beforeEach, describe, expect, it, vi } from "vitest";

import { ARMOUR, armouredPerson, armourStand, HELM, SLEEVES, SWORD } from "../map/bodyFrames.fixture";
import { sampleLayout } from "../map/roomLayout.fixture";
import nativeFront from "../map/roomLayout.native-front.sample.json";
import fittedDesk from "../map/roomLayout.fitted-desk.sample.json";
import trestle from "../map/roomLayout.trestle.sample.json";
import measuredLivingRoom from "../map/roomLayout.measured-25828.sample.json";
import { useRoomStore } from "../stores/roomStore";
import { GMCPClientSpatial } from "./Client/Spatial";
import { FRAME_NAMES, GMCPRoom, type GMCPMessageRoomInfo, formPartProblem, materialLook, partEmits, partMaterial, type RoomLayout, roomFinish, thingColours, wornProblems } from "./Room";

const info = (num: number) => ({ num, name: `Room ${num}`, area: "Area" }) as GMCPMessageRoomInfo;

function createMockClient() {
  return {
    gmcp: { send: vi.fn(), handlers: {} },
    media: { sceneChanged: vi.fn(), setListenerPosition: vi.fn(), setListenerOrientation: vi.fn() },
  };
}

describe("Room.Layout", () => {
  let client: ReturnType<typeof createMockClient>;
  let room: GMCPRoom;

  beforeEach(() => {
    useRoomStore.getState().reset();
    client = createMockClient();
    room = new GMCPRoom(client as never);
  });

  it("stores a received Room.Layout", () => {
    room.receive("Info", info(1234));
    expect(room.receive("Layout", sampleLayout())).toBe(true);
    expect(useRoomStore.getState().roomLayout).toEqual(sampleLayout());
  });

  it("accepts the office trestle from the wire and rejects malformed role and basis updates", () => {
    const layout = { ...sampleLayout(), room_lifetime: "office", things: [trestle] };
    room.receive("Layout", layout);
    const boxes = () => useRoomStore.getState().roomLayout?.things[0].form_parts;
    expect(boxes()).toEqual(trestle.form_parts);
    const update = (part: unknown) => room.receive("LayoutUpdate", {
      num: layout.num, room_lifetime: layout.room_lifetime, bodies: [{ ...trestle, form_parts: [part] }],
    });
    update({ ...trestle.form_parts[0], role: "slab\nlook" });
    expect(boxes()).toEqual(trestle.form_parts);
    update({ ...trestle.form_parts[0], basis: [[1, 0, 0], [0, 0, 0], [0, 0, 1]] });
    expect(boxes()).toEqual(trestle.form_parts);
    update(trestle.form_parts[1]);
    expect(boxes()).toEqual([trestle.form_parts[1]]);
  });

  it("accepts every part shape with its own fields and drops a list holding a part it cannot draw", () => {
    const base = { center: [0, 0, 0], size: [0.1, 0.1, 0.2] };
    const good = [
      { ...base, shape: "box", wall: [0.01, 0.01, 0.01] },
      { ...base, shape: "cylinder", wall: [0.005, 0.005, 0.01] },
      { ...base, shape: "sphere" },
      { ...base, shape: "capsule", wall: [0.01, 0.01, 0.02] },
      { ...base, shape: "cone", top: 0 },
      { ...base, shape: "lathe", profile: [[0.5, 0], [1, 0.4], [0.3, 1]] },
    ];
    const parts = (form_parts: unknown[]) => {
      room.receive("Layout", { ...sampleLayout(), things: [{ ...trestle, form_parts }] });
      return useRoomStore.getState().roomLayout?.things[0].form_parts;
    };
    expect(parts(good)).toEqual(good);
    for (const bad of [
      { ...base },
      { ...base, shape: "torus" },
      { ...base, shape: "cone" },
      { ...base, shape: "cone", top: 1.5 },
      { ...base, shape: "lathe", profile: [[0.5, 0]] },
      { ...base, shape: "lathe", profile: [[2, 0], [1, 1]] },
      { ...base, shape: "cylinder", wall: [0.05, 0.01, 0.01] },
      { ...base, shape: "box", wall: [0.01, 0.01, 0.2] },
      // A closed shell needs room for its wall at both ends.
      { ...base, shape: "sphere", wall: [0.01, 0.01, 0.1] },
    ]) expect(parts([good[0], bad])).toBeUndefined();
    const door = { ...base, shape: "box", joint: { type: "hinge", axis: [0, 0, 1], origin: [0.05, 0, 0], range: [0, 1.6], position: 0.4 } };
    const drawer = { ...base, shape: "box", joint: { type: "slide", axis: [0, -1, 0], range: [0, 0.3], position: 0.3 } };
    expect(parts([door, drawer])).toEqual([door, drawer]);
    for (const joint of [
      { ...door.joint, type: "ball" },
      { ...door.joint, axis: [0, 0, 2] },
      { ...door.joint, origin: undefined },
      { ...door.joint, range: [1.6, 0] },
      { ...door.joint, position: 2 },
      { ...drawer.joint, position: undefined },
    ]) expect(parts([door, { ...base, shape: "box", joint }])).toBeUndefined();
    // The newer shapes and fields.
    const square = [[0, 0], [1, 0], [1, 1], [0, 1]];
    const newer = [
      { ...base, shape: "box", round: 0.05 },
      { ...base, shape: "cylinder", arc: [0, Math.PI] },
      { ...base, shape: "sphere", wall: [0.01, 0.01, 0.01], arc: [5, 1] },
      { ...base, shape: "extrude", outline: [[0, 0], [1, 0], [0.5, 1]], bevel: [0.01, 0.1] },
      // A hollow extrude (a bevel beside its wall is left undrawn) and a hollow sweep, a tube.
      { ...base, shape: "extrude", outline: [[0, 0], [1, 0], [0.5, 1]], wall: [0.01, 0.01, 0.01] },
      { ...base, shape: "extrude", outline: [[0, 0], [1, 0], [0.5, 1]], wall: [0.01, 0.01, 0.01], bevel: [0.01, 0.1] },
      { ...base, shape: "sweep", path: [[0, 0.5, 0.5], [1, 0.5, 0.5]], radius: [0.02, 0.01], aspect: 2, wall: [0.005, 0.006, 0.007] },
      { ...base, shape: "sweep", path: [[0, 0.5, 0.5], [1, 0.5, 0.5]], radius: [0.02, 0.01], aspect: 2, smooth: true },
      { ...base, shape: "loft", sections: [{ z: 0, outline: square }, { z: 1, outline: square }], caps: "none", holes: [[0, 1, 3, 1]], wall: [0.01, 0.01, 0.01] },
    ];
    expect(parts(newer)).toEqual(newer);
    for (const bad of [
      { ...base, shape: "box", round: 0.06 }, // more than half the shortest side
      { ...base, shape: "cylinder", round: 0.01 },
      { ...base, shape: "box", arc: [0, 1] },
      { ...base, shape: "cone", top: 0, arc: [0, 2 * Math.PI] },
      { ...base, shape: "lathe", profile: [[0.5, 0], [1, 1]], arc: [0, 0] },
      { ...base, shape: "extrude" },
      { ...base, shape: "extrude", outline: [[0, 0], [0.5, 1], [1, 0]] }, // clockwise
      { ...base, shape: "extrude", outline: [[0, 0], [1, 1], [1, 0], [0, 1]] }, // crossing itself
      { ...base, shape: "extrude", outline: [[0, 0], [1, 0], [0.5, 1]], bevel: [0.01, 0.15] }, // deeper than half
      // A triangle 0.1 m across and high has an inscribed circle of radius 0.031 m: a 0.035 m wall closes it up.
      { ...base, shape: "extrude", outline: [[0, 0], [1, 0], [0.5, 1]], wall: [0.035, 0.035, 0.01] },
      { ...base, shape: "extrude", outline: [[0, 0], [1, 0], [0.5, 1]], wall: [0, 0.01, 0.01] },
      // The thinnest wall, 0.01 m, is the smallest radius: no bore is left.
      { ...base, shape: "sweep", path: [[0, 0.5, 0.5], [1, 0.5, 0.5]], radius: [0.02, 0.01], wall: [0.01, 0.02, 0.02] },
      // Half as wide as thick (aspect 0.5), the 0.01 m radius leaves 0.005 m across: a 0.006 m wall closes it.
      { ...base, shape: "sweep", path: [[0, 0.5, 0.5], [1, 0.5, 0.5]], radius: [0.02, 0.01], aspect: 0.5, wall: [0.006, 0.006, 0.006] },
      { ...base, shape: "sweep", path: [[0, 0.5, 0.5]], radius: [0.02] },
      { ...base, shape: "sweep", path: [[0, 0.5, 0.5], [1, 0.5, 0.5]], radius: [0.02] },
      { ...base, shape: "sweep", path: [[0, 0.5, 0.5], [1.5, 0.5, 0.5]], radius: [0.02, 0.02] },
      { ...base, shape: "sweep", path: [[0, 0.5, 0.5], [1, 0.5, 0.5]], radius: [0.02, 0.02], aspect: 0 },
      { ...base, shape: "sweep", path: [[0, 0.5, 0.5], [1, 0.5, 0.5]], radius: [0.02, 0.02], smooth: "yes" },
      { ...base, shape: "loft", sections: [{ z: 0, outline: square }] },
      { ...base, shape: "loft", sections: [{ z: 0.5, outline: square }, { z: 0.5, outline: square }] }, // not rising
      { ...base, shape: "loft", sections: [{ z: 0, outline: square }, { z: 1, outline: square.slice(0, 3) }] },
      { ...base, shape: "loft", sections: [{ z: 0, outline: square }, { z: 1, outline: [...square].reverse() }] },
      { ...base, shape: "loft", sections: [{ z: 0, outline: square }, { z: 1, outline: square }], caps: "sides" },
      { ...base, shape: "loft", sections: [{ z: 0, outline: square }, { z: 1, outline: square }], holes: [[0, 2, 0, 1]] },
      { ...base, shape: "loft", sections: [{ z: 0, outline: square }, { z: 1, outline: square }], holes: [[0, 1, 2, 2]] },
    ]) expect(parts([good[0], bad])).toBeUndefined();
    // The old spelling is not read.
    room.receive("Layout", { ...sampleLayout(), things: [{ ...trestle, form_parts: undefined, form_boxes: trestle.form_parts }] });
    expect(useRoomStore.getState().roomLayout?.things[0].form_parts).toBeUndefined();
  });

  it("gives things that share a form its parts, and a form it cannot draw to none of them", () => {
    const { form_parts: parts, ...bare } = trestle as RoomLayout["things"][number];
    const things = [{ ...bare, form: 0 }, { ...bare, id: "#2", form: 0 }, { ...bare, id: "#3", form: 1 }, { ...bare, id: "#4" }, { ...bare, id: "#5", form: 7 }];
    const forms = [parts, [{ role: "bad" }]];
    expect(room.receive("Layout", { ...sampleLayout(), things, forms })).toBe(true);
    const layout = useRoomStore.getState().roomLayout!;
    expect(layout.things.map((thing) => thing.form_parts)).toEqual([parts, parts, undefined, undefined, undefined]);
    expect(layout.things[0]).toEqual(trestle);
    expect(layout).not.toHaveProperty("forms");
    expect(room.packageVersion).toBe(2);
  });

  it("reads a part's material, and keeps a part whose material is malformed, drawn without it", () => {
    const base = { center: [0, 0, 0], size: [0.1, 0.1, 0.2], shape: "box" };
    const steel = { ...base, material: { species: "steel", family: "metal" } };
    const malformed = [
      { ...base, material: "steel" },
      { ...base, material: { species: "steel" } },
      { ...base, material: { species: "", family: "metal" } },
      { ...base, material: { species: "steel", family: 3 } },
      { ...base, material: ["steel", "metal"] },
      { ...base, material: null },
    ];
    room.receive("Layout", { ...sampleLayout(), things: [{ ...trestle, form_parts: [steel, ...malformed, base] }] });
    const parts = useRoomStore.getState().roomLayout?.things[0].form_parts ?? [];
    // Every part is kept: a malformed material never drops the list.
    expect(parts).toHaveLength(malformed.length + 2);
    expect(partMaterial(parts[0])).toEqual({ species: "steel", family: "metal" });
    for (const part of parts.slice(1)) expect(partMaterial(part)).toBeUndefined();
    // "energy field" is a family the game has, with a space in its name.
    expect(partMaterial({ ...base, shape: "box", center: [0, 0, 0], size: [1, 1, 1], material: { species: "energy field", family: "energy field" } }))
      .toEqual({ species: "energy field", family: "energy field" });
  });

  it("reads each material's measured look as the live Living Room sends it, and leaves out a look that is not whole", () => {
    const layout = measuredLivingRoom as RoomLayout;
    const door = layout.things.find((t) => t.id === "#287686");
    const slab = door?.form_parts?.find((p) => p.role === "leaf/slab");
    expect(slab && partMaterial(slab)).toEqual({ species: "steel", family: "metal",
      look: { colour: "#B2AEA7", response: "metal", reflectance: 0.4262, f0: 0.6425 } });
    const pine = layout.things.find((t) => t.id === "#29617")?.material?.[0];
    expect(materialLook(pine)).toEqual({ colour: "#D9B380", response: "matte", reflectance: 0.4849 });
    // Every thing material in the sample carries a whole look.
    for (const thing of layout.things) for (const m of thing.material ?? []) expect(materialLook(m)).toBeDefined();
    const steel = { colour: "#B2AEA7", response: "metal", reflectance: 0.4262, f0: 0.6425 };
    for (const bad of [
      { ...steel, colour: "B2AEA7" }, { ...steel, colour: "#B2AE" }, { ...steel, response: "shiny" },
      { ...steel, reflectance: 1.2 }, { ...steel, reflectance: "0.4" }, { ...steel, colour: undefined }, "steel", null,
    ]) expect(materialLook(bad)).toBeUndefined();
    // An f0 outside 0..1 is left out; the rest is kept.
    expect(materialLook({ ...steel, f0: 2 })).toEqual({ colour: "#B2AEA7", response: "metal", reflectance: 0.4262 });
  });

  it("reads a thing's authored colours as the live Living Room sends them, dropping malformed entries", () => {
    const layout = measuredLivingRoom as RoomLayout;
    const thing = (id: string) => {
      const found = layout.things.find((t) => t.id === id);
      if (!found) throw new Error(`no ${id} in the sample`);
      return found;
    };
    expect(thingColours(thing("#29327"))).toEqual([{ name: "black", hex: "#1a1a1a" }]);
    expect(thingColours(thing("#29293"))).toEqual([{ name: "navy", hex: "#1f2a44" }]);
    // A thing with no authored colours sends none.
    expect(thingColours(thing("#29617"))).toEqual([]);
    const charger = thing("#29327");
    expect(thingColours({ ...charger, colours: [
      { name: "black", hex: "#1a1a1a" }, { name: "", hex: "#ffffff" }, { name: "red", hex: "red" }, { hex: "#00ff00" }, "navy", null,
      { name: "white", hex: "#FFFFFF" },
    ] })).toEqual([{ name: "black", hex: "#1a1a1a" }, { name: "white", hex: "#FFFFFF" }]);
    expect(thingColours({ ...charger, colours: "black" })).toEqual([]);
  });

  it("reads which part a thing's light comes from, as the live television sends it", () => {
    const tv = (measuredLivingRoom as RoomLayout).things.find((t) => t.id === "#25860");
    expect(tv?.form_parts?.filter(partEmits).map((p) => p.role)).toEqual(["picture"]);
    const picture = tv?.form_parts?.find((p) => p.role === "picture");
    // Only exactly true marks it; a malformed value is not an emitter and does not drop the part list.
    for (const emits of ["true", 1, null, false]) expect(picture && partEmits({ ...picture, emits })).toBe(false);
    expect(picture && formPartProblem({ ...picture, emits: "yes" })).toBeUndefined();
  });

  it("reads a clear material's attenuation, and leaves out a malformed one while keeping the rest of the look", () => {
    // Water's record as the Living Room sample's materials are shaped, with the attenuation the MOO adds.
    const coffee = { species: "coffee", fraction: 1, colour: "#272728", response: "glass", reflectance: 0.0204, f0: 0.0204,
      attenuation_colour: "#3B2414", attenuation_m: 0.004 };
    const look = { colour: "#272728", response: "glass", reflectance: 0.0204, f0: 0.0204 };
    expect(materialLook(coffee)).toEqual({ ...look, attenuation_colour: "#3B2414", attenuation_m: 0.004 });
    expect(materialLook({ ...coffee, attenuation_colour: "brown" })).toEqual({ ...look, attenuation_m: 0.004 });
    for (const bad of [0, -1, "0.004", Number.POSITIVE_INFINITY, null]) {
      expect(materialLook({ ...coffee, attenuation_m: bad })).toEqual({ ...look, attenuation_colour: "#3B2414" });
    }
  });

  it("refreshes and clears fitted parts on native body updates for the same host incarnation", () => {
    const layout = { ...sampleLayout(), room_lifetime: "current-room",
      things: [{ ...fittedDesk, name: "a wooden desk", kind: "object", mounted: false, fixed: false }] };
    room.receive("Layout", layout);
    const fittingBoxes = () => useRoomStore.getState().roomLayout?.things[0].form_parts;
    expect(fittingBoxes()).toEqual(fittedDesk.form_parts);
    const update = (body: unknown) => room.receive("LayoutUpdate",
      { num: layout.num, room_lifetime: layout.room_lifetime, bodies: [body] });
    const { form_parts, ...bare } = fittedDesk;
    update({ ...bare, lifetime: "recycled" });
    expect(fittingBoxes()).toEqual(form_parts);
    update(bare);
    expect(fittingBoxes()).toBeUndefined();
    update(fittedDesk);
    expect(fittingBoxes()).toEqual(form_parts);
  });

  it("accepts the real MOO front/pose/finish projection and matching physical updates", () => {
    room.receive("Layout", nativeFront);
    const actual = useRoomStore.getState().roomLayout;
    const chair = actual?.things[0];
    expect(actual && roomFinish(actual, "floor")).toEqual({ name: "oak" });
    expect(actual && roomFinish(actual, "wall")).toEqual({ name: "drywall" });
    expect(chair?.front?.direction).toBe("north");
    expect(chair?.pose?.dimensions_m).toEqual([0.6, 0.6, 0.65]);
    if (!chair?.pose || !actual) throw new Error("missing native physical record");
    room.receive("LayoutUpdate", { num: actual.num, room_lifetime: actual.room_lifetime,
      bodies: [{ id: chair.id, lifetime: chair.lifetime, pose: chair.pose, shapes: chair.shapes, front: chair.front }] });
    expect(useRoomStore.getState().roomLayout?.things[0].pose).toEqual(chair.pose);
  });

  it("keeps the layout when Room.Info repeats its room, and drops it for another room", () => {
    room.receive("Layout", sampleLayout());
    room.receive("Info", info(1234));
    expect(useRoomStore.getState().roomLayout?.num).toBe(1234);
    room.receive("Info", info(1235));
    expect(useRoomStore.getState().roomLayout).toBeNull();
  });

  it("is cleared by a reset", () => {
    room.receive("Layout", sampleLayout());
    room.reset();
    expect(useRoomStore.getState().roomLayout).toBeNull();
  });

  it("keeps acoustic membership separate from the physical room", () => {
    room.receive("Layout", sampleLayout());
    const spatial = new GMCPClientSpatial(client as never);
    spatial.receive("EntityLeave", { entityId: "#5678" });
    spatial.receive("EntityEnter", { entity: { id: "#unseen", position: [0, 0, 0] } });
    expect(useRoomStore.getState().roomLayout).toEqual(sampleLayout());
  });

  const body = () => ({
    id: "#5678", lifetime: "thing-1",
    pose: { centre_m: [1, 1, 0.5], dimensions_m: [1, 1, 1], body_quaternion: [1, 0, 0, 0], box: true },
    shapes: [{ box: [[0.5, 1.5], [0.5, 1.5], [0, 1]] }],
    front: { axis: [0, -1, 0], yaw: 0, direction: "south" },
  } satisfies import("./Room").LayoutBody);

  function currentLayout() {
    const layout = sampleLayout();
    layout.room_lifetime = "room-1";
    layout.things = layout.things.map((thing) => ({ ...thing, lifetime: "thing-1" }));
    room.receive("Layout", layout);
    return layout;
  }

  it("takes what somebody here is doing, each time anew, and drops it malformed or for anyone else", () => {
    currentLayout();
    const person = useRoomStore.getState().roomLayout?.things.find((thing) => thing.id === "#5678");
    const action = { num: 1234, room_lifetime: "room-1", id: "#5678", lifetime: person?.lifetime, action: "work", name: "crop_harvest", seconds: 6.5, target: "#9",
      motion: { period: 1.25, parts: [{ part: "torso", keys: [[0, [0.6, 0, 0]]] }] } };
    const current = () => useRoomStore.getState().roomAction;
    for (const bad of [{ ...action, seconds: -1 }, { ...action, seconds: "6" }, { ...action, name: 3 }, { ...action, target: 9 }, { ...action, motion: {} },
      { ...action, motion: { period: 1, parts: [{ part: "head", keys: [[0.5, [0, 0, 0]], [0.2, [0, 0, 0]]] }] } },
      { ...action, room_lifetime: "gone" }, { ...action, lifetime: "gone" }, { ...action, id: "#77" }, { ...action, num: 1 }, null]) {
      room.receive("Action", bad);
      expect(current()).toBeNull();
    }
    room.receive("Action", action);
    const first = current();
    expect(first).toEqual(action);
    room.receive("Action", { ...action });
    expect(current()).toEqual(action);
    expect(current()).not.toBe(first);
    room.receive("Action", { ...action, tool: SWORD });
    expect(current()).toEqual({ ...action, tool: SWORD });
    room.receive("Action", { ...action, tool: { ...SWORD, grip: undefined } });
    expect(current(), "the body moves without a tool that cannot be drawn").toEqual(action);
  });

  it("reads an action as the live game sent it (captured 2026-12-24)", () => {
    const live = JSON.parse('{"action":"work","id":"#11791","lifetime":"99263738-564e-4322-a94d-fcc986008078","name":"crop_harvest","num":15229,"room_lifetime":"59a8a11d-3005-404e-8013-37d94077fd68","seconds":2.5}');
    const layout = sampleLayout();
    useRoomStore.getState().setRoomLayout({ ...layout, num: live.num, room_lifetime: live.room_lifetime, things: [{ ...layout.things[0], id: live.id, lifetime: live.lifetime }] });
    room.receive("Action", live);
    expect(useRoomStore.getState().roomAction).toEqual(live);
  });

  it("applies body data only to an existing matching incarnation", () => {
    currentLayout();
    const changed = body();
    room.receive("LayoutUpdate", { num: 1234, room_lifetime: "room-1", bodies: [changed] });
    const actual = useRoomStore.getState().roomLayout?.things.find((thing) => thing.id === "#5678");
    expect(actual?.pose).toEqual(changed.pose);
    expect(actual?.shapes).toEqual(changed.shapes);
    expect(actual?.front).toEqual(changed.front);
    const kept = useRoomStore.getState().roomLayout;
    room.receive("LayoutUpdate", { num: 1234, room_lifetime: "room-1", bodies: [{ ...changed, lifetime: "replacement" }, { ...changed, id: "#new" }] });
    expect(useRoomStore.getState().roomLayout).toBe(kept);
  });

  it("keeps worn parts it can draw, drops a garment's parts it cannot (keeping the garment and the person), and drops held things and stands it cannot read", () => {
    const person = armouredPerson("#5", 0);
    const helm = person.appearance?.garments?.find((g) => g.name === HELM.name);
    const badHelm = { ...HELM, form_parts: [...(HELM.form_parts ?? []), { ...HELM.form_parts?.[0], frame: "tail" }] };
    const badSleeves = { ...SLEEVES, form_parts: [{ ...SLEEVES.form_parts?.[0], basis: [[1, 0, 0], [0, 0, 0], [0, 0, 1]] }] };
    const appearance = {
      ...person.appearance,
      garments: [...(person.appearance?.garments ?? []), badHelm, badSleeves],
      held: [SWORD, { ...SWORD, grip: { center: [0, 0, 0], axis: [2, 0, 0] } }, { ...SWORD, form_parts: [] }, { ...SWORD, hand: "tail" }],
    };
    room.receive("Layout", {
      ...sampleLayout(),
      things: [
        { ...person, appearance },
        armourStand("#6", 1),
        { ...armourStand("#7", 2), stand: { held: [SWORD] } },
        { ...armourStand("#8", 3), stand: { garments: [badSleeves], held: "sword" } },
      ],
    });
    const things = useRoomStore.getState().roomLayout?.things ?? [];
    const garments = things[0].appearance?.garments ?? [];
    expect(garments).toHaveLength((person.appearance?.garments?.length ?? 0) + 2);
    expect(garments.find((g) => g.name === HELM.name && g.form_parts)).toEqual(helm);
    // The broken copies keep their name, areas, layer and colour, so they colour their areas as before.
    expect(garments.slice(-2)).toEqual([
      { name: HELM.name, areas: HELM.areas, layer: HELM.layer, colour: HELM.colour },
      { name: SLEEVES.name, areas: SLEEVES.areas, layer: SLEEVES.layer, colour: SLEEVES.colour },
    ]);
    expect(things[0].appearance?.held).toEqual([SWORD]);
    expect(things[1].stand?.garments).toEqual(ARMOUR);
    expect(things[2].stand).toBeUndefined();
    expect(things[3].stand).toEqual({ garments: [{ name: SLEEVES.name, areas: SLEEVES.areas, layer: SLEEVES.layer, colour: SLEEVES.colour }], held: undefined });
  });

  it("says why a worn or held thing is not drawn, garment by garment", () => {
    const person = armouredPerson("#5", 0);
    expect(wornProblems(person)).toEqual([]);
    const appearance = {
      ...person.appearance,
      garments: [{ ...HELM, form_parts: [{ ...HELM.form_parts?.[0], frame: "tail" }] }],
      held: [{ ...SWORD, grip: { center: [0, 0, 0], axis: [2, 0, 0] } }],
    };
    expect(wornProblems({ appearance, stand: { held: [] } as never })).toEqual([
      `appearance garment 0 (${HELM.name}): parts not drawn, coloured by area: part 0: "frame" "tail" is not a body frame (${FRAME_NAMES.join(", ")})`,
      `appearance held 0 (${SWORD.name}): not drawn: "grip" must be {"center": three numbers, "axis": a unit vector}`,
      '"stand" not drawn: it must be {"garments": [...], "held"?: [...], "frames"?: [...]}',
    ]);
  });

  it("rejects other rooms and old room incarnations", () => {
    const layout = currentLayout();
    room.receive("LayoutUpdate", { num: 999, room_lifetime: "room-1", bodies: [body()] });
    room.receive("LayoutUpdate", { num: 1234, room_lifetime: "old-room", bodies: [body()] });
    room.receive("Info", info(999));
    room.receive("Layout", layout);
    expect(useRoomStore.getState().roomLayout).toBeNull();
  });

  it("keeps the last valid scene when a body update is malformed", () => {
    const layout = currentLayout();
    const valid = body();
    for (const invalid of [
      { ...valid, pose: { ...valid.pose, centre_m: [NaN, 0, 0] } },
      { ...valid, pose: { ...valid.pose, body_quaternion: [0, 0, 0, 0] } },
      { ...valid, shapes: [{ box: [[2, 1], [0, 1], [0, 1]] }] },
    ]) room.receive("LayoutUpdate", { num: 1234, room_lifetime: "room-1", bodies: [invalid] });
    expect(useRoomStore.getState().roomLayout).toEqual(layout);
  });
});

describe("mesh parts", () => {
  const good = {
    shape: "mesh", center: [0, 0, 0.5], size: [0.4, 0.3, 0.2],
    mesh: "https://mongoose.world/cad/mesh/0123456789abcdef.json", tris: 12,
    hull: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [1, 1, 1]],
  };

  it("accepts a mesh part with its file's URL, triangle count and hull", () => {
    expect(formPartProblem(good)).toBeUndefined();
    expect(formPartProblem({ ...good, tris: 20000, basis: [[0, 1, 0], [-1, 0, 0], [0, 0, 1]] })).toBeUndefined();
  });

  it("refuses each malformed mesh field with its reason", () => {
    const cases: Array<[Record<string, unknown>, RegExp]> = [
      [{ mesh: undefined }, /"mesh" must be the URL/],
      [{ mesh: "https://evil.example/cad/mesh/0123456789abcdef.json" }, /"mesh" must be the URL/],
      [{ mesh: "http://mongoose.world/cad/mesh/0123456789abcdef.json" }, /"mesh" must be the URL/],
      [{ mesh: "https://mongoose.world/cad/mesh/0123456789ABCDEF.json" }, /"mesh" must be the URL/],
      [{ mesh: "https://mongoose.world/cad/mesh/0123456789abcdeg.json" }, /"mesh" must be the URL/],
      [{ mesh: "https://mongoose.world/cad/mesh/0123456789abcde.json" }, /"mesh" must be the URL/],
      [{ mesh: "https://mongoose.world/cad/mesh/0123456789abcdef.json?x" }, /"mesh" must be the URL/],
      [{ tris: 0 }, /"tris" must be a whole number from 1 to 20000/],
      [{ tris: 20001 }, /"tris"/],
      [{ tris: 1.5 }, /"tris"/],
      [{ tris: "12" }, /"tris"/],
      [{ tris: undefined }, /"tris"/],
      [{ hull: [[0, 0, 0], [1, 0, 0], [0, 1, 0]] }, /"hull" must be 4 to 64/],
      [{ hull: Array.from({ length: 65 }, (_, i) => [i / 64, 0.5, 0.5]) }, /"hull" must be 4 to 64/],
      [{ hull: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1.2]] }, /"hull"/],
      [{ hull: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, -0.1, 1]] }, /"hull"/],
      [{ hull: [[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 1]] }, /"hull"/],
      [{ hull: undefined }, /"hull"/],
      [{ arc: [0, Math.PI] }, /"arc" is only for/],
      [{ round: 0.01 }, /"round" is only for a box, not a mesh/],
      [{ wall: [0.01, 0.01, 0.01] }, /"wall" is not for a mesh/],
      [{ bevel: [0.001, 0.001] }, /"bevel" is only for an extrude, not a mesh/],
    ];
    for (const [change, reason] of cases) expect(formPartProblem({ ...good, ...change })).toMatch(reason);
  });
});
