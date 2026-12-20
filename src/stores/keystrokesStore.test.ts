import { beforeEach, describe, expect, it } from "vitest";
import {
  activeAxes,
  bindingId,
  findPadBinding,
  findBinding,
  keyTakenBy,
  keysModeLayers,
  resolveLayer,
  type KeystrokeLayer,
  useKeystrokesStore,
} from "./keystrokesStore";

const scrabble: KeystrokeLayer = {
  id: "#4936",
  label: "Scrabble",
  modal: true,
  bindings: [
    { key: "ArrowLeft", modifiers: [], command: "press left on #4936", label: "Cursor left", autosend: true },
    { key: "p", modifiers: [], command: "press p on #4936", label: "Place the selected tile", autosend: true },
    { key: "s", modifiers: ["ctrl"], command: "status", label: "Ship status", autosend: false },
  ],
};

const helm: KeystrokeLayer = {
  id: "#12",
  label: "Helm console",
  modal: false,
  bindings: [
    { key: "s", modifiers: ["control"], command: "scan", label: "Scan", autosend: true },
    { key: "w", modifiers: ["ctrl"], command: "warp", label: "Warp", autosend: true },
    { key: "x", modifiers: ["hyper"], command: "eject", label: "Eject", autosend: true },
  ],
};

function keyEvent(init: KeyboardEventInit): KeyboardEvent {
  return new KeyboardEvent("keydown", init);
}

describe("useKeystrokesStore", () => {
  beforeEach(() => useKeystrokesStore.getState().clearLayers());

  it("adds layers in arrival order and moves a replaced layer to the end", () => {
    const store = useKeystrokesStore.getState();
    expect(store.putLayer(scrabble)).toBe(true);
    expect(store.putLayer(helm)).toBe(true);
    expect(store.putLayer({ ...scrabble, label: "Scrabble board" })).toBe(false);

    expect(useKeystrokesStore.getState().layers.map((layer) => layer.label)).toEqual([
      "Helm console",
      "Scrabble board",
    ]);
  });

  it("updates a layer where it stands, or adds it at the end", () => {
    const store = useKeystrokesStore.getState();
    store.updateLayer(scrabble);
    store.putLayer(helm);
    store.updateLayer({ ...scrabble, label: "Scrabble board" });

    expect(useKeystrokesStore.getState().layers.map((layer) => layer.label)).toEqual([
      "Scrabble board",
      "Helm console",
    ]);
  });

  it("removes a layer and returns it, and ignores one that is not there", () => {
    const store = useKeystrokesStore.getState();
    store.putLayer(scrabble);
    expect(store.removeLayer("#4936")).toEqual(scrabble);
    expect(store.removeLayer("#4936")).toBeUndefined();
    expect(useKeystrokesStore.getState().layers).toEqual([]);
  });

  it("clears every layer and keys mode", () => {
    const store = useKeystrokesStore.getState();
    store.putLayer(scrabble);
    store.setKeysMode(true);
    store.clearLayers();
    expect(useKeystrokesStore.getState().layers).toEqual([]);
    expect(useKeystrokesStore.getState().keysMode).toBe(false);
  });
});

describe("resolveLayer", () => {
  it("marks bindings the client keeps or cannot read as unavailable", () => {
    const resolved = resolveLayer(helm, {});
    expect(resolved.map((binding) => binding.unavailable)).toEqual([
      undefined,
      "The browser keeps this key",
      'Unknown modifier "hyper"',
    ]);
    expect(resolved[0].chord).toEqual({ key: "s", modifiers: ["ctrl"] });
  });

  it("applies a key chosen before binding ids, by command, when one binding has that command", () => {
    const resolved = resolveLayer(helm, {
      "#12": { warp: { key: "j", modifiers: ["ctrl"] } },
      "#4936": { scan: { key: "q", modifiers: [] } },
    });
    expect(resolved[0].chord).toEqual({ key: "s", modifiers: ["ctrl"] });
    expect(resolved[1].chord).toEqual({ key: "j", modifiers: ["ctrl"] });
    expect(resolved[1].unavailable).toBeUndefined();
    expect(resolved[1].changed).toBe(true);
  });
});

describe("bindingId", () => {
  it("names a binding by the key the server sent, whatever its spelling", () => {
    expect(bindingId({ key: "S", modifiers: ["control"] })).toBe("key:ctrl+s");
    expect(bindingId({ key: "left", modifiers: ["shift", "alt"] })).toBe("key:alt+shift+arrowleft");
    expect(bindingId({ key: "x", modifiers: ["hyper"] })).toBe("key:hyper+x");
  });
});

describe("two keys for one command", () => {
  const cursor: KeystrokeLayer = {
    id: "#4936",
    label: "Scrabble",
    modal: true,
    bindings: [
      { key: "a", modifiers: [], command: "press left on #4936", label: "Cursor left", autosend: true },
      { key: "ArrowLeft", modifiers: [], command: "press left on #4936", label: "Cursor left", autosend: true },
    ],
  };

  it("changes only the key the player changed", () => {
    const resolved = resolveLayer(cursor, { "#4936": { "key:a": { key: "j", modifiers: [] } } });
    expect(resolved.map(({ chord }) => chord?.key)).toEqual(["j", "arrowleft"]);
    expect(resolved.map(({ changed }) => changed)).toEqual([true, false]);
  });

  it("ignores a choice stored by command, which cannot say which key it meant", () => {
    const resolved = resolveLayer(cursor, { "#4936": { "press left on #4936": { key: "j", modifiers: [] } } });
    expect(resolved.map(({ chord }) => chord?.key)).toEqual(["a", "arrowleft"]);
  });

  it("counts the other key of the same command as taken", () => {
    expect(keyTakenBy([cursor], {}, { key: "arrowleft", modifiers: [] }, cursor.id, "key:a")).toBe(
      "Scrabble: Cursor left",
    );
  });
});

describe("keysModeLayers", () => {
  it("lists the layers with an installed key that needs keys mode", () => {
    expect(keysModeLayers([scrabble, helm], {}).map((layer) => layer.id)).toEqual(["#4936"]);
    expect(keysModeLayers([helm], {})).toEqual([]);
  });

  it("goes by the player's keys", () => {
    const moved = {
      "#4936": {
        "key:arrowleft": { key: "l", modifiers: ["ctrl" as const] },
        "key:p": { key: "p", modifiers: ["ctrl" as const] },
      },
    };
    expect(keysModeLayers([scrabble], moved)).toEqual([]);
  });
});

describe("findBinding", () => {
  it("fires Ctrl bindings outside keys mode", () => {
    const found = findBinding([helm], {}, false, keyEvent({ key: "s", code: "KeyS", ctrlKey: true }));
    expect(found?.binding.command).toBe("scan");
  });

  it("fires bindings without Ctrl, Alt or Meta only in keys mode", () => {
    const press = keyEvent({ key: "p", code: "KeyP" });
    expect(findBinding([scrabble], {}, false, press)).toBeUndefined();
    expect(findBinding([scrabble], {}, true, press)?.binding.command).toBe("press p on #4936");
  });

  it("never fires on auto-repeat", () => {
    const press = keyEvent({ key: "s", code: "KeyS", ctrlKey: true, repeat: true });
    expect(findBinding([helm], {}, true, press)).toBeUndefined();
  });

  it("lets the layer that arrived last win", () => {
    const press = keyEvent({ key: "s", code: "KeyS", ctrlKey: true });
    expect(findBinding([scrabble, helm], {}, false, press)?.binding.command).toBe("scan");
    expect(findBinding([helm, scrabble], {}, false, press)?.binding.command).toBe("status");
  });

  it("does not fire an unavailable binding", () => {
    const press = keyEvent({ key: "w", code: "KeyW", ctrlKey: true });
    expect(findBinding([helm], {}, false, press)).toBeUndefined();
  });

  it("fires on the player's key and not on the server's", () => {
    const overrides = { "#12": { scan: { key: "k", modifiers: ["ctrl" as const] } } };
    expect(findBinding([helm], overrides, false, keyEvent({ key: "s", code: "KeyS", ctrlKey: true }))).toBeUndefined();
    expect(
      findBinding([helm], overrides, false, keyEvent({ key: "k", code: "KeyK", ctrlKey: true }))?.binding.command,
    ).toBe("scan");
  });
});

describe("keyTakenBy", () => {
  it("names the reserved shortcut or the binding that has the key", () => {
    const layers = [scrabble, helm];
    expect(keyTakenBy(layers, {}, { key: "w", modifiers: ["ctrl"] }, scrabble.id, "key:ctrl+s")).toBe(
      "The browser keeps this key",
    );
    expect(keyTakenBy(layers, {}, { key: "p", modifiers: [] }, helm.id, "key:ctrl+s")).toBe(
      "Scrabble: Place the selected tile",
    );
    expect(keyTakenBy(layers, {}, { key: "q", modifiers: [] }, helm.id, "key:ctrl+s")).toBeUndefined();
  });

  it("does not count the binding being changed", () => {
    expect(keyTakenBy([scrabble], {}, { key: "p", modifiers: [] }, scrabble.id, "key:p")).toBeUndefined();
  });
});

describe("pad bindings and axes", () => {
  const throttle = { name: "throttle", label: "Throttle", min: 0, max: 100, step: 10, centre: "hold" as const, command: "throttle {throttle}" };
  const pitch = { name: "pitch", label: "Pitch", min: -20, max: 20, step: 1, centre: "zero" as const, command: "stick {pitch} {bank}" };
  const cockpit: KeystrokeLayer = {
    id: "#64763",
    label: "Flight controls",
    modal: true,
    bindings: [],
    pads: [
      { pad: "a", command: "takeoff", label: "Take off", autosend: true },
      { pad: "a", command: "land", label: "Land", autosend: true },
    ],
    axes: [throttle, pitch],
  };
  const gunner: KeystrokeLayer = {
    id: "#70000",
    label: "Gunner",
    modal: false,
    bindings: [],
    pads: [{ pad: "rt", command: "fire", label: "Fire", autosend: true }],
    axes: [{ ...throttle, label: "Traverse", command: "traverse {throttle}" }],
  };

  it("finds a pad button in the newest layer first, the last binding in a layer first", () => {
    expect(findPadBinding([cockpit], "a")?.command).toBe("land");
    expect(findPadBinding([cockpit, gunner], "rt")?.command).toBe("fire");
    expect(findPadBinding([cockpit, gunner], "b")).toBeUndefined();
    expect(findPadBinding([scrabble], "a")).toBeUndefined();
  });

  it("offers every layer's axes, a newer layer's axis replacing one of the same name", () => {
    expect(activeAxes([cockpit]).map((axis) => axis.label)).toEqual(["Throttle", "Pitch"]);
    expect(activeAxes([cockpit, gunner]).map((axis) => axis.label)).toEqual(["Pitch", "Traverse"]);
    expect(activeAxes([scrabble, helm])).toEqual([]);
  });
});
