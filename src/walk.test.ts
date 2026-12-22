import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mockAnnounce } = vi.hoisted(() => ({ mockAnnounce: vi.fn() }));
vi.mock("@react-aria/live-announcer", () => ({ announce: mockAnnounce }));

import { mongooseToWebAudioVector } from "./audio/mongooseCoordinates";
import { GMCPClientKeystrokes } from "./gmcp/Client/Keystrokes";
import { GamepadInput } from "./gamepad/GamepadInput";
import { useInputStore } from "./stores/inputStore";
import { useItemsStore } from "./stores/itemsStore";
import { useKeystrokesStore } from "./stores/keystrokesStore";
import { useRoomStore } from "./stores/roomStore";
import { useSpatialStore } from "./stores/spatialStore";
import { stickCommand, Walker } from "./walk";

const said = () => mockAnnounce.mock.lastCall?.[0];
const stand = (x: number, y: number, facing: [number, number, number] = [0, 1, 0]) => useSpatialStore.setState({
  listenerPosition: mongooseToWebAudioVector([x, y, 1.6]),
  listenerOrientation: { forward: mongooseToWebAudioVector(facing) },
} as never);
const enterRoom = (num: number, layout = true) => {
  useRoomStore.getState().setRoomInfo({ num, name: "Hall", area: "", exits: {} } as never);
  if (layout) useRoomStore.getState().setRoomLayout({ num, size: [6, 6, 3], exits: [], things: [] } as never);
};

describe("walking keys", () => {
  let client: { gmcp: object; sendCommand: ReturnType<typeof vi.fn> };
  let handler: GMCPClientKeystrokes;
  let input: HTMLTextAreaElement;
  const playTap = vi.fn();
  const key = (name: string, init: KeyboardEventInit = {}) => {
    const event = new KeyboardEvent("keydown", { key: name, code: name === " " ? "Space" : name, bubbles: true, cancelable: true, ...init });
    input.dispatchEvent(event);
    return event;
  };
  const letGo = (name: string) => input.dispatchEvent(new KeyboardEvent("keyup", { key: name, code: name, bubbles: true }));
  const keysMode = () => key("H", { code: "KeyH", altKey: true, shiftKey: true });
  const sent = () => client.sendCommand.mock.calls.map(([command]) => command);

  beforeEach(() => {
    vi.useFakeTimers();
    mockAnnounce.mockClear();
    playTap.mockClear();
    useKeystrokesStore.getState().clearLayers();
    useItemsStore.getState().reset();
    useRoomStore.getState().reset();
    document.body.innerHTML = '<textarea id="command-input"></textarea>';
    input = document.querySelector("textarea") as HTMLTextAreaElement;
    client = {
      gmcp: { send: vi.fn(), handlers: { "Client.Media": { playEarcon: vi.fn(), playTone: vi.fn(), playTap } } },
      sendCommand: vi.fn(),
    };
    handler = new GMCPClientKeystrokes(client as never);
    enterRoom(1);
    stand(0, 0);
  });

  afterEach(() => {
    handler.shutdown();
    useSpatialStore.getState().reset();
    useRoomStore.getState().reset();
    vi.useRealTimers();
  });

  it("steps, turns and sidesteps in keys mode, literally, and leaves the draft alone", () => {
    useInputStore.getState().setText("half a line");
    expect(key("ArrowUp").defaultPrevented).toBe(false);
    keysMode();
    expect(said()).toBe("Keys mode on: Walking");
    for (const [name, init] of [["ArrowUp"], ["ArrowDown"], ["ArrowLeft"], ["ArrowRight"],
      ["ArrowLeft", { shiftKey: true }], ["ArrowRight", { shiftKey: true }], ["ArrowUp", { shiftKey: true }]] as const) {
      key(name, init);
      letGo(name);
    }
    expect(client.sendCommand.mock.calls).toEqual(["move forward", "move backward", "turn -45", "turn 45",
      "move left", "move right", "forward"].map(command => [command, { answer: true }]));
    expect(useInputStore.getState().text).toBe("half a line");
  });

  it("says what is ahead without sending anything", () => {
    keysMode();
    key(" ");
    expect(said()).toBe("north wall, 3.0 m, ahead");
    expect(client.sendCommand).not.toHaveBeenCalled();
  });

  it("taps the wall ahead only within reach", () => {
    useRoomStore.getState().setRoomLayout({
      num: 1, size: [6, 6, 3], exits: [], things: [], finishes: { wall: { name: "brick", surface: {
        kind: "granular", feature_m: 0.002, relief_m: 0.0005, roughness: 0.9, roughness_spread: 0.1, colour_spread: 0.1 } } },
    } as never);
    keysMode();
    key(" ", { shiftKey: true });
    expect(said()).toBe("north wall is out of reach, 3.0 m away");
    stand(0, 2.5);
    key(" ", { shiftKey: true });
    expect(said()).toBe("north wall: brick, grainy, rough");
    expect(playTap.mock.calls).toEqual([["stone", [expect.any(Number), 3, 1.6]]]);
    expect(client.sendCommand).not.toHaveBeenCalled();
  });

  it("takes the next step of a held key only when the last is done, and stops when it is let go", () => {
    keysMode();
    key("ArrowUp");
    expect(key("ArrowUp", { repeat: true }).defaultPrevented).toBe(true);
    vi.advanceTimersByTime(1000);
    stand(0, 0.5);
    vi.advanceTimersByTime(1000);
    expect(sent()).toHaveLength(1);
    stand(0, 1);
    vi.advanceTimersByTime(200);
    expect(sent()).toHaveLength(2);
    letGo("ArrowUp");
    stand(0, 2);
    vi.advanceTimersByTime(1000);
    expect(sent()).toHaveLength(2);
  });

  it("ends a held walk that gets nowhere, and keeps the held key out of the command box", () => {
    keysMode();
    key("ArrowUp");
    vi.advanceTimersByTime(5000);
    stand(0, 1);
    vi.advanceTimersByTime(1000);
    expect(sent()).toHaveLength(1);
    expect(key("ArrowUp", { repeat: true }).defaultPrevented).toBe(true);
  });

  it("ends a held walk in the next room, and keeps keys mode while its layout is on the way", () => {
    keysMode();
    key("ArrowUp");
    enterRoom(2, false);
    stand(0, -2);
    vi.advanceTimersByTime(1000);
    expect(sent()).toHaveLength(1);
    enterRoom(2);
    vi.advanceTimersByTime(5000);
    expect(useKeystrokesStore.getState().keysMode).toBe(true);
    enterRoom(3, false);
    vi.advanceTimersByTime(5000);
    expect(said()).toBe("Walking keys removed. Keys mode off");
    expect(useKeystrokesStore.getState().layers).toEqual([]);
  });

  it("turns again once the character has come round", () => {
    keysMode();
    key("ArrowRight");
    vi.advanceTimersByTime(10000);
    stand(0, 0, [Math.SQRT1_2, Math.SQRT1_2, 0]);
    vi.advanceTimersByTime(200);
    expect(sent()).toEqual(["turn 45", "turn 45"]);
  });

  it("gives way to a layer the server sends, and is not reported to the server or taken by UnbindAll", () => {
    handler.receiveRegisteredMessage("Layer", {
      id: "#9", label: "Helm", modal: true, bindings: [{ key: "ArrowUp", modifiers: [], command: "climb", label: "Climb" }],
    });
    keysMode();
    key("ArrowUp");
    expect(client.sendCommand.mock.calls).toEqual([["climb"]]);
    expect(handler.listBindings()).toHaveLength(1);
    handler.receiveRegisteredMessage("UnbindAll", {});
    letGo("ArrowUp");
    key("ArrowUp");
    expect(sent()).toEqual(["climb", "move forward"]);
  });

  it("is in key help", () => {
    keysMode();
    key("F1", { altKey: true, shiftKey: true });
    key("ArrowLeft", { shiftKey: true });
    expect(said()).toBe("Shift+Left Arrow: Sidestep left");
  });
});

describe("walking with sticks", () => {
  const pad = (axes: number[], mapping = "standard") => ({ axes, mapping, connected: true, buttons: [], index: 0, id: "pad" }) as unknown as Gamepad;

  it("reads the stick pushed furthest", () => {
    expect([pad([0, -1, 0]), pad([0.1, 0.9, 0]), pad([-0.8, 0.2, 0]), pad([0, -0.6, 0.9]), pad([0, 0.4, 0]), pad([0, -1, 0], "")]
      .map(gamepad => stickCommand([gamepad]))).toEqual(["move forward", "move backward", "move left", "turn 45", undefined, undefined]);
  });

  it("walks while the stick is held whatever is typed, and does not start again by itself", () => {
    vi.useFakeTimers();
    enterRoom(1);
    stand(0, 0);
    const sendCommand = vi.fn();
    const walker = new Walker({ sendCommand } as never);
    walker.stick("move forward");
    walker.keyChanged();
    stand(0, 1);
    vi.advanceTimersByTime(200);
    expect(sendCommand).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(5000);
    walker.stick("move forward");
    stand(0, 2);
    vi.advanceTimersByTime(5000);
    expect(sendCommand).toHaveBeenCalledTimes(2);
    walker.stick(undefined);
    walker.stick("move forward");
    expect(sendCommand).toHaveBeenCalledTimes(3);
    walker.stop();
    vi.useRealTimers();
  });

  it("leaves the sticks to a layer with axes, and to nothing while the page is away", () => {
    const walk = vi.fn();
    const state = { layers: [] as unknown[], active: true };
    const gamepad = pad([0, -1, 0]);
    const input = new GamepadInput({
      getGamepads: () => [gamepad], layers: () => state.layers as never, assignments: () => ({}), active: () => state.active,
      send: vi.fn(), pad: vi.fn(), walk,
    });
    input.poll(0);
    state.active = false;
    input.poll(50);
    state.active = true;
    state.layers = [{ id: "#1", label: "Car", modal: false, bindings: [], axes: [
      { name: "steer", label: "Steer", min: -1, max: 1, step: 0.1, centre: "zero", command: "steer {steer}" }] }];
    input.poll(100);
    expect(walk.mock.calls).toEqual([[[gamepad]], [[]], [[]]]);
  });
});
