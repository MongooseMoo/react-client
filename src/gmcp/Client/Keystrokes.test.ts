import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mockAnnounce } = vi.hoisted(() => ({ mockAnnounce: vi.fn() }));

vi.mock("@react-aria/live-announcer", () => ({
  announce: mockAnnounce,
}));

import { useInputStore } from "../../stores/inputStore";
import { useItemsStore } from "../../stores/itemsStore";
import { hapticsService } from "../../HapticsService";
import { useRoomStore } from "../../stores/roomStore";
import { useSpatialStore } from "../../stores/spatialStore";
import { mongooseToWebAudioVector } from "../../audio/mongooseCoordinates";
import { useKeystrokesStore } from "../../stores/keystrokesStore";
import { usePreferences } from "../../stores/preferencesStore";
import { GMCPClientKeystrokes } from "./Keystrokes";

function createMockClient() {
  return {
    gmcp: { send: vi.fn(), handlers: { "Client.Media": { playEarcon: vi.fn(), playTone: vi.fn(), playTap: vi.fn() }, "Client.Haptics": { handleActuate: vi.fn() } } },
    sendCommand: vi.fn(),
  };
}

const scrabbleLayer = {
  id: "#4936",
  label: "Scrabble",
  modal: true,
  bindings: [
    { key: "ArrowLeft", modifiers: [], command: "press left on #4936", label: "Cursor left" },
    { key: "p", modifiers: [], command: "press p on #4936", label: "Place the selected tile" },
    { key: "s", modifiers: ["ctrl"], command: "status", label: "Ship status", autosend: false },
  ],
};

const helmLayer = {
  id: "#12",
  label: "Helm console",
  bindings: [
    { key: "s", modifiers: ["ctrl"], command: "scan", label: "Scan" },
    { key: "w", modifiers: ["ctrl"], command: "warp", label: "Warp" },
    { key: "F2", modifiers: ["alt"], command: "shields", label: "Shields" },
  ],
};

function press(target: Element, init: KeyboardEventInit): KeyboardEvent {
  const event = new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...init });
  target.dispatchEvent(event);
  return event;
}

const ctrlS = { key: "s", code: "KeyS", ctrlKey: true };
const altShiftH = { key: "H", code: "KeyH", altKey: true, shiftKey: true };

function element(id: string): HTMLElement {
  const found = document.getElementById(id);
  if (!found) throw new Error(`no #${id}`);
  return found;
}

describe("GMCPClientKeystrokes", () => {
  let client: ReturnType<typeof createMockClient>;
  let handler: GMCPClientKeystrokes;

  beforeEach(() => {
    mockAnnounce.mockClear();
    usePreferences.setState({ keystrokes: {} });
    useKeystrokesStore.getState().clearLayers();
    useInputStore.getState().clear();
    document.body.innerHTML = `
      <textarea id="command-input" aria-label="Command"></textarea>
      <div id="output" class="output" role="region" tabindex="0"><p id="line">line</p></div>
      <textarea id="notes" aria-label="Notes"></textarea>
      <dialog open><button id="dialog-button" type="button">OK</button></dialog>
    `;
    client = createMockClient();
    handler = new GMCPClientKeystrokes(client as never);
  });

  afterEach(() => {
    handler.shutdown();
    document.body.innerHTML = "";
  });

  describe("older messages", () => {
    it("fires a binding sent with the ctrl modifier", () => {
      handler.receiveRegisteredMessage("Bind", { key: "s", modifiers: ["ctrl"], command: "status", autosend: true });

      const event = press(document.body, ctrlS);

      expect(client.sendCommand).toHaveBeenCalledWith("status");
      expect(event.defaultPrevented).toBe(true);
    });

    it("keeps a Layer's pad buttons and axes apart from its keys", () => {
      const throttle = { name: "throttle", label: "Throttle", min: 0, max: 100, step: 10, unit: "per cent", centre: "hold", command: "throttle {throttle}" };
      handler.receiveRegisteredMessage("Layer", {
        id: "#64763",
        label: "Flight controls",
        modal: false,
        bindings: [
          { key: "s", modifiers: ["ctrl"], command: "start", label: "Start" },
          { pad: "a", modifiers: [], command: "takeoff", label: "Take off", autosend: true },
        ],
        axes: [throttle],
      });

      const [layer] = useKeystrokesStore.getState().layers;
      expect(layer.bindings).toEqual([{ key: "s", modifiers: ["ctrl"], command: "start", label: "Start", autosend: true }]);
      expect(layer.pads).toEqual([{ pad: "a", command: "takeoff", label: "Take off", autosend: true }]);
      expect(layer.axes).toEqual([throttle]);
      expect(mockAnnounce).toHaveBeenCalledWith("Flight controls keys: 1", "assertive", 2000);
    });

    it("keeps Bind, Unbind and Bind_all on the server keys layer", () => {
      handler.receiveRegisteredMessage("Bind", { key: "F1", modifiers: ["alt"], command: "look", autosend: true });
      handler.receiveRegisteredMessage("Bind", { key: "F3", modifiers: ["alt"], command: "score", autosend: true });
      handler.receiveRegisteredMessage("Unbind", { key: "f1", modifiers: ["option"] });

      expect(useKeystrokesStore.getState().layers).toEqual([
        {
          id: "",
          label: "Server keys",
          modal: false,
          bindings: [{ key: "F3", modifiers: ["alt"], command: "score", autosend: true }],
        },
      ]);

      handler.receiveRegisteredMessage("Bind_all", {
        bindings: [{ key: "F4", modifiers: ["alt"], command: "who" }],
      });
      expect(useKeystrokesStore.getState().layers[0].bindings).toEqual([
        { key: "F4", modifiers: ["alt"], command: "who", autosend: true },
      ]);
      expect(mockAnnounce).not.toHaveBeenCalled();
    });

    it("replaces a Bind for the same key", () => {
      handler.receiveRegisteredMessage("Bind", { key: "F1", modifiers: ["alt"], command: "look", autosend: true });
      handler.receiveRegisteredMessage("Bind", { key: "f1", modifiers: ["option"], command: "glance", autosend: true });

      expect(useKeystrokesStore.getState().layers[0].bindings.map((binding) => binding.command)).toEqual([
        "glance",
      ]);
    });

    it("removes every layer on UnbindAll", () => {
      handler.receiveRegisteredMessage("Layer", helmLayer);
      handler.receiveRegisteredMessage("Bind", { key: "F1", modifiers: ["alt"], command: "look", autosend: true });

      handler.receiveRegisteredMessage("UnbindAll", {});

      expect(useKeystrokesStore.getState().layers).toEqual([]);
    });

    it("answers ListBindings with every binding of every layer and its layer id", () => {
      handler.receiveRegisteredMessage("Bind", { key: "F1", modifiers: ["alt"], command: "look", autosend: true });
      handler.receiveRegisteredMessage("Layer", scrabbleLayer);

      handler.receiveRegisteredMessage("ListBindings", {});

      expect(client.gmcp.send).toHaveBeenCalledTimes(1);
      const [name, payload] = client.gmcp.send.mock.calls[0];
      expect(name).toBe("Client.Keystrokes.BindingsList");
      expect(JSON.parse(payload)).toEqual([
        { id: "", key: "F1", modifiers: ["alt"], command: "look", autosend: true },
        { id: "#4936", key: "ArrowLeft", modifiers: [], command: "press left on #4936", label: "Cursor left", autosend: true },
        { id: "#4936", key: "p", modifiers: [], command: "press p on #4936", label: "Place the selected tile", autosend: true },
        { id: "#4936", key: "s", modifiers: ["ctrl"], command: "status", label: "Ship status", autosend: false },
      ]);
    });
  });

  describe("layers", () => {
    it("adds a layer, defaulting modal to false and autosend to true", () => {
      handler.receiveRegisteredMessage("Layer", helmLayer);

      expect(useKeystrokesStore.getState().layers).toEqual([
        {
          id: "#12",
          label: "Helm console",
          modal: false,
          bindings: helmLayer.bindings.map((binding) => ({ ...binding, autosend: true })),
        },
      ]);
    });

    it("announces a non-modal layer with the number of keys it installs", () => {
      handler.receiveRegisteredMessage("Layer", helmLayer);

      expect(mockAnnounce).toHaveBeenCalledWith("Helm console keys: 2", "assertive", 2000);
    });

    it("announces a modal layer and does not switch keys mode on", () => {
      handler.receiveRegisteredMessage("Layer", scrabbleLayer);

      expect(mockAnnounce).toHaveBeenCalledWith(
        "Scrabble keys available. Alt+Shift+H for keys mode.",
        "assertive",
        2000,
      );
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
    });

    it("does not announce a layer again when it is replaced", () => {
      handler.receiveRegisteredMessage("Layer", helmLayer);
      mockAnnounce.mockClear();

      handler.receiveRegisteredMessage("Layer", helmLayer);

      expect(mockAnnounce).not.toHaveBeenCalled();
    });

    it("removes a layer and says so, and ignores one that is not there", () => {
      handler.receiveRegisteredMessage("Layer", helmLayer);
      mockAnnounce.mockClear();

      handler.receiveRegisteredMessage("RemoveLayer", { id: "#12" });
      handler.receiveRegisteredMessage("RemoveLayer", { id: "#12" });

      expect(useKeystrokesStore.getState().layers).toEqual([]);
      expect(mockAnnounce).toHaveBeenCalledTimes(1);
      expect(mockAnnounce).toHaveBeenCalledWith("Helm console keys removed", "assertive", 2000);
    });

    it("switches keys mode off when the last modal layer goes", () => {
      handler.receiveRegisteredMessage("Layer", scrabbleLayer);
      handler.receiveRegisteredMessage("Layer", { ...scrabbleLayer, id: "#5000", label: "Chess" });
      press(element("command-input"), altShiftH);
      mockAnnounce.mockClear();

      handler.receiveRegisteredMessage("RemoveLayer", { id: "#4936" });
      expect(useKeystrokesStore.getState().keysMode).toBe(true);
      expect(mockAnnounce).toHaveBeenLastCalledWith("Scrabble keys removed", "assertive", 2000);

      handler.receiveRegisteredMessage("RemoveLayer", { id: "#5000" });
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
      expect(mockAnnounce).toHaveBeenLastCalledWith("Chess keys removed. Keys mode off", "assertive", 2000);
    });

    it("lets the layer that arrived last win a shared key", () => {
      handler.receiveRegisteredMessage("Layer", helmLayer);
      handler.receiveRegisteredMessage("Layer", scrabbleLayer);

      press(document.body, ctrlS);

      expect(useInputStore.getState().text).toBe("status");
      expect(client.sendCommand).not.toHaveBeenCalled();
    });

    it("uses the key the player chose for that layer and binding", () => {
      usePreferences.getState().setKeystrokeOverride("#12", "key:ctrl+s", { key: "j", modifiers: ["ctrl"] });
      handler.receiveRegisteredMessage("Layer", helmLayer);

      press(document.body, ctrlS);
      press(document.body, { key: "j", code: "KeyJ", ctrlKey: true });

      expect(client.sendCommand).toHaveBeenCalledTimes(1);
      expect(client.sendCommand).toHaveBeenCalledWith("scan");
    });

    it("fills words from the input box into the command", () => {
      handler.receiveRegisteredMessage("Layer", {
        id: "#1",
        label: "Mail",
        bindings: [{ key: "m", modifiers: ["ctrl"], command: "mail %2 to %1 (%*)", label: "Mail" }],
      });
      useInputStore.getState().setText("bob hello");

      press(document.body, { key: "m", code: "KeyM", ctrlKey: true });

      expect(client.sendCommand).toHaveBeenCalledWith("mail hello to bob (bob hello)");
    });

    it("clears every layer on reset", () => {
      handler.receiveRegisteredMessage("Layer", scrabbleLayer);
      useKeystrokesStore.getState().setKeysMode(true);

      handler.reset();

      expect(useKeystrokesStore.getState().layers).toEqual([]);
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
    });
  });

  describe("where keys work", () => {
    beforeEach(() => handler.receiveRegisteredMessage("Layer", helmLayer));

    it("fires in the command input, the output and on the page body", () => {
      press(element("command-input"), ctrlS);
      press(element("output"), ctrlS);
      press(element("line"), ctrlS);
      press(document.body, ctrlS);

      expect(client.sendCommand).toHaveBeenCalledTimes(4);
    });

    it("never fires in another text field or a dialog", () => {
      const inNotes = press(element("notes"), ctrlS);
      const inDialog = press(element("dialog-button"), ctrlS);

      expect(client.sendCommand).not.toHaveBeenCalled();
      expect(inNotes.defaultPrevented).toBe(false);
      expect(inDialog.defaultPrevented).toBe(false);
    });

    it("stops the key reaching the focused element's own handler", () => {
      const reached = vi.fn();
      element("command-input").addEventListener("keydown", reached);

      press(element("command-input"), ctrlS);

      expect(reached).not.toHaveBeenCalled();
    });

    it("never fires on auto-repeat", () => {
      press(document.body, { ...ctrlS, repeat: true });

      expect(client.sendCommand).not.toHaveBeenCalled();
    });
  });

  describe("keys mode", () => {
    beforeEach(() => {
      handler.receiveRegisteredMessage("Layer", scrabbleLayer);
      mockAnnounce.mockClear();
    });

    it("fires typing keys even when the command input has text", () => {
      press(document.body, altShiftH);
      useInputStore.getState().setText("half typed");

      const typed = press(element("command-input"), { key: "p", code: "KeyP" });

      expect(typed.defaultPrevented).toBe(true);
      expect(client.sendCommand).toHaveBeenCalledWith("press p on #4936");
    });

    it("switches keys mode off for a staged command and back on when it is sent", () => {
      handler.receiveRegisteredMessage("Layer", {
        id: "#7",
        label: "Yahtzee",
        modal: true,
        bindings: [{ key: "s", modifiers: ["shift"], command: "score ", label: "Score", autosend: false }],
      });
      press(document.body, altShiftH);

      press(element("command-input"), { key: "S", code: "KeyS", shiftKey: true });
      expect(useInputStore.getState().text).toBe("score ");
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
      expect(mockAnnounce).toHaveBeenLastCalledWith("Keys mode off", "assertive", 2000);

      const typed = press(element("command-input"), { key: "p", code: "KeyP" });
      expect(typed.defaultPrevented).toBe(false);

      expect(useKeystrokesStore.getState().commandSent()).toBe(true);
      expect(useKeystrokesStore.getState().keysMode).toBe(true);
      expect(useKeystrokesStore.getState().commandSent()).toBe(false);
    });

    it("does not turn keys mode back on after a staged command once the modal layers are gone", () => {
      handler.receiveRegisteredMessage("Layer", { ...scrabbleLayer, bindings: [
        { key: "s", modifiers: ["shift"], command: "score ", label: "Score", autosend: false },
      ] });
      press(document.body, altShiftH);
      press(element("command-input"), { key: "S", code: "KeyS", shiftKey: true });

      handler.receiveRegisteredMessage("RemoveLayer", { id: scrabbleLayer.id });

      expect(useKeystrokesStore.getState().commandSent()).toBe(false);
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
    });

    it("still fires a Ctrl binding while the command input has text", () => {
      handler.receiveRegisteredMessage("Layer", helmLayer);
      useInputStore.getState().setText("half typed");

      press(element("command-input"), ctrlS);

      expect(client.sendCommand).toHaveBeenCalled();
    });

    it("leaves typing keys to the command input until keys mode is on", () => {
      const typed = press(element("command-input"), { key: "p", code: "KeyP" });

      expect(client.sendCommand).not.toHaveBeenCalled();
      expect(typed.defaultPrevented).toBe(false);
    });

    it("turns on and off with Alt+Shift+H and says which layers it is for", () => {
      const toggle = press(element("command-input"), altShiftH);
      expect(toggle.defaultPrevented).toBe(true);
      expect(useKeystrokesStore.getState().keysMode).toBe(true);
      expect(mockAnnounce).toHaveBeenLastCalledWith("Keys mode on: Scrabble", "assertive", 2000);

      press(element("command-input"), { key: "p", code: "KeyP" });
      expect(client.sendCommand).toHaveBeenCalledWith("press p on #4936");

      press(element("output"), altShiftH);
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
      expect(mockAnnounce).toHaveBeenLastCalledWith("Keys mode off", "assertive", 2000);
    });

    it("matches Alt+Shift+H by the physical key", () => {
      press(document.body, { key: "˙", code: "KeyH", altKey: true, shiftKey: true });

      expect(useKeystrokesStore.getState().keysMode).toBe(true);
    });

    it("does not toggle on auto-repeat or where keys do not work", () => {
      press(document.body, { ...altShiftH, repeat: true });
      press(element("notes"), altShiftH);

      expect(useKeystrokesStore.getState().keysMode).toBe(false);
    });

    it("never lets an unbound key type in keys mode, and lets Enter send", () => {
      press(document.body, altShiftH);

      const typed = press(element("command-input"), { key: "x", code: "KeyX" });
      const space = press(element("command-input"), { key: " ", code: "Space" });
      const enter = press(element("command-input"), { key: "Enter", code: "Enter" });

      expect(typed.defaultPrevented).toBe(true);
      expect(space.defaultPrevented).toBe(true);
      expect(enter.defaultPrevented).toBe(false);
      expect(client.sendCommand).not.toHaveBeenCalled();
    });

    it("says an unbound key is not bound in keys mode", () => {
      press(document.body, altShiftH);

      press(element("command-input"), { key: "x", code: "KeyX" });
      expect(mockAnnounce).toHaveBeenLastCalledWith("X: not bound", "assertive", 2000);
      press(element("command-input"), { key: "Q", code: "KeyQ", shiftKey: true });
      expect(mockAnnounce).toHaveBeenLastCalledWith("Shift+Q: not bound", "assertive", 2000);
      press(element("command-input"), { key: " ", code: "Space" });
      expect(mockAnnounce).toHaveBeenLastCalledWith("Space: not bound", "assertive", 2000);
    });

    it("says nothing about an unbound key outside keys mode", () => {
      press(element("command-input"), { key: "x", code: "KeyX" });

      expect(mockAnnounce).not.toHaveBeenCalled();
    });

    it("stays off when no key needs keys mode, and says so", () => {
      handler.receiveRegisteredMessage("RemoveLayer", { id: scrabbleLayer.id });
      handler.receiveRegisteredMessage("Layer", helmLayer);
      mockAnnounce.mockClear();

      const toggle = press(element("command-input"), altShiftH);

      expect(toggle.defaultPrevented).toBe(true);
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
      expect(mockAnnounce).toHaveBeenLastCalledWith("No keys here need keys mode", "assertive", 2000);
      const typed = press(element("command-input"), { key: "x", code: "KeyX" });
      expect(typed.defaultPrevented).toBe(false);
    });

    it("stays off when the only typing keys are ones the player moved onto Ctrl", () => {
      handler.receiveRegisteredMessage("Layer", { id: "#4936", label: "Scrabble", modal: true, bindings: [
        { key: "p", modifiers: [], command: "press p on #4936", label: "Place" },
      ] });
      usePreferences.getState().setKeystrokeOverride("#4936", "key:p", { key: "p", modifiers: ["ctrl"] });

      press(document.body, altShiftH);

      expect(useKeystrokesStore.getState().keysMode).toBe(false);
    });

    it("names only the layers whose keys need keys mode", () => {
      handler.receiveRegisteredMessage("Layer", { ...helmLayer, modal: true });

      press(document.body, altShiftH);

      expect(mockAnnounce).toHaveBeenLastCalledWith("Keys mode on: Scrabble", "assertive", 2000);
    });

    it("cannot be bound by a layer", () => {
      handler.receiveRegisteredMessage("Layer", {
        id: "#9",
        label: "Greedy",
        bindings: [{ key: "h", modifiers: ["alt", "shift"], command: "grab", label: "Grab" }],
      });

      press(document.body, altShiftH);

      expect(client.sendCommand).not.toHaveBeenCalled();
      expect(useKeystrokesStore.getState().keysMode).toBe(true);
    });
  });

  describe("key help", () => {
    const altShiftF1 = { key: "F1", code: "F1", altKey: true, shiftKey: true };

    beforeEach(() => {
      handler.receiveRegisteredMessage("Layer", scrabbleLayer);
      press(document.body, altShiftF1);
    });

    it("says what each key does and does nothing else", () => {
      expect(mockAnnounce).toHaveBeenLastCalledWith(
        "Key help on. Press a key to hear what it does. Escape ends key help.", "assertive", 2000);

      const bound = press(element("command-input"), { key: "p", code: "KeyP" });
      expect(mockAnnounce).toHaveBeenLastCalledWith("P: Place the selected tile (keys mode only)", "assertive", 2000);
      press(element("command-input"), { key: "x", code: "KeyX" });
      expect(mockAnnounce).toHaveBeenLastCalledWith("X: not bound", "assertive", 2000);
      press(element("command-input"), altShiftH);
      expect(mockAnnounce).toHaveBeenLastCalledWith("Alt+Shift+H turns keys mode on and off", "assertive", 2000);
      const enter = press(element("command-input"), { key: "Enter", code: "Enter" });

      expect(bound.defaultPrevented).toBe(true);
      expect(enter.defaultPrevented).toBe(true);
      expect(client.sendCommand).not.toHaveBeenCalled();
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
    });

    it("lets a lone modifier through", () => {
      const shift = press(element("command-input"), { key: "Shift", code: "ShiftLeft", shiftKey: true });

      expect(shift.defaultPrevented).toBe(false);
    });

    it("keeps the Escape that ends it from the client's other key handlers", () => {
      const later = vi.fn();
      document.addEventListener("keydown", later, true);

      press(element("command-input"), { key: "Escape", code: "Escape" });

      document.removeEventListener("keydown", later, true);
      expect(later).not.toHaveBeenCalled();
    });

    it("ends with Escape or Alt+Shift+F1", () => {
      press(element("command-input"), { key: "Escape", code: "Escape" });
      expect(mockAnnounce).toHaveBeenLastCalledWith("Key help off", "assertive", 2000);
      press(element("command-input"), { key: "p", code: "KeyP" });
      expect(client.sendCommand).not.toHaveBeenCalled();

      press(document.body, altShiftF1);
      press(document.body, altShiftF1);
      expect(mockAnnounce).toHaveBeenLastCalledWith("Key help off", "assertive", 2000);
    });
  });

  describe("interact mode", () => {
    const altBacktick = { key: "`", code: "Backquote", altKey: true };
    const tab = { key: "Tab", code: "Tab" };
    const ctrlI = { key: "i", code: "KeyI", ctrlKey: true };
    const said = () => mockAnnounce.mock.lastCall?.[0];

    beforeEach(() => {
      useItemsStore.getState().reset();
      useRoomStore.getState().reset();
      useItemsStore.getState().setLocationItems("inv", [{ id: "#7", name: "lamp", verbs: [["rub", "#7"]] }]);
      useItemsStore.getState().setLocationItems("room", [
        { id: "#8", name: "chest", verbs: [["open", "#8"]] },
        { id: "#9", name: "dust", verbs: [] },
        { id: "#10", name: "Rindalin" },
      ]);
      useRoomStore.getState().setRoomInfo({ num: 1, name: "Hall", area: "", exits: { north: 2 } } as never);
    });

    it("lands on what you carry, then what is here, then the exits, skipping what has no verbs", () => {
      const toggle = press(element("command-input"), altBacktick);

      expect(toggle.defaultPrevented).toBe(true);
      expect(useKeystrokesStore.getState().keysMode).toBe(true);
      expect(said()).toBe("Interact mode on. lamp, 1 of 4. Tab moves, Ctrl+I interacts, Escape ends. Question mark for help.");
      const moves = [tab, tab, tab, tab].map((key) => {
        const event = press(element("command-input"), key);
        expect(event.defaultPrevented).toBe(true);
        return said();
      });
      expect(moves).toEqual(["chest, 2 of 4", "Rindalin, 3 of 4", "north exit, 4 of 4", "lamp, 1 of 4"]);
      press(element("command-input"), { ...tab, shiftKey: true });
      expect(said()).toBe("north exit, 4 of 4");
    });

    it("plays the earcon the server sent for each thing it lands on, and nothing for one without", () => {
      const lampEarcon = { name: "ui/tick.m4a", position: [1, 2, 0] };
      const northEarcon = { name: "ui/select.m4a", position: [0, 5, 1] };
      useItemsStore.getState().setLocationItems("inv", [
        { id: "#7", name: "lamp", verbs: [["rub", "#7"]], earcon: lampEarcon },
      ]);
      useRoomStore.getState().setRoomInfo({
        num: 1, name: "Hall", area: "", exits: { north: 2 }, earcons: { north: northEarcon },
      } as never);
      const playEarcon = client.gmcp.handlers["Client.Media"].playEarcon;

      press(document.body, altBacktick);
      press(document.body, tab);
      press(document.body, tab);
      press(document.body, tab);

      expect(playEarcon.mock.calls.map(([earcon]) => earcon)).toEqual([lampEarcon, northEarcon]);
    });

    it("sends interact for the thing it is on, by number or by exit name", () => {
      press(element("output"), altBacktick);
      press(element("output"), ctrlI);
      press(element("output"), { ...tab, shiftKey: true });
      press(element("output"), ctrlI);

      expect(client.sendCommand.mock.calls).toEqual([["interact #7"], ["interact north"]]);
    });

    it("interacts on the key marked I on the player's layout, not the key in QWERTY's I position", () => {
      press(document.body, altBacktick);
      // Dvorak: I is where QWERTY has G, and QWERTY's I position types C.
      press(document.body, { key: "c", code: "KeyI", ctrlKey: true });
      expect(client.sendCommand).not.toHaveBeenCalled();
      press(document.body, { key: "i", code: "KeyG", ctrlKey: true });
      expect(client.sendCommand.mock.calls).toEqual([["interact #7"]]);
    });

    it("says so when the thing it is on has gone", () => {
      press(document.body, altBacktick);
      useItemsStore.getState().setLocationItems("inv", []);
      press(document.body, ctrlI);

      expect(client.sendCommand).not.toHaveBeenCalled();
      expect(said()).toContain("Now on chest");
      expect(useItemsStore.getState().selected?.id).toBe("#8");
      press(document.body, tab);
      expect(said()).toBe("chest, 1 of 3");
    });

    const key = (key: string) => press(element("command-input"), { key });
    const desk = (opened: boolean, lifetime = "desk") => useRoomStore.getState().setRoomLayout({
      num: 1, size: [5, 4, 3], exits: [], things: [{
        id: "#15", lifetime, name: "desk", kind: "object", fixed: true, mounted: false, shapes: [],
        relation: { kind: "on", target: "#99", text: "on the platform" },
        front: { axis: [1, 0, 0], yaw: 0, direction: "east" }, state: { lit: true },
        form_parts: [
          { shape: "box", center: [0, 0, 0], size: [1, 1, 1], label: "writing surface", role: "top" },
          { shape: "box", center: [0, 0, 0], size: [1, 1, 1], fitting: {
            id: "#16", lifetime: "drawer", name: "top drawer", opened, command: opened ? "close #16" : "open #16",
            contents: [{ id: "#17", lifetime: "brass", name: "key", command: "get #17 from #16" },
              { id: "#18", lifetime: "iron", name: "key", command: "get #18 from #16" }],
          } },
        ],
      }],
    });

    it("finds a layout-only desk, inspects a part and takes the second key without touching the draft", () => {
      desk(false);
      const input = element("command-input") as HTMLTextAreaElement;
      input.focus();
      input.value = "give half";
      useInputStore.getState().setText(input.value);
      input.setSelectionRange(3, 7, "backward");
      press(input, altBacktick);
      key("d");
      expect(useItemsStore.getState().selected?.id).toBe("#15");
      key(" ");
      expect(said()).toMatch(/desk.*on the platform.*faces east.*lit/);
      key("ArrowRight");
      expect(said()).toContain("writing surface");
      expect(client.sendCommand).not.toHaveBeenCalled();
      key("Enter");
      expect(client.sendCommand).toHaveBeenLastCalledWith("look top on #15");
      key("Tab");
      expect(said()).toMatch(/top drawer.*closed/);
      key("ArrowRight");
      expect(said()).toContain("closed");
      key("Enter");
      expect(client.sendCommand).toHaveBeenLastCalledWith("open #16");
      desk(true);
      expect(said()).toMatch(/top drawer.*open/);
      key("ArrowRight");
      key("Tab");
      expect(said()).toMatch(/key.*2 of 2/);
      key("Enter");
      expect(client.sendCommand).toHaveBeenLastCalledWith("get #18 from #16");
      key("ArrowLeft");
      key("ArrowLeft");
      expect(said()).toContain("desk");
      key("Escape");
      expect(useInputStore.getState().text).toBe("give half");
      expect(document.activeElement).toBe(input);
      expect([input.selectionStart, input.selectionEnd, input.selectionDirection]).toEqual([3, 7, "backward"]);
      expect(client.sendCommand).toHaveBeenCalledTimes(3);
    });

    it("recovers to the drawer on remote close and refuses stale actions and recycled hosts", () => {
      desk(true);
      press(document.body, altBacktick);
      for (const k of ["d", "ArrowRight", "Tab", "ArrowRight"]) key(k);
      desk(false);
      expect(said()).toMatch(/top drawer.*closed/);
      key("Enter");
      press(document.body, ctrlI);
      expect(client.sendCommand).not.toHaveBeenCalled();
      key("ArrowLeft");
      desk(true, "new desk");
      expect(said()).toContain("desk");
      press(document.body, ctrlI);
      key("Enter");
      expect(client.sendCommand).not.toHaveBeenCalled();
    });

    it("jumps groups, searches repeated names and uses current actions without geometry", () => {
      useRoomStore.getState().setRoomPlayers([{ name: "mar", fullname: "Marlow" }]);
      useItemsStore.getState().setLocationItems("room", [
        { id: "#41", name: "desk", verbs: [["read", "#41"]] },
        { id: "#42", name: "desk", verbs: [["open", "#42"], ["lock", "#42"]] },
      ]);
      press(document.body, altBacktick);
      key("PageDown");
      expect(said()).toMatch(/People.*Marlow/);
      key("PageDown");
      key("Home");
      expect(said()).toMatch(/Room objects.*desk.*1 of 2/);
      key("PageDown");
      expect(said()).toMatch(/Exits.*north/);
      key("d");
      key("d");
      expect(useItemsStore.getState().selected?.id).toBe("#42");
      key("ArrowDown");
      key("ArrowDown");
      expect(said()).toContain("Lock desk");
      expect(client.sendCommand).not.toHaveBeenCalled();
      key("Enter");
      expect(client.sendCommand).toHaveBeenCalledWith("lock #42");
    });

    it("ignores repeats and describes keys even when a layer binds navigation and typing", () => {
      handler.receiveRegisteredMessage("Layer", scrabbleLayer);
      press(document.body, altBacktick);
      expect(press(document.body, { key: "Enter", repeat: true }).defaultPrevented).toBe(true);
      key("p");
      key("ArrowLeft");
      press(document.body, { key: "F1", code: "F1", altKey: true, shiftKey: true });
      key("ArrowRight");
      expect(said()).toContain("Explore inside");
      expect(client.sendCommand).not.toHaveBeenCalled();
    });

    it("keeps the original draft through cancellation and sending of actions that need text", () => {
      useInputStore.getState().setText("give half");
      useItemsStore.getState().setLocationItems("inv", [{ id: "#7", name: "lamp", verbs: [["give", "#7", "to", "<anything>"]] }]);
      press(document.body, altBacktick);
      key("ArrowDown");
      key("Enter");
      expect(useInputStore.getState().text).toBe("give #7 to ");
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
      key("Escape");
      expect(useInputStore.getState().text).toBe("give half");
      expect(useKeystrokesStore.getState().keysMode).toBe(true);
      key("ArrowDown");
      key("Enter");
      useKeystrokesStore.getState().commandSent("give #7 to Pat");
      useInputStore.getState().clear();
      key("Escape");
      expect(useInputStore.getState().text).toBe("give half");
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
      expect(client.sendCommand).not.toHaveBeenCalled();
    });

    it("cancels a staged action if the item disappears while editing it", () => {
      useInputStore.getState().setText("original draft");
      useItemsStore.getState().setLocationItems("inv", [{ id: "#7", name: "lamp", verbs: [["give", "#7", "to", "<anything>"]] }]);
      press(document.body, altBacktick);
      key("ArrowDown");
      key("Enter");
      useItemsStore.getState().setLocationItems("inv", [{ id: "#71", name: "lamp" }]);
      expect(said()).toContain("no longer here");
      expect(useInputStore.getState().text).toBe("original draft");
      expect(useKeystrokesStore.getState().keysMode).toBe(true);
      expect(key("Enter").defaultPrevented).toBe(true);
      expect(client.sendCommand).not.toHaveBeenCalled();
    });

    it("does not send a different action when the server replaces the chosen verb", () => {
      press(document.body, altBacktick);
      key("ArrowDown");
      useItemsStore.getState().updateItem("inv", { id: "#7", name: "lamp", verbs: [["drop", "#7"]] });
      expect(said()).toContain("Action unavailable");
      key("Enter");
      expect(client.sendCommand).not.toHaveBeenCalled();
      key("ArrowDown");
      key("Enter");
      expect(client.sendCommand).toHaveBeenCalledWith("drop #7");
    });

    it("uses player names and exit directions without layout or earcons", () => {
      useRoomStore.getState().setRoomInfo({ num: 1, name: "Hall", area: "", exits: { gate: 2 }, directions: { gate: "west" } });
      useRoomStore.getState().setRoomPlayers([{ name: "mar", fullname: "Marlow" }]);
      press(document.body, altBacktick);
      key("m");
      key("ArrowDown");
      key("Enter");
      key("PageUp");
      key("PageUp");
      key(" ");
      expect(said()).toContain("west");
      key("ArrowDown");
      key("Enter");
      expect(client.sendCommand.mock.calls).toEqual([["look mar"], ["gate"]]);
    });

    describe("pointing round the room", () => {
      const shift = (key: string) => press(document.body, { key, shiftKey: true });
      const stand = (x: number, y: number, facing: [number, number, number] = [0, 1, 0]) => useSpatialStore.setState({
        listenerPosition: mongooseToWebAudioVector([x, y, 1.6]),
        listenerOrientation: { forward: mongooseToWebAudioVector(facing) },
      } as never);
      const northEarcon = { name: "ui/select.m4a", position: [0, 5, 1] };
      const thing = (id: string, name: string, x: [number, number], y: [number, number], kind = "object") =>
        ({ id, name, kind, fixed: true, mounted: false, shapes: [{ box: [x, y, [0, 1]] }] });

      beforeEach(() => {
        useRoomStore.getState().setRoomInfo({
          num: 1, name: "Hall", area: "", exits: { north: 2 }, earcons: { north: northEarcon },
        } as never);
        useRoomStore.getState().setRoomLayout({
          num: 1, size: [6, 6, 3], exits: [{ name: "north", to: 2, at: [0, 3, 0], width: 1 }],
          things: [thing("#8", "chest", [1.5, 2.5], [-0.5, 0.5]), thing("#10", "Rindalin", [-1.2, -0.8], [-0.2, 0.2], "person")],
        } as never);
        stand(0, 0);
        press(document.body, altBacktick);
      });

      afterEach(() => {
        vi.useRealTimers();
        useSpatialStore.getState().reset();
      });

      it("says and sounds what is there, from where it is, and sends nothing", () => {
        const { playEarcon, playTone } = client.gmcp.handlers["Client.Media"];
        shift("ArrowUp");
        expect(said()).toBe("north exit, 3.0 m, ahead");
        expect(playEarcon).toHaveBeenLastCalledWith(northEarcon, [expect.any(Number), 3, 1.6]);
        for (let i = 0; i < 6; i++) shift("ArrowRight");
        expect(said()).toBe("chest, 1.5 m, right");
        expect(playTone).toHaveBeenLastCalledWith(440, [1.5, expect.any(Number), 1.6]);
        expect(useItemsStore.getState().selected?.id).toBe("#8");
        for (let i = 0; i < 4; i++) shift("ArrowRight");
        expect(said()).toBe("south wall, 3.5 m, 150 degrees right");
        expect(playTone.mock.lastCall?.[0]).toBe(220);
        expect(client.sendCommand).not.toHaveBeenCalled();
      });

      it("opens what it found, and has nothing to act on at a wall", () => {
        for (let i = 0; i < 6; i++) shift("ArrowLeft");
        expect(said()).toBe("Rindalin, 0.8 m, left");
        press(document.body, ctrlI);
        expect(client.sendCommand).toHaveBeenLastCalledWith("interact #10");
        for (let i = 0; i < 6; i++) shift("ArrowLeft");
        expect(said()).toBe("south wall, 3.0 m, behind");
        key("Enter");
        press(document.body, ctrlI);
        expect(said()).toBe("Nothing chosen. Tab or point to choose something.");
        expect(client.sendCommand).toHaveBeenCalledTimes(1);
      });

      describe("tapping", () => {
        const surface = (kind: string, relief_m: number) =>
          ({ kind, feature_m: 0.001, relief_m, roughness: 0.5, roughness_spread: 0.1, colour_spread: 0.1 });
        const near = (material: unknown) => useRoomStore.getState().setRoomLayout({
          num: 1, size: [6, 6, 3], exits: [{ name: "north", to: 2, at: [0, 3, 0], width: 1, leaf: 1, open_fraction: 0 }],
          things: [{ ...thing("#8", "chest", [-0.3, 0.3], [0.5, 1]), material }, thing("#10", "Rindalin", [0.5, 0.9], [-0.2, 0.2], "person")],
        } as never);
        const tapped = () => { shift(" "); return said(); };

        beforeEach(() => {
          vi.spyOn(hapticsService, "getCapabilities").mockReturnValue({ sensors: [], actuators: [
            { id: 0, types: ["Vibrate"], steps: 256, deviceClass: "gaming" }, { id: 1, types: ["Vibrate"], steps: 20, deviceClass: "intimate" }],
          } as never);
        });
        afterEach(() => vi.restoreAllMocks());

        it("sounds, feels and names the material of what the pointer is on", () => {
          const { "Client.Media": { playTap }, "Client.Haptics": { handleActuate } } = client.gmcp.handlers;
          near([{ species: "Cu", fraction: 1, response: "metal", surface: surface("smooth", 1e-7) }]);
          shift("ArrowUp");
          expect(tapped()).toBe("chest: copper, smooth");
          expect(playTap).toHaveBeenLastCalledWith("metal", [expect.any(Number), 0.5, 1.6]);
          const smooth = handleActuate.mock.lastCall?.[0].commands;
          near([{ species: "wool", fraction: 1, surface: surface("knit", 5e-4) }]);
          expect(tapped()).toBe("chest: wool, knitted, rough");
          expect(playTap.mock.lastCall?.[0]).toBe("soft");
          const rough = handleActuate.mock.lastCall?.[0].commands;
          expect([smooth.length, rough.length]).toEqual([1, 4]);
          expect([...smooth, ...rough].every(({ actuator }: { actuator: number }) => actuator === 0)).toBe(true);
          expect(client.sendCommand).not.toHaveBeenCalled();
        });

        it("says when the material is unknown, and gives a neutral tap", () => {
          near(undefined);
          shift("ArrowUp");
          expect(tapped()).toBe("chest: material unknown");
          expect(client.gmcp.handlers["Client.Media"].playTap.mock.lastCall?.[0]).toBe("unknown");
        });

        it("says how far away a thing out of reach is, and taps nothing", () => {
          near([{ species: "oak", fraction: 1 }]);
          stand(0, -2);
          shift("ArrowUp");
          expect(tapped()).toBe("chest is out of reach, 2.5 m away");
          expect(client.gmcp.handlers["Client.Media"].playTap).not.toHaveBeenCalled();
        });

        it("taps what Tab chose, wherever the pointer is, and leaves people alone", () => {
          near([{ species: "oak", fraction: 1, surface: surface("wood_grain", 3e-5) }]);
          press(document.body, tab);
          expect(tapped()).toBe("chest: oak, wood grain");
          press(document.body, tab);
          expect(tapped()).toBe("Rindalin is a person");
          key("l");
          expect(tapped()).toBe("lamp has no known place in this room.");
        });

        it("taps a closed door and says when a doorway is open", () => {
          near(undefined);
          stand(0, 2.5);
          shift("ArrowUp");
          expect(tapped()).toBe("north exit: material unknown");
          useRoomStore.getState().setRoomLayout({ num: 1, size: [6, 6, 3], things: [], exits: [{ name: "north", to: 2, at: [0, 3, 0], width: 1 }] } as never);
          expect(tapped()).toBe("north exit is open");
        });
      });

      it("follows the character as they turn", () => {
        stand(0, 0, [1, 0, 0]);
        shift("ArrowUp");
        expect(said()).toBe("chest, 1.5 m, ahead");
        key(" ");
        expect(said()).toContain("chest. 1.5 m, ahead");
        stand(0, 0, [-1, 0, 0]);
        key(" ");
        expect(said()).toContain("chest. 1.5 m, behind");
      });

      it("does not find the player's own body or what they hold out", () => {
        useSpatialStore.setState({ listenerEntityId: "#8" });
        for (let i = 0; i < 6; i++) shift("ArrowRight");
        expect(said()).toBe("east wall, 3.0 m, right");
      });

      it("sweeps once round, saying each new thing once, until it is back ahead", () => {
        vi.useFakeTimers();
        mockAnnounce.mockClear();
        shift("ArrowDown");
        vi.runAllTimers();
        expect(mockAnnounce.mock.calls.map(([text]) => text.split(",")[0])).toEqual(
          ["north exit", "north wall", "east wall", "chest", "east wall", "south wall", "west wall", "Rindalin", "west wall", "north wall", "north exit"]);
        expect(client.sendCommand).not.toHaveBeenCalled();
      });

      it("stops a sweep on any key, and Escape then only stops the sweep", () => {
        vi.useFakeTimers();
        shift("ArrowDown");
        press(document.body, { key: "Control", code: "ControlLeft", ctrlKey: true });
        mockAnnounce.mockClear();
        vi.runAllTimers();
        expect(mockAnnounce).not.toHaveBeenCalled();

        shift("ArrowDown");
        press(document.body, { key: "Escape", code: "Escape" });
        vi.runAllTimers();
        expect(said()).toBe("north exit, 3.0 m, ahead");
        expect(useKeystrokesStore.getState().interacting).toBe(true);
        press(document.body, { key: "Escape", code: "Escape" });
        expect(said()).toBe("Interact mode off");
      });

      it("stops a sweep when interact mode ends", () => {
        vi.useFakeTimers();
        shift("ArrowDown");
        useKeystrokesStore.getState().setKeysMode(false);
        mockAnnounce.mockClear();
        vi.runAllTimers();
        expect(mockAnnounce).not.toHaveBeenCalled();
      });

      it("switches Tab to nearest first and back, staying where it is, with the unplaced last", () => {
        shift("Home");
        expect(said()).toBe("Tab goes nearest first");
        expect(useItemsStore.getState().selected?.id).toBe("#7");
        const order = [tab, tab, tab, tab].map((init) => {
          press(document.body, init);
          return said();
        });
        shift("Home");
        expect(order).toEqual([
          "Rindalin, 1 of 4, 0.8 m, left", "chest, 2 of 4, 1.5 m, right", "north exit, 3 of 4, 3.0 m, ahead", "lamp, 4 of 4"]);
        expect(said()).toBe("Tab goes in the room’s order");
        press(document.body, tab);
        expect(said()).toBe("chest, 2 of 4");
      });

      it("says so when the room has no layout or the character no known place", () => {
        useSpatialStore.getState().reset();
        shift("ArrowUp");
        expect(said()).toBe("Your place in this room is not known.");
        key(" ");
        expect(said()).not.toContain(" m, ");
        useRoomStore.getState().setRoomInfo({ num: 2, name: "Yard", area: "", exits: { north: 1 } } as never);
        shift("ArrowDown");
        expect(said()).toBe("The layout of this room is not known.");
      });

      it("has key help for the new keys", () => {
        press(document.body, { key: "F1", code: "F1", altKey: true, shiftKey: true });
        shift("ArrowDown");
        expect(said()).toBe("Shift+Down Arrow: Sweep all round");
      });
    });

    it("ends with Escape or Alt+backtick, leaving keys mode as it was", () => {
      press(document.body, altBacktick);
      press(document.body, { key: "Escape", code: "Escape" });
      expect(said()).toBe("Interact mode off");
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
      const plainTab = press(document.body, tab);
      expect(plainTab.defaultPrevented).toBe(false);

      handler.receiveRegisteredMessage("Layer", scrabbleLayer);
      press(document.body, altShiftH);
      press(document.body, altBacktick);
      press(document.body, altBacktick);
      expect(said()).toBe("Interact mode off");
      expect(useKeystrokesStore.getState().keysMode).toBe(true);
    });

    it("keeps the Escape that ends it from the client's other key handlers, so sounds keep playing", () => {
      press(document.body, altBacktick);
      const later = vi.fn();
      document.addEventListener("keydown", later, true);

      press(document.body, { key: "Escape", code: "Escape" });

      document.removeEventListener("keydown", later, true);
      expect(said()).toBe("Interact mode off");
      expect(later).not.toHaveBeenCalled();
    });

    it("reports a name search with no matches", () => {
      press(document.body, altBacktick);

      press(element("command-input"), { key: "x", code: "KeyX" });

      expect(said()).toBe("No match for x.");
    });

    it("ends when keys mode does", () => {
      press(document.body, altBacktick);
      press(document.body, altShiftH);
      expect(useKeystrokesStore.getState().keysMode).toBe(false);

      const plainTab = press(document.body, tab);
      press(document.body, ctrlI);
      expect(plainTab.defaultPrevented).toBe(false);
      expect(client.sendCommand).not.toHaveBeenCalled();
    });

    it("lets you type while paused for text, and comes back on the same thing when you send it", () => {
      press(document.body, altBacktick);
      press(document.body, tab);
      useKeystrokesStore.getState().pauseKeysMode();
      mockAnnounce.mockClear();

      const pausedTab = press(element("command-input"), tab);
      const typed = press(element("command-input"), { key: "x", code: "KeyX" });
      press(element("command-input"), ctrlI);
      expect(pausedTab.defaultPrevented).toBe(false);
      expect(typed.defaultPrevented).toBe(false);
      expect(client.sendCommand).not.toHaveBeenCalled();
      expect(mockAnnounce).not.toHaveBeenCalled();

      useKeystrokesStore.getState().commandSent();
      press(element("command-input"), ctrlI);
      expect(client.sendCommand).toHaveBeenCalledWith("interact #8");
    });

    it("is on the one shared selection: landing on a thing selects it, landing on an exit selects nothing", () => {
      const selected = () => useItemsStore.getState().selected?.id ?? null;
      press(document.body, altBacktick);
      expect(selected()).toBe("#7");
      press(document.body, tab);
      expect(selected()).toBe("#8");
      press(document.body, tab);
      press(document.body, tab);
      expect(said()).toBe("north exit, 4 of 4");
      expect(selected()).toBeNull();
      press(document.body, { ...tab, shiftKey: true });
      expect(selected()).toBe("#10");

      press(document.body, { key: "Escape", code: "Escape" });
      expect(selected()).toBe("#10");
      expect(client.sendCommand).not.toHaveBeenCalled();
    });

    it("follows a thing selected elsewhere while it is on, from a thing or from an exit", () => {
      press(document.body, altBacktick);
      useItemsStore.getState().select("#8");
      press(document.body, ctrlI);
      expect(client.sendCommand).toHaveBeenLastCalledWith("interact #8");
      press(document.body, tab);
      expect(said()).toBe("Rindalin, 3 of 4");

      press(document.body, tab);
      expect(said()).toBe("north exit, 4 of 4");
      useItemsStore.getState().select("#7");
      press(document.body, ctrlI);
      expect(client.sendCommand).toHaveBeenLastCalledWith("interact #7");
      press(document.body, tab);
      expect(said()).toBe("chest, 2 of 4");
    });

    it("starts on the thing already selected", () => {
      useItemsStore.getState().select("#8");
      press(document.body, altBacktick);
      expect(said()).toBe("Interact mode on. chest, 2 of 4. Tab moves, Ctrl+I interacts, Escape ends. Question mark for help.");
      press(document.body, ctrlI);
      expect(client.sendCommand).toHaveBeenCalledWith("interact #8");
    });

    it("ends on Escape without the app's own Escape handler (which pauses every sound) seeing the key", () => {
      // App.tsx listens the same way: on the document, capture phase, added after this package's listener.
      const appEscape = vi.fn();
      document.addEventListener("keydown", appEscape, true);
      press(document.body, altBacktick);
      appEscape.mockClear();

      press(element("command-input"), { key: "Escape", code: "Escape" });
      expect(said()).toBe("Interact mode off");
      expect(appEscape).not.toHaveBeenCalled();

      // With interact mode off, Escape is the app's again.
      press(element("command-input"), { key: "Escape", code: "Escape" });
      document.removeEventListener("keydown", appEscape, true);
      expect(appEscape).toHaveBeenCalledTimes(1);
    });

    it("does not start with nothing around", () => {
      useItemsStore.getState().reset();
      useRoomStore.getState().reset();
      press(document.body, altBacktick);

      expect(said()).toBe("Nothing here to interact with");
      expect(useKeystrokesStore.getState().keysMode).toBe(false);
    });

    it("cannot be bound by a layer, and key help names it", () => {
      handler.receiveRegisteredMessage("Layer", {
        id: "#9",
        label: "Greedy",
        bindings: [{ key: "`", modifiers: ["alt"], command: "grab", label: "Grab" }],
      });
      press(document.body, { key: "F1", code: "F1", altKey: true, shiftKey: true });
      press(document.body, altBacktick);

      expect(said()).toBe("Alt+backtick turns interact mode on and off");
      expect(client.sendCommand).not.toHaveBeenCalled();
    });
  });

  describe("game controllers", () => {
    let pressed: boolean[];
    let axes: number[];
    const flight = {
      id: "#64763",
      label: "Flight controls",
      modal: false,
      bindings: [{ pad: "a", modifiers: [], command: "takeoff", label: "Take off", autosend: true }],
      axes: [{ name: "throttle", label: "Throttle", min: 0, max: 100, step: 10, centre: "hold", command: "throttle {throttle}", value: 70 }],
    };

    beforeEach(() => {
      vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "setTimeout", "clearTimeout", "performance"] });
      pressed = Array.from({ length: 17 }, () => false);
      axes = [0, 0, 0, 0];
      Object.defineProperty(navigator, "getGamepads", {
        configurable: true,
        value: () => [
          {
            id: "Xbox pad",
            index: 0,
            connected: true,
            mapping: "standard",
            axes: [...axes],
            buttons: pressed.map((down) => ({ pressed: down, touched: down, value: down ? 1 : 0 })),
          },
        ],
      });
      vi.spyOn(document, "hasFocus").mockReturnValue(true);
      document.querySelector("dialog")?.remove();
      handler.shutdown();
      handler = new GMCPClientKeystrokes(client as never);
      handler.receiveRegisteredMessage("Layer", flight);
      vi.advanceTimersByTime(100);
      mockAnnounce.mockClear();
    });

    afterEach(() => {
      vi.useRealTimers();
      vi.restoreAllMocks();
      Reflect.deleteProperty(navigator, "getGamepads");
    });

    it("sends a pad button's command once per press", () => {
      pressed[0] = true;
      vi.advanceTimersByTime(200);
      expect(client.sendCommand).toHaveBeenCalledTimes(1);
      expect(client.sendCommand).toHaveBeenCalledWith("takeoff");
    });

    it("says a pad button's label in key help instead of sending", () => {
      press(document.body, { key: "F1", code: "F1", altKey: true, shiftKey: true });
      mockAnnounce.mockClear();
      pressed[0] = true;
      vi.advanceTimersByTime(100);
      expect(client.sendCommand).not.toHaveBeenCalled();
      expect(mockAnnounce).toHaveBeenCalledWith("a button: Take off", "assertive", 2000);
    });

    it("moves the throttle on from a typed throttle command", () => {
      useKeystrokesStore.getState().commandSent("throttle 30");
      axes[3] = -1;
      vi.advanceTimersByTime(100);
      expect(client.sendCommand).toHaveBeenLastCalledWith("throttle 40");
    });

    it("sends nothing while a dialog is open", () => {
      document.body.insertAdjacentHTML("beforeend", "<dialog open></dialog>");
      pressed[0] = true;
      axes[3] = -1;
      vi.advanceTimersByTime(1000);
      expect(client.sendCommand).not.toHaveBeenCalled();
    });
  });

  it("stops listening on shutdown", () => {
    handler.receiveRegisteredMessage("Layer", helmLayer);
    handler.shutdown();

    press(document.body, ctrlS);

    expect(client.sendCommand).not.toHaveBeenCalled();
  });

  describe("devices and the player's own keys", () => {
    let pads: { id: string; index: number; connected: boolean; mapping: string; axes: number[]; buttons: never[] }[];
    const sent = (name: string) =>
      client.gmcp.send.mock.calls.filter(([sentName]) => sentName === `Client.Keystrokes.${name}`).map(([, payload]) => JSON.parse(payload));
    const flightLayer = {
      id: "#64763",
      label: "Flight controls",
      modal: false,
      bindings: [{ key: "t", modifiers: ["ctrl"], command: "takeoff", label: "Take off" }],
      axes: [{ name: "throttle", label: "Throttle", min: 0, max: 100, step: 10, centre: "hold", command: "throttle {throttle}" }],
    };

    beforeEach(() => {
      vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "setTimeout", "clearTimeout", "performance"] });
      pads = [];
      Object.defineProperty(navigator, "getGamepads", { configurable: true, value: () => pads });
      usePreferences.setState({ gamepads: {} });
    });

    afterEach(() => {
      vi.useRealTimers();
      Reflect.deleteProperty(navigator, "getGamepads");
      usePreferences.setState({ gamepads: {} });
    });

    const addPad = (id: string, mapping: string) => {
      pads.push({ id, index: pads.length, connected: true, mapping, axes: [0, 0, 0, 0], buttons: [] });
    };

    it("sends Devices when the connection starts, listing each connected controller", () => {
      addPad("Xbox pad", "standard");
      addPad("Joystick", "");
      handler.publishDevices();

      expect(sent("Devices")).toEqual([
        { controllers: [{ id: "Xbox pad", standard: true }, { id: "Joystick", standard: false }] },
      ]);
    });

    it("sends Devices with no controllers when none is connected", () => {
      handler.publishDevices();

      expect(sent("Devices")).toEqual([{ controllers: [] }]);
    });

    it("sends Devices again, and a BindingsList, when a controller connects or disconnects", () => {
      handler.receiveRegisteredMessage("Layer", flightLayer);
      handler.publishDevices();
      vi.advanceTimersByTime(10);
      client.gmcp.send.mockClear();

      addPad("Xbox pad", "standard");
      window.dispatchEvent(new Event("gamepadconnected"));
      vi.advanceTimersByTime(10);

      expect(sent("Devices")).toEqual([{ controllers: [{ id: "Xbox pad", standard: true }] }]);
      expect(sent("BindingsList")[0]).toContainEqual({
        id: "#64763", axis: "throttle", control: "right stick, forward and back, reversed",
      });

      client.gmcp.send.mockClear();
      pads[0].connected = false;
      window.dispatchEvent(new Event("gamepaddisconnected"));
      vi.advanceTimersByTime(10);

      expect(sent("Devices")).toEqual([{ controllers: [] }]);
      expect(sent("BindingsList")[0]).toContainEqual({ id: "#64763", axis: "throttle" });
    });

    it("lists a key the player reassigned as the effective key, with the server's as server_key", () => {
      handler.receiveRegisteredMessage("Layer", flightLayer);
      usePreferences.getState().setKeystrokeOverride("#64763", "key:ctrl+t", { key: "j", modifiers: ["ctrl", "shift"] });

      expect(handler.listBindings()).toContainEqual({
        id: "#64763",
        key: "j",
        modifiers: ["ctrl", "shift"],
        command: "takeoff",
        label: "Take off",
        autosend: true,
        server_key: "t",
        server_modifiers: ["ctrl"],
      });
    });

    it("leaves out server_key when the player's key is the server's", () => {
      handler.receiveRegisteredMessage("Layer", flightLayer);
      usePreferences.getState().setKeystrokeOverride("#64763", "key:ctrl+t", { key: "t", modifiers: ["ctrl"] });

      const listed = handler.listBindings().find((entry) => "command" in entry);
      expect(listed).toEqual({ id: "#64763", key: "t", modifiers: ["ctrl"], command: "takeoff", label: "Take off", autosend: true });
    });

    it("lists pad buttons and gives each axis the words of the control that moves it", () => {
      addPad("Xbox pad", "standard");
      handler.receiveRegisteredMessage("Layer", {
        ...flightLayer,
        bindings: [{ pad: "a", modifiers: [], command: "takeoff", label: "Take off" }],
        axes: [...flightLayer.axes, { name: "pitch", label: "Pitch", min: -20, max: 20, step: 1, centre: "zero", command: "stick {pitch}" }],
      });
      usePreferences.getState().setGamepadAssignment("Xbox pad", { pitch: { index: 2 } });

      expect(handler.listBindings()).toEqual([
        { id: "#64763", pad: "a", command: "takeoff", label: "Take off", autosend: true },
        { id: "#64763", axis: "throttle", control: "right stick, forward and back, reversed" },
        { id: "#64763", axis: "pitch", control: "right stick, side to side" },
      ]);
    });

    it("sends one BindingsList, unprompted, when layers arrive and leave in the same tick", () => {
      handler.publishDevices();
      client.gmcp.send.mockClear();

      handler.receiveRegisteredMessage("Layer", flightLayer);
      handler.receiveRegisteredMessage("Layer", helmLayer);
      vi.advanceTimersByTime(10);

      expect(sent("BindingsList")).toHaveLength(1);
      expect(sent("BindingsList")[0].map((entry: { id: string }) => entry.id)).toContain("#12");

      handler.receiveRegisteredMessage("RemoveLayer", { id: "#12" });
      vi.advanceTimersByTime(10);

      expect(sent("BindingsList")).toHaveLength(2);
      expect(sent("BindingsList")[1].map((entry: { id: string }) => entry.id)).not.toContain("#12");
    });

    it("sends a BindingsList when the player changes a key or an axis control", () => {
      addPad("Xbox pad", "standard");
      handler.publishDevices();
      handler.receiveRegisteredMessage("Layer", flightLayer);
      vi.advanceTimersByTime(10);
      client.gmcp.send.mockClear();

      usePreferences.getState().setKeystrokeOverride("#64763", "key:ctrl+t", { key: "j", modifiers: ["ctrl"] });
      vi.advanceTimersByTime(10);
      expect(sent("BindingsList")).toHaveLength(1);
      expect(sent("BindingsList")[0]).toContainEqual(expect.objectContaining({ key: "j", server_key: "t" }));

      usePreferences.getState().setGamepadAssignment("Xbox pad", { throttle: { index: 1 } });
      vi.advanceTimersByTime(10);
      expect(sent("BindingsList")).toHaveLength(2);
      expect(sent("BindingsList")[1]).toContainEqual({ id: "#64763", axis: "throttle", control: "left stick, forward and back" });
    });

    it("sends nothing unprompted before the connection starts or after it resets", () => {
      handler.receiveRegisteredMessage("Layer", flightLayer);
      vi.advanceTimersByTime(10);
      expect(client.gmcp.send).not.toHaveBeenCalled();

      handler.publishDevices();
      client.gmcp.send.mockClear();
      handler.reset();
      vi.advanceTimersByTime(10);
      expect(client.gmcp.send).not.toHaveBeenCalled();
    });
  });
});
