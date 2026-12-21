import { create } from "zustand";
import {
  type Chord,
  chordsEqual,
  isTypingChord,
  matchesEvent,
  parseChord,
} from "../keystrokeChords";
import { INTERACT_CHORD, interactKeyHelp, reservedReason } from "../reservedShortcuts";
import type { KeystrokeOverrides } from "./preferencesStore";

/** One binding as the server sent it, with defaults filled in. */
export interface KeystrokeBinding {
  key: string;
  modifiers: string[];
  command: string;
  /** Older `Bind` messages may leave it out. */
  label?: string;
  autosend: boolean;
}

/** A game controller button binding: the button by its standard-mapping name (docs/keystrokes.md). */
export interface PadBinding {
  pad: string;
  command: string;
  label?: string;
  autosend: boolean;
}

/** A continuous control the server offers: a stick axis, throttle or pedal moves it (docs/keystrokes.md). */
export interface KeystrokeAxis {
  name: string;
  label: string;
  min: number;
  max: number;
  step: number;
  unit?: string;
  /** zero: sprung, back to 0 when let go; hold: stays where it was left. */
  centre: "zero" | "hold";
  /** {name} placeholders take the axes' values. */
  command: string;
  /** A hold axis's value when the layer was sent; the controller moves it from there. */
  value?: number;
}

export interface KeystrokeLayer {
  id: string;
  label: string;
  modal: boolean;
  bindings: KeystrokeBinding[];
  pads?: PadBinding[];
  axes?: KeystrokeAxis[];
}

export interface ResolvedBinding {
  binding: KeystrokeBinding;
  /** The key that fires it: the player's choice if any, else the server's. */
  chord?: Chord;
  /** Why it is not installed. */
  unavailable?: string;
  /** The player chose this key. */
  changed: boolean;
}

interface KeystrokesState {
  /** In arrival order; the last one wins a key two layers bind. */
  layers: KeystrokeLayer[];
  keysMode: boolean;
  interacting: boolean;
  interactMessage?: string;
  keysHelp: boolean;
  /** A staged command turned keys mode off; sending it turns keys mode back on. */
  resumeOnSend: boolean;
  /** Adds or replaces a layer; true when its id is new. */
  putLayer: (layer: KeystrokeLayer) => boolean;
  /** Replaces a layer where it stands, or adds it at the end. */
  updateLayer: (layer: KeystrokeLayer) => void;
  removeLayer: (id: string) => KeystrokeLayer | undefined;
  clearLayers: () => void;
  setKeysMode: (on: boolean) => void;
  /** Keys mode off until the player sends the command a binding staged. */
  pauseKeysMode: () => void;
  /** The last command the player sent from the input, as a new object each time. */
  lastCommand: { text: string } | undefined;
  /** The player sent a command; true when that turned keys mode back on. */
  commandSent: (text?: string) => boolean;
}

export const useKeystrokesStore = create<KeystrokesState>((set, get) => ({
  layers: [],
  keysMode: false,
  interacting: false,
  keysHelp: false,
  resumeOnSend: false,
  putLayer: (layer) => {
    const others = get().layers.filter((existing) => existing.id !== layer.id);
    const isNew = others.length === get().layers.length;
    set({ layers: [...others, layer] });
    return isNew;
  },
  updateLayer: (layer) => {
    const { layers } = get();
    set({
      layers: layers.some((existing) => existing.id === layer.id)
        ? layers.map((existing) => (existing.id === layer.id ? layer : existing))
        : [...layers, layer],
    });
  },
  removeLayer: (id) => {
    const removed = get().layers.find((layer) => layer.id === id);
    if (removed) set({ layers: get().layers.filter((layer) => layer !== removed) });
    return removed;
  },
  clearLayers: () => set({ layers: [], keysMode: false, resumeOnSend: false, interacting: false, keysHelp: false }),
  setKeysMode: (keysMode) => set({ keysMode, resumeOnSend: false, interacting: keysMode && get().interacting }),
  pauseKeysMode: () => set({ keysMode: false, resumeOnSend: true }),
  lastCommand: undefined,
  commandSent: (text) => {
    if (text !== undefined) set({ lastCommand: { text } });
    if (!get().resumeOnSend) return false;
    set({ keysMode: true, resumeOnSend: false });
    return true;
  },
}));

export function bindingLabel(binding: KeystrokeBinding): string {
  return binding.label ?? binding.command;
}

/**
 * What a player's key choice is stored under: the key the server sent, so two keys a layer gives one
 * command keep separate choices.
 */
export function bindingId(binding: Pick<KeystrokeBinding, "key" | "modifiers">): string {
  const parsed = parseChord(binding.key, binding.modifiers);
  const keys = parsed.chord ? [...parsed.chord.modifiers, parsed.chord.key] : [...binding.modifiers, binding.key];
  return `key:${keys.join("+")}`;
}

/** The player's key for a binding: by binding id, or a choice stored by command before ids, if only one binding has that command. */
export function overrideFor(layer: KeystrokeLayer, binding: KeystrokeBinding, overrides: KeystrokeOverrides): Chord | undefined {
  const chosen = overrides[layer.id];
  if (!chosen) return undefined;
  const byId = chosen[bindingId(binding)];
  if (byId) return byId;
  const sameCommand = layer.bindings.filter((other) => other.command === binding.command).length;
  return sameCommand === 1 && Object.hasOwn(chosen, binding.command) ? chosen[binding.command] : undefined;
}

export function resolveLayer(layer: KeystrokeLayer, overrides: KeystrokeOverrides): ResolvedBinding[] {
  return layer.bindings.map((binding) => {
    const override = overrideFor(layer, binding, overrides);
    const parsed = override
      ? parseChord(override.key, override.modifiers)
      : parseChord(binding.key, binding.modifiers);
    const changed = override !== undefined;
    if (!parsed.chord) return { binding, unavailable: parsed.error, changed };
    return { binding, chord: parsed.chord, unavailable: reservedReason(parsed.chord), changed };
  });
}

/** Newest layer and last binding win. Stop as soon as dispatch finds its key. */
export function* activeBindings(
  layers: readonly KeystrokeLayer[],
  overrides: KeystrokeOverrides,
  keysMode: boolean,
  interacting = useKeystrokesStore.getState().interacting,
) {
  const seen = new Set<string>();
  for (const layer of [...layers].reverse()) {
    for (const resolved of resolveLayer(layer, overrides).reverse()) {
      const { chord, unavailable } = resolved;
      if (!chord || unavailable || (!keysMode && isTypingChord(chord))) continue;
      if (keysMode && interacting && (chordsEqual(chord, INTERACT_CHORD) || interactKeyHelp(chord))) continue;
      const id = [...chord.modifiers, chord.key].join("+");
      if (seen.has(id)) continue;
      seen.add(id);
      yield { ...resolved, chord, layer };
    }
  }
}

export function findBinding(
  layers: readonly KeystrokeLayer[],
  overrides: KeystrokeOverrides,
  keysMode: boolean,
  event: KeyboardEvent,
): ResolvedBinding | undefined {
  if (event.repeat) return undefined;
  for (const found of activeBindings(layers, overrides, keysMode)) {
    if (matchesEvent(found.chord, event)) return found;
  }
  return undefined;
}

/** The binding a pad button fires, if any: the newest layer first, the last binding in a layer first. */
export function findPadBinding(layers: readonly KeystrokeLayer[], pad: string): PadBinding | undefined {
  for (const layer of [...layers].reverse()) {
    const found = [...(layer.pads ?? [])].reverse().find((binding) => binding.pad === pad);
    if (found) return found;
  }
  return undefined;
}

/** The axes on offer: every layer's, a newer layer's axis replacing an older one of the same name. */
export function activeAxes(layers: readonly KeystrokeLayer[]): KeystrokeAxis[] {
  const byName = new Map<string, KeystrokeAxis>();
  for (const layer of layers) {
    for (const axis of layer.axes ?? []) {
      byName.delete(axis.name);
      byName.set(axis.name, axis);
    }
  }
  return [...byName.values()];
}

/** Bindings that fire only in keys mode: installed, on a key without Ctrl, Alt or Meta. */
export function keysModeBindings(layer: KeystrokeLayer, overrides: KeystrokeOverrides): ResolvedBinding[] {
  return resolveLayer(layer, overrides).filter(
    ({ chord, unavailable }) => chord !== undefined && unavailable === undefined && isTypingChord(chord),
  );
}

/** The layers that have a key only keys mode can fire; keys mode is for nothing else. */
export function keysModeLayers(layers: readonly KeystrokeLayer[], overrides: KeystrokeOverrides): KeystrokeLayer[] {
  return layers.filter((layer) => keysModeBindings(layer, overrides).length > 0);
}

/** Why `chord` cannot be given to a layer's binding (`id` from bindingId), or nothing when it is free. */
export function keyTakenBy(
  layers: readonly KeystrokeLayer[],
  overrides: KeystrokeOverrides,
  chord: Chord,
  layerId: string,
  id: string,
): string | undefined {
  const reserved = reservedReason(chord);
  if (reserved) return reserved;
  for (const layer of layers) {
    for (const resolved of resolveLayer(layer, overrides)) {
      if (layer.id === layerId && bindingId(resolved.binding) === id) continue;
      if (resolved.chord && chordsEqual(resolved.chord, chord)) {
        return `${layer.label}: ${bindingLabel(resolved.binding)}`;
      }
    }
  }
  return undefined;
}
