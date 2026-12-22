import { beforeEach, describe, expect, it, vi } from "vitest";

const announce = vi.hoisted(() => vi.fn());
vi.mock("@react-aria/live-announcer", () => ({ announce }));

import { useMapStore } from "../stores/mapStore";
import { nearestUnexplored, retrace } from "./mapGraph";
import { cancelWalk, routeTo, startRoute, startWalk, walkArrived, walkBlocked } from "./walker";

const sender = { sendCommand: vi.fn() };
/** A loop 1-2-3-1, a one-way drop from 3 to 4, and an unvisited way on from 2 and from 4. Rooms 2 and 4 share a name. */
const ROOMS = {
  1: { num: 1, name: "Square", area: "Town", exits: { n: 2, e: 3 } },
  2: { num: 2, name: "Lane", area: "Town", exits: { s: 1, e: 3, up: 90 } },
  3: { num: 3, name: "Gate", area: "Town", exits: { w: 1, d: 4 } },
  4: { num: 4, name: "Lane", area: "Pit", exits: { n: 91, out: 1 } },
};
const arrive = (num: keyof typeof ROOMS, exits: Record<string, number> = ROOMS[num].exits) => {
  useMapStore.getState().recordVisit({ ...ROOMS[num], exits });
  walkArrived(sender, num);
};
const state = () => useMapStore.getState();
const said = () => announce.mock.calls.at(-1)?.[0];

beforeEach(() => {
  const kept = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => kept.get(key) ?? null,
    setItem: (key: string, value: string) => kept.set(key, value),
    removeItem: (key: string) => kept.delete(key),
  });
  vi.clearAllMocks();
  useMapStore.setState({ owner: "a", map: { rooms: {} }, currentRoomId: null, walk: null, trail: [] });
  for (const num of [1, 2, 3, 4] as const) arrive(num);
});

describe("going back", () => {
  it("keeps the rooms behind the player, and shortens as they go back", () => {
    expect(state().trail).toEqual([1, 2, 3, 4]);
    arrive(1);
    arrive(2);
    arrive(2);
    expect(state().trail).toEqual([1, 2, 3, 4, 1, 2]);
    arrive(1);
    expect(state().trail).toEqual([1, 2, 3, 4, 1]);
  });

  it("goes back only by exits known to lead there, and never makes one up", () => {
    // 4 has no exit to 3; it was reached by a one-way drop.
    expect(retrace(state().map, state().trail, 0)).toEqual({ steps: [], blockedBefore: 3 });
    // 3 leads back to 1, but 2 was before it, and no exit of 3 leads to 2.
    expect(retrace(state().map, [1, 2, 3], 0)).toEqual({ steps: [], blockedBefore: 2 });
    expect(retrace(state().map, [3, 1, 2], 0)).toEqual({ steps: [{ key: "s", to: 1 }, { key: "e", to: 3 }] });
  });

  it("forgets the trail when another character signs in, and keeps each one's landmarks", () => {
    state().setLandmark(2, " home ");
    arrive(1);
    expect(state().map.landmarks).toEqual({ 2: "home" });
    state().setOwner("b");
    expect(state().trail).toEqual([1]);
    expect(state().map.landmarks).toBeUndefined();
    state().setOwner("a");
    expect(state().map.landmarks).toEqual({ 2: "home" });
    state().setLandmark(2, "");
    expect(state().map.landmarks).toEqual({});
  });
});

it("finds the nearest known rooms with exits not tried, and nothing past them", () => {
  const found = nearestUnexplored(state().map, 1, 8);
  expect(found.map(({ room, steps, exits }) => [room.id, steps, exits])).toEqual([[2, 1, ["u"]], [4, 2, ["n"]]]);
  expect(nearestUnexplored(state().map, 1, 1)).toHaveLength(1);
});

describe("guidance", () => {
  const guide = (to: number) => startRoute(sender, routeTo(to) as Exclude<ReturnType<typeof routeTo>, string>, true);

  it("says each step once the one before is confirmed, and sends nothing", () => {
    arrive(1);
    expect(guide(4)).toBe("Guiding you to Lane, 2 steps. Go east to Gate.");
    // The same room again: the player has not moved.
    arrive(1);
    expect(announce).not.toHaveBeenCalled();
    arrive(3);
    expect(said()).toBe("Go down to Lane. 1 step left.");
    arrive(4);
    expect(said()).toBe("Arrived at Lane.");
    expect(state().walk).toBeNull();
    expect(sender.sendCommand).not.toHaveBeenCalled();
  });

  it.each([
    ["another room", () => arrive(2), "Guidance stopped: you are in Lane, not where the map expected."],
    ["no such exit", () => walkBlocked("e"), "Guidance stopped: there is no exit east."],
    ["an exit gone", () => arrive(1, { n: 2 }), "Guidance stopped: Square has no exit east now."],
    ["an exit that leads elsewhere", () => arrive(1, { n: 2, e: 7 }), "Guidance stopped: the exit east from Square leads somewhere else now."],
    ["the player", () => cancelWalk(), "Guidance stopped."],
  ])("stops for %s", (_, happen, words) => {
    arrive(1);
    guide(4);
    happen();
    expect(said()).toBe(words);
    expect(state().walk).toBeNull();
  });
});

it("does not take the same room sent twice for a wrong arrival of the automatic walk", () => {
  arrive(1);
  startWalk(sender, 4);
  arrive(1);
  arrive(3);
  arrive(3);
  arrive(4);
  expect(sender.sendCommand.mock.calls).toEqual([["e"], ["d"]]);
  expect(said()).toBe("Arrived at Lane.");
});
