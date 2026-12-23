import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@react-aria/live-announcer", () => ({ announce: vi.fn() }));

import type MudClient from "./client";
import { CALL_EVERY_MS, followGuide } from "./guideCall";
import { cancelWalk, startRoute, walkArrived } from "./map/walker";
import { useMapStore } from "./stores/mapStore";
import { useRoomStore } from "./stores/roomStore";
import { useSpatialStore } from "./stores/spatialStore";
import { useSurveyStore } from "./survey";

const north = { name: "door.m4a", type: "sound", position: [0, 4, 0] };
const hatch = { name: "hatch.m4a", type: "sound", position: [1, 0, 0] };

const media = { playGuideCall: vi.fn(), stopGuideCall: vi.fn(), playTone: vi.fn() };
const client = { gmcp: { handlers: { "Client.Media": media } }, media: { paused: false } };
const sender = { sendCommand: vi.fn() };
let stop: () => void;

/** Room.Info, as createConfiguredClient handles it: the room store first, then the map and the walk. */
function arrive(num: number, exits: Record<string, number>, earcons: Record<string, unknown> = {}) {
  const info = { num, name: `Room ${num}`, area: "Town", exits, earcons };
  useRoomStore.getState().setRoomInfo(info as never);
  useMapStore.getState().recordVisit(info);
  walkArrived(sender, num);
}
const guide = (guided = true) => startRoute(sender, [{ key: "n", to: 2 }, { key: "hatch", to: 3 }], guided);

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  client.media.paused = false;
  useMapStore.setState({ owner: "", map: { rooms: {} }, currentRoomId: null, walk: null, trail: [] });
  useRoomStore.getState().reset();
  useSurveyStore.setState({ running: false });
  useSpatialStore.setState(useSpatialStore.getInitialState());
  stop = followGuide(client as unknown as MudClient);
  arrive(1, { north: 2, south: 9 }, { north, south: { name: "wrong.m4a" } });
});

afterEach(() => {
  stop();
  vi.useRealTimers();
});

describe("followGuide", () => {
  it("calls from the exit to take, at once and again until the player goes through it", () => {
    guide();
    expect(media.playGuideCall.mock.calls).toEqual([[north, north.position]]);
    vi.advanceTimersByTime(CALL_EVERY_MS * 2);
    expect(media.playGuideCall).toHaveBeenCalledTimes(3);
    expect(sender.sendCommand).not.toHaveBeenCalled();
  });

  it("calls from the next exit in the next room, and stops on arrival", () => {
    guide();
    media.playGuideCall.mockClear();
    arrive(2, { south: 1, hatch: 3 }, { south: north, hatch });
    expect(media.playGuideCall.mock.calls).toEqual([[hatch, hatch.position]]);
    arrive(3, { hatch: 2 }, { hatch });
    vi.advanceTimersByTime(CALL_EVERY_MS * 3);
    expect(media.playGuideCall).toHaveBeenCalledTimes(1);
    expect(media.stopGuideCall).toHaveBeenCalled();
  });

  it("stops when the player stops the guidance, and when the client shuts down", () => {
    guide();
    cancelWalk();
    vi.advanceTimersByTime(CALL_EVERY_MS * 3);
    expect(media.playGuideCall).toHaveBeenCalledTimes(1);
    guide();
    stop();
    vi.advanceTimersByTime(CALL_EVERY_MS * 3);
    expect(media.playGuideCall).toHaveBeenCalledTimes(2);
  });

  it("does not call on a walk the client takes by itself", () => {
    guide(false);
    vi.advanceTimersByTime(CALL_EVERY_MS * 3);
    expect(media.playGuideCall).not.toHaveBeenCalled();
  });

  it.each([
    ["sounds are paused", (on: boolean) => { client.media.paused = on; }],
    ["the room is being surveyed by ear", (on: boolean) => useSurveyStore.setState({ running: on })],
  ])("keeps quiet while %s, then goes on", (_, set) => {
    set(true);
    guide();
    vi.advanceTimersByTime(CALL_EVERY_MS * 2);
    expect(media.playGuideCall).not.toHaveBeenCalled();
    set(false);
    vi.advanceTimersByTime(CALL_EVERY_MS);
    expect(media.playGuideCall).toHaveBeenCalledTimes(1);
  });

  it("calls from the true direction of a far exit, but from near enough to hear", () => {
    // Ears at the middle of a big square, 1.6 m up; Web Audio's y is height and its z is north.
    useSpatialStore.setState({ listenerPosition: [0, 1.6, 0], listenerOrientation: { forward: [0, 0, 1], up: [0, 1, 0] } } as never);
    arrive(1, { north: 2 }, { north: { ...north, position: [30, 40, 1.6] } });
    guide();
    const [x, y, z] = media.playGuideCall.mock.calls[0][1];
    expect(x).toBeCloseTo(2.4);
    expect(y).toBeCloseTo(3.2);
    expect(z).toBeCloseTo(1.6);
  });

  it("sounds a tone at the doorway when the exit has no earcon, and nothing when it has no place either", () => {
    arrive(1, { north: 2 });
    guide();
    expect(media.playTone).not.toHaveBeenCalled();
    useRoomStore.setState({ roomLayout: {
      num: 1, size: [8, 8, 3], things: [], exits: [{ name: "north", at: [0, 4, 0], width: 1, facing: [0, 1, 0] }],
    } as never });
    useSpatialStore.setState({ listenerPosition: [0, 1.6, 0], listenerOrientation: { forward: [0, 0, -1], up: [0, 1, 0] } } as never);
    vi.advanceTimersByTime(CALL_EVERY_MS);
    expect(media.playGuideCall).not.toHaveBeenCalled();
    expect(media.playTone).toHaveBeenCalledTimes(1);
    const [x, y] = media.playTone.mock.calls[0][1];
    expect([x, y]).toEqual([0, 4]);
  });
});
