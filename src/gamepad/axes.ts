import type { KeystrokeAxis } from "../stores/keystrokesStore";

/** Which control of a controller moves an axis. */
export interface AxisAssignment {
  /** Index into Gamepad.axes. */
  index: number;
  /** The control's positive end gives the axis's negative values. */
  invert?: boolean;
  /** A lever that stays where it is left (a throttle): for a hold axis its position is the value. */
  lever?: boolean;
}

/** One controller's assignments, by axis name. */
export type DeviceAssignment = Record<string, AxisAssignment>;

/** Saved assignments, by Gamepad.id. */
export type GamepadAssignments = Record<string, DeviceAssignment>;

/** Stick travel ignored around the centre. */
export const DEADZONE = 0.1;

/**
 * Standard mapping: axes 0 and 1 are the left stick (right and pulled back positive), 2 and 3 the right stick.
 * The left stick steers whatever the console offers: side to side banks, turns, steers a car, swings a ship's
 * heading or traverses a gun; pulled back it pitches up, climbs, raises a ship's heading or elevates a gun.
 * The right stick pushed forward opens the throttle or raises a car's or ship's speed.
 */
export function standardAssignment(): DeviceAssignment {
  return {
    bank: { index: 0 },
    turn: { index: 0 },
    steer: { index: 0 },
    xy: { index: 0 },
    traverse: { index: 0 },
    pitch: { index: 1 },
    climb: { index: 1 },
    z: { index: 1 },
    elevation: { index: 1 },
    throttle: { index: 3, invert: true },
    speed: { index: 3, invert: true },
  };
}

/** For a standard-mapping pad, the standard assignment with the saved choices over it; any other controller has only what was saved. */
export function assignmentFor(
  gamepad: Pick<Gamepad, "id" | "mapping">,
  saved: GamepadAssignments,
): DeviceAssignment {
  const own = saved[gamepad.id] ?? {};
  return gamepad.mapping === "standard" ? { ...standardAssignment(), ...own } : own;
}

/** -1..1 with the deadzone removed and the rest stretched back to the full range. */
export function deadzone(raw: number, zone = DEADZONE): number {
  const size = Math.abs(raw);
  if (size <= zone) return 0;
  return Math.sign(raw) * Math.min(1, (size - zone) / (1 - zone));
}

/** A sprung control's position (-1..1, after the deadzone) as the axis's value: 1 is max, -1 is min. */
export function springValue(position: number, axis: KeystrokeAxis): number {
  return position >= 0 ? position * axis.max : -position * axis.min;
}

/** A lever's position (-1..1) as the axis's value: -1 is min, 1 is max. */
export function leverValue(position: number, axis: KeystrokeAxis): number {
  return axis.min + ((Math.max(-1, Math.min(1, position)) + 1) / 2) * (axis.max - axis.min);
}

/** The value kept to the axis's range and rounded to its step. */
export function quantise(value: number, axis: KeystrokeAxis): number {
  const clamped = Math.max(axis.min, Math.min(axis.max, value));
  const stepped = axis.step > 0 ? Math.round(clamped / axis.step) * axis.step : clamped;
  return Math.max(axis.min, Math.min(axis.max, Number(stepped.toFixed(6))));
}

/** The value as sent: no trailing zeros, no "-0". */
export function formatValue(value: number): string {
  const rounded = Number(value.toFixed(6));
  return String(rounded === 0 ? 0 : rounded);
}

/** The command with each {name} filled from values; a name with no value is left as written. */
export function fillCommand(template: string, values: ReadonlyMap<string, number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, name: string) => {
    const value = values.get(name);
    return value === undefined ? whole : formatValue(value);
  });
}

/** The values a typed command gives its {name}s, if the command is that template with numbers in it. */
export function readCommand(template: string, text: string): Map<string, number> | undefined {
  const names: string[] = [];
  const pattern = template
    .split(/(\{\w+\})/)
    .map((part) => {
      const name = /^\{(\w+)\}$/.exec(part)?.[1];
      if (name === undefined) return part.replace(/[.*+?^$()|[\]\\{}]/g, "\\$&");
      names.push(name);
      return "(-?\\d+(?:\\.\\d+)?)";
    })
    .join("");
  const found = new RegExp(`^\\s*${pattern}\\s*$`, "i").exec(text);
  if (!found) return undefined;
  return new Map(names.map((name, index) => [name, Number(found[index + 1])]));
}

const STANDARD_AXES = ["left stick, side to side", "left stick, forward and back", "right stick, side to side", "right stick, forward and back"];

/** The controllers the browser reports as connected. */
export function connectedPads(): Gamepad[] {
  if (typeof navigator === "undefined" || typeof navigator.getGamepads !== "function") return [];
  return navigator.getGamepads().filter((gamepad): gamepad is Gamepad => Boolean(gamepad?.connected));
}

/** An assignment in words, as Preferences > Keys shows it: "right stick, forward and back, reversed". */
export function controlText(gamepad: Pick<Gamepad, "mapping">, assigned: AxisAssignment | undefined): string {
  if (!assigned) return "not assigned";
  const name = gamepad.mapping === "standard" && assigned.index < STANDARD_AXES.length
    ? STANDARD_AXES[assigned.index]
    : `axis ${assigned.index + 1}`;
  return [name, assigned.invert ? "reversed" : "", assigned.lever ? "lever" : ""].filter(Boolean).join(", ");
}
