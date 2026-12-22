import { create } from "zustand";
import { clearFailure, tellFailure } from "../failures";
import { subscribeWithSelector } from "zustand/middleware";
import {
  loadStoredValue,
  saveStoredValue,
  type LocalStorageSchema,
} from "../persistence";
import type { Chord } from "../keystrokeChords";
import type { AudioCategory } from "../audio/audioDiagnostics";
import type { DeviceAssignment, GamepadAssignments } from "../gamepad/axes";

export enum AutoreadMode {
  Off = "off",
  Unfocused = "unfocused",
  All = "all",
}

export type GeneralPreferences = {
  localEcho: boolean;
  syncTimezoneToServer: boolean;
  syncLocationToServer: boolean;
  // Count missed notifications on the installed app's icon.
  appBadge: boolean;
};

export type SpeechPreferences = {
  autoreadMode: AutoreadMode;
  voice: string;
  rate: number;
  pitch: number;
  volume: number;
};

export type SoundLevels = Record<AudioCategory, { volume: number; muted: boolean }>;

/** A saved set of levels, with the volume of client speech. */
export type SoundMix = { name: string; levels: SoundLevels; speech: number };

export type SoundPreferences = {
  muteInBackground: boolean;
  volume: number;
  // Turn the sound scene with the device's motion sensor (src/audio/headTracking.ts).
  headTracking: boolean;
  // Each kind of sound, under the master volume (src/audio/mix.ts).
  levels: SoundLevels;
  mixes: SoundMix[];
  // The kinds that are quieter while the player reviews output.
  lowerInReview: AudioCategory[];
};

// "default" follows the Speech tab's Auto Read; the others override it for
// one channel.
export type ChannelReadMode = AutoreadMode | "default";

export type ChannelPreferences = {
  autoreadMode: ChannelReadMode;
  // A speechSynthesis voice name; "" is the Speech tab's voice.
  voice: string;
  notify: boolean;
};

export type EditorPreferences = {
  autocompleteEnabled: boolean;
  accessibilityMode: boolean;
  // Show `"text";` statements as `// text` when opening MOO code. Saving always
  // turns `//` lines back into statements, whatever this says.
  lineComments: boolean;
};

export type NavigationKeyScheme = "jkli" | "wasd" | "dvorak-rh" | "dvorak-lh";

export type KeyboardPreferences = {
  navigationKeyScheme: NavigationKeyScheme;
};

export type MidiPreferences = {
  enabled: boolean;
  lastInputDeviceId?: string;
  lastOutputDeviceId?: string;
};

export type HapticsPreferences = {
  enabled: boolean;
  intensityCap: number;
  autoStopTimeout: number;
};

export type AutologgingPreferences = {
  enabled: boolean;
  maxBytes: number;
};

export type VoiceInputPreferences = {
  enabled: boolean;
  // Send what was heard as soon as it is final, instead of leaving it in the
  // command input to check.
  sendImmediately: boolean;
  // A BCP 47 tag; "" follows the page language.
  language: string;
};

export type StatusCuePreference = {
  enabled: boolean;
  // 0 to 1, under the master volume.
  volume: number;
};

// The status sounds (src/status/statusCues.ts) and spoken warnings, one entry per cue.
export type StatusPreferences = {
  // A pitched tone when a power or body reserve moves by a step.
  reserveTones: StatusCuePreference;
  // A heartbeat when your health crosses into another band; faster when lower.
  heartbeat: StatusCuePreference;
  // Spoken warnings when your health falls below 50, 25 and 10 percent.
  warnings: { enabled: boolean };
  // A pitched blip when your target's health changes.
  targetBlip: StatusCuePreference;
  // A rising or falling pair of tones when you gain or lose an effect.
  effectEarcons: StatusCuePreference;
  // A spoken line naming the effects gained and lost, such as "Gained haste. Lost bless".
  effectSpeech: { enabled: boolean };
};

export type PrefState = {
  general: GeneralPreferences;
  speech: SpeechPreferences;
  sound: SoundPreferences;
  // Keyed by the channel name the server uses in Comm.Channel.Text. A channel
  // with no entry follows Auto Read, the Speech voice, and does not notify.
  channels: { [channelName: string]: ChannelPreferences };
  editor: EditorPreferences;
  keyboard: KeyboardPreferences;
  midi: MidiPreferences;
  haptics: HapticsPreferences;
  autologging: AutologgingPreferences;
  voiceInput: VoiceInputPreferences;
  status: StatusPreferences;
  // Keys the player chose for server key layers, keyed by layer id and then by
  // bindingId (the key the server sent). Older choices are keyed by command.
  keystrokes: KeystrokeOverrides;
  // Which control of each game controller moves which axis, by Gamepad.id; a standard pad without one uses the default.
  gamepads: GamepadAssignments;
};

export type KeystrokeOverrides = {
  [layerId: string]: { [command: string]: Chord };
};

type PrefActions = {
  setGeneral: (data: GeneralPreferences) => void;
  setSpeech: (data: SpeechPreferences) => void;
  setSound: (data: SoundPreferences) => void;
  setChannelPreferences: (channelName: string, data: ChannelPreferences) => void;
  setEditorAutocompleteEnabled: (value: boolean) => void;
  setEditorAccessibilityMode: (value: boolean) => void;
  setEditorLineComments: (value: boolean) => void;
  setKeyboard: (data: KeyboardPreferences) => void;
  setMidi: (data: MidiPreferences) => void;
  setHaptics: (data: HapticsPreferences) => void;
  setAutologging: (data: AutologgingPreferences) => void;
  setVoiceInput: (data: VoiceInputPreferences) => void;
  setStatus: (data: StatusPreferences) => void;
  setKeystrokeOverride: (layerId: string, bindingId: string, chord: Chord) => void;
  /** Saves a controller's assignment; undefined goes back to the default. */
  setGamepadAssignment: (deviceId: string, assignment: DeviceAssignment | undefined) => void;
};

const STORAGE_KEY = "preferences";
const STORAGE_VERSION = 3;
const PERSIST_DEBOUNCE_MS = 250;
const NOT_SAVED = "Your preferences could not be saved in this browser. They last only until this page closes.";

function getInitialPreferences(): PrefState {
  return {
    general: {
      localEcho: false,
      syncTimezoneToServer: true,
      syncLocationToServer: false,
      appBadge: true,
    },
    speech: {
      autoreadMode: AutoreadMode.Off,
      voice: "",
      rate: 1.0,
      pitch: 1.0,
      volume: 1.0,
    },
    sound: {
      muteInBackground: false,
      volume: 1.0,
      headTracking: false,
      levels: {
        music: { volume: 1, muted: false },
        effects: { volume: 1, muted: false },
        ambience: { volume: 1, muted: false },
        voice: { volume: 1, muted: false },
        ui: { volume: 1, muted: false },
      },
      mixes: [],
      lowerInReview: [],
    },
    channels: {
      say_to_you: { autoreadMode: "default", voice: "", notify: true },
    },
    editor: { autocompleteEnabled: true, accessibilityMode: true, lineComments: false },
    keyboard: { navigationKeyScheme: "jkli" },
    midi: { enabled: true },
    haptics: { enabled: false, intensityCap: 1.0, autoStopTimeout: 5 },
    autologging: { enabled: false, maxBytes: 100 * 1024 * 1024 },
    voiceInput: { enabled: false, sendImmediately: false, language: "" },
    status: {
      reserveTones: { enabled: true, volume: 0.5 },
      heartbeat: { enabled: true, volume: 0.5 },
      warnings: { enabled: true },
      targetBlip: { enabled: true, volume: 0.5 },
      effectEarcons: { enabled: true, volume: 0.5 },
      effectSpeech: { enabled: true },
    },
    keystrokes: {},
    gamepads: {},
  };
}

function mergePreferences(initial: PrefState, stored: PrefState): PrefState {
  // Deep-merge stored values onto defaults so newly-added preferences appear,
  // and strip removed haptics fields from old localStorage data.
  const storedHaptics = (stored.haptics ?? {}) as Record<string, unknown>;
  const { intifaceUrl, autoConnect, ...cleanHaptics } = storedHaptics;
  return {
    ...initial,
    general: { ...initial.general, ...stored.general },
    speech: { ...initial.speech, ...stored.speech },
    sound: {
      ...initial.sound,
      ...stored.sound,
      levels: { ...initial.sound.levels, ...stored.sound?.levels },
    },
    channels: { ...initial.channels, ...stored.channels },
    editor: { ...initial.editor, ...stored.editor },
    keyboard: { ...initial.keyboard, ...stored.keyboard },
    midi: { ...initial.midi, ...stored.midi },
    haptics: { ...initial.haptics, ...cleanHaptics },
    autologging: { ...initial.autologging, ...stored.autologging },
    voiceInput: { ...initial.voiceInput, ...stored.voiceInput },
    status: {
      reserveTones: { ...initial.status.reserveTones, ...stored.status?.reserveTones },
      heartbeat: { ...initial.status.heartbeat, ...stored.status?.heartbeat },
      warnings: { ...initial.status.warnings, ...stored.status?.warnings },
      targetBlip: { ...initial.status.targetBlip, ...stored.status?.targetBlip },
      effectEarcons: { ...initial.status.effectEarcons, ...stored.status?.effectEarcons },
      effectSpeech: { ...initial.status.effectSpeech, ...stored.status?.effectSpeech },
    },
    keystrokes: { ...initial.keystrokes, ...stored.keystrokes },
    gamepads: { ...initial.gamepads, ...stored.gamepads },
  };
}

const preferencesSchema: LocalStorageSchema<PrefState> = {
  key: STORAGE_KEY,
  version: STORAGE_VERSION,
  migrate: (data, storedVersion) => {
    if (
      storedVersion > STORAGE_VERSION ||
      typeof data !== "object" ||
      data === null
    ) {
      return undefined;
    }

    const parsed = data as PrefState & { general?: { volume?: number } };

    // Version 0 stored the raw preference object. Move the old general volume
    // into sound before normalizing every version against current defaults.
    if (storedVersion === 0 && parsed.general?.volume !== undefined && parsed.sound) {
      if (!parsed.sound.volume) {
        parsed.sound.volume = parsed.general.volume;
      }
      delete parsed.general.volume;
    }

    // Before version 2 nothing read or wrote channel settings; the only stored
    // entry was a default under "sayto", a name the server never sends.
    if (storedVersion < 2) {
      delete (parsed as Partial<PrefState>).channels;
    }

    // Version 3 turned MIDI on by default; turn it on once for older saves.
    if (storedVersion < 3) {
      parsed.midi = { ...parsed.midi, enabled: true };
    }

    return mergePreferences(getInitialPreferences(), parsed);
  },
};

function loadPreferences(): PrefState {
  const initial = getInitialPreferences();
  return loadStoredValue(preferencesSchema, initial);
}

/**
 * Reactive preferences store. Read in React with selectors
 * (`usePreferences((s) => s.speech)`) and imperatively elsewhere
 * (`usePreferences.getState()`). Persisted to localStorage in the same raw
 * shape used before the Zustand migration, so existing saved preferences load.
 */
export const usePreferences = create<PrefState & PrefActions>()(
  subscribeWithSelector((set) => ({
    ...loadPreferences(),
    setGeneral: (data) => set({ general: data }),
    setSpeech: (data) => set({ speech: data }),
    setSound: (data) => set({ sound: data }),
    setChannelPreferences: (channelName, data) =>
      set((s) => ({ channels: { ...s.channels, [channelName]: data } })),
    setEditorAutocompleteEnabled: (value) =>
      set((s) => ({ editor: { ...s.editor, autocompleteEnabled: value } })),
    setEditorAccessibilityMode: (value) =>
      set((s) => ({ editor: { ...s.editor, accessibilityMode: value } })),
    setEditorLineComments: (value) =>
      set((s) => ({ editor: { ...s.editor, lineComments: value } })),
    setKeyboard: (data) => set({ keyboard: data }),
    setMidi: (data) => set({ midi: data }),
    setHaptics: (data) => set({ haptics: data }),
    setAutologging: (data) => set({ autologging: data }),
    setVoiceInput: (data) => set({ voiceInput: data }),
    setStatus: (data) => set({ status: data }),
    setKeystrokeOverride: (layerId, bindingId, chord) =>
      set((s) => ({
        keystrokes: {
          ...s.keystrokes,
          [layerId]: { ...s.keystrokes[layerId], [bindingId]: chord },
        },
      })),
    setGamepadAssignment: (deviceId, assignment) =>
      set((s) => {
        const { [deviceId]: _old, ...others } = s.gamepads;
        return { gamepads: assignment ? { ...others, [deviceId]: assignment } : others };
      }),
  })),
);

let pendingPersistState: PrefState & PrefActions | undefined;
let persistTimer: number | undefined;

function flushPendingPreferences(): void {
  if (!pendingPersistState) return;

  if (persistTimer !== undefined) {
    window.clearTimeout(persistTimer);
    persistTimer = undefined;
  }

  // JSON.stringify drops the action functions, leaving the PrefState data
  // inside the shared versioned persistence envelope.
  if (saveStoredValue(preferencesSchema, pendingPersistState) === "saved") {
    pendingPersistState = undefined;
    clearFailure(NOT_SAVED);
  } else tellFailure(NOT_SAVED);
}

usePreferences.subscribe((state) => {
  pendingPersistState = state;
  if (persistTimer !== undefined) {
    window.clearTimeout(persistTimer);
  }
  persistTimer = window.setTimeout(
    flushPendingPreferences,
    PERSIST_DEBOUNCE_MS,
  );
});

window.addEventListener("pagehide", flushPendingPreferences);
