import {
  activeAxes,
  findPadBinding,
  type KeystrokeAxis,
  type KeystrokeLayer,
  type PadBinding,
} from "../stores/keystrokesStore";
import {
  assignmentFor,
  deadzone,
  fillCommand,
  type GamepadAssignments,
  leverValue,
  quantise,
  readCommand,
  springValue,
} from "./axes";

/** buttons[i] of the standard mapping, by the name a pad binding uses (docs/keystrokes.md). */
export const PAD_NAMES = [
  "a", "b", "x", "y", "lb", "rb", "lt", "rt", "back", "start", "ls", "rs", "up", "down", "left", "right", "home",
] as const;

/** Commands for one axis go no faster than this. */
export const SEND_INTERVAL_MS = 250;

/** The longest gap one poll counts when it moves a hold axis at a rate. */
const MAX_STEP_S = 0.25;

export interface GamepadInputDeps {
  getGamepads: () => readonly (Gamepad | null)[];
  layers: () => readonly KeystrokeLayer[];
  assignments: () => GamepadAssignments;
  /** The page has focus and no dialog is open. */
  active: () => boolean;
  send: (command: string) => void;
  pad: (binding: PadBinding) => void;
  /** Every connected controller at each poll, or none while the page is not active or a layer has axes. */
  walk?: (gamepads: readonly Gamepad[]) => void;
}

interface CommandState {
  /** What was last sent, or what the command said when it was first seen. */
  text: string;
  at: number;
}

/**
 * Turns controllers into the commands of the axes and pad buttons the layers offer. Call poll() often
 * (every animation frame or 50 ms): it reads every controller, moves each axis, and sends a command when
 * one of its rounded values changed, at most every 250 ms, so the last value is sent once it settles.
 */
export class GamepadInput {
  /** Hold axes' values, by name. */
  private readonly held = new Map<string, number>();
  /** The value the server last gave a hold axis, so a new one replaces what the client holds. */
  private readonly serverValue = new Map<string, number>();
  private readonly commands = new Map<string, CommandState>();
  private readonly pressed = new Map<number, boolean[]>();
  private lastPoll: number | undefined;

  constructor(private readonly deps: GamepadInputDeps) {}

  poll(now: number): void {
    const step = this.lastPoll === undefined ? 0 : Math.min(MAX_STEP_S, Math.max(0, (now - this.lastPoll) / 1000));
    this.lastPoll = now;
    const gamepads = this.deps.getGamepads().filter((gamepad): gamepad is Gamepad => Boolean(gamepad?.connected));
    const layers = this.deps.layers();
    const active = this.deps.active();
    this.pollButtons(gamepads, layers, active);
    this.deps.walk?.(active && activeAxes(layers).length === 0 ? gamepads : []);
    this.pollAxes(gamepads, activeAxes(layers), active ? step : 0, now, active);
  }

  /**
   * A command the player sent some other way (typed, or a key). When it is an axis command with numbers,
   * those become the hold axes' values and the command's last text, so the controller carries on from there.
   */
  noteCommand(text: string): void {
    for (const axis of activeAxes(this.deps.layers())) {
      const values = readCommand(axis.command, text);
      const value = values?.get(axis.name);
      if (value === undefined) continue;
      if (axis.centre === "hold") this.held.set(axis.name, quantise(value, axis));
      const state = this.commands.get(axis.command);
      if (state) state.text = text.trim();
    }
  }

  private pollButtons(gamepads: readonly Gamepad[], layers: readonly KeystrokeLayer[], active: boolean): void {
    const seen = new Set<number>();
    for (const gamepad of gamepads) {
      seen.add(gamepad.index);
      const before = this.pressed.get(gamepad.index);
      const now = gamepad.buttons.map((button) => button.pressed);
      this.pressed.set(gamepad.index, now);
      // A controller just seen, or a button held while the page had no focus, fires nothing until pressed again.
      if (!before || !active || gamepad.mapping !== "standard") continue;
      PAD_NAMES.forEach((name, index) => {
        if (!now[index] || before[index]) return;
        const binding = findPadBinding(layers, name);
        if (binding) this.deps.pad(binding);
      });
    }
    for (const index of [...this.pressed.keys()]) if (!seen.has(index)) this.pressed.delete(index);
  }

  private pollAxes(
    gamepads: readonly Gamepad[],
    axes: readonly KeystrokeAxis[],
    step: number,
    now: number,
    active: boolean,
  ): void {
    const saved = this.deps.assignments();
    const values = new Map<string, number>();
    for (const axis of axes) {
      if (axis.centre === "hold") {
        if (axis.value !== undefined && this.serverValue.get(axis.name) !== axis.value) {
          this.serverValue.set(axis.name, axis.value);
          this.held.set(axis.name, quantise(axis.value, axis));
        }
        let value = this.held.get(axis.name) ?? quantise(Math.max(axis.min, Math.min(axis.max, 0)), axis);
        for (const gamepad of gamepads) {
          const assigned = assignmentFor(gamepad, saved)[axis.name];
          if (!assigned || !active) continue;
          const raw = (gamepad.axes[assigned.index] ?? 0) * (assigned.invert ? -1 : 1);
          value = assigned.lever
            ? leverValue(raw, axis)
            : value + deadzone(raw) * ((axis.max - axis.min) / 2) * step;
        }
        value = Math.max(axis.min, Math.min(axis.max, value));
        this.held.set(axis.name, value);
        values.set(axis.name, quantise(value, axis));
        continue;
      }
      let value = 0;
      for (const gamepad of gamepads) {
        const assigned = assignmentFor(gamepad, saved)[axis.name];
        if (!assigned || !active) continue;
        const raw = (gamepad.axes[assigned.index] ?? 0) * (assigned.invert ? -1 : 1);
        const moved = springValue(deadzone(raw), axis);
        if (Math.abs(moved) > Math.abs(value)) value = moved;
      }
      values.set(axis.name, quantise(value, axis));
    }

    const templates = new Set(axes.map((axis) => axis.command));
    for (const template of [...this.commands.keys()]) if (!templates.has(template)) this.commands.delete(template);
    for (const name of [...this.held.keys()]) {
      if (!axes.some((axis) => axis.name === name && axis.centre === "hold")) {
        this.held.delete(name);
        this.serverValue.delete(name);
      }
    }

    for (const template of templates) {
      const text = fillCommand(template, values);
      const state = this.commands.get(template);
      if (!state) {
        // A command first seen is where the controls stand now: nothing to send.
        this.commands.set(template, { text, at: -Infinity });
        continue;
      }
      if (text === state.text || now - state.at < SEND_INTERVAL_MS) continue;
      state.text = text;
      state.at = now;
      this.deps.send(text);
    }
  }
}

/** Polls the browser's controllers 20 times a second while any is connected. Returns a stop function. */
export function startGamepadInput(deps: Omit<GamepadInputDeps, "getGamepads"> & { changed?: () => void }): {
  input: GamepadInput;
  stop: () => void;
} {
  const getGamepads = () =>
    typeof navigator !== "undefined" && typeof navigator.getGamepads === "function" ? navigator.getGamepads() : [];
  const input = new GamepadInput({ ...deps, getGamepads });
  let timer: ReturnType<typeof setInterval> | undefined;
  const run = () => {
    if (timer !== undefined) return;
    timer = setInterval(() => {
      if (!getGamepads().some((gamepad) => gamepad?.connected)) {
        clearInterval(timer);
        timer = undefined;
        deps.walk?.([]);
        return;
      }
      input.poll(performance.now());
    }, 50);
  };
  const onConnected = () => {
    run();
    deps.changed?.();
  };
  const onDisconnected = () => deps.changed?.();
  if (typeof window !== "undefined") {
    window.addEventListener("gamepadconnected", onConnected);
    window.addEventListener("gamepaddisconnected", onDisconnected);
  }
  if (getGamepads().some((gamepad) => gamepad?.connected)) run();
  return {
    input,
    stop: () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("gamepadconnected", onConnected);
        window.removeEventListener("gamepaddisconnected", onDisconnected);
      }
      if (timer !== undefined) clearInterval(timer);
      timer = undefined;
    },
  };
}
