import { describe, expect, it } from "vitest";
import type { KeystrokeAxis } from "../stores/keystrokesStore";
import {
  assignmentFor,
  deadzone,
  fillCommand,
  formatValue,
  leverValue,
  quantise,
  readCommand,
  springValue,
  standardAssignment,
} from "./axes";

const pitch: KeystrokeAxis = { name: "pitch", label: "Pitch", min: -20, max: 20, step: 1, centre: "zero", command: "stick {pitch} {bank}" };
const climb: KeystrokeAxis = { name: "climb", label: "Climb rate", min: -5, max: 5, step: 0.5, centre: "zero", command: "point {turn} {climb}" };
const throttle: KeystrokeAxis = { name: "throttle", label: "Throttle", min: 0, max: 100, step: 10, centre: "hold", command: "throttle {throttle}" };

describe("axis shaping", () => {
  it("ignores the deadzone and stretches the rest to the full range", () => {
    expect(deadzone(0.05)).toBe(0);
    expect(deadzone(-0.1)).toBe(0);
    expect(deadzone(1)).toBe(1);
    expect(deadzone(-1)).toBe(-1);
    expect(deadzone(0.55)).toBeCloseTo(0.5);
  });

  it("maps a sprung control to min..max and a lever from min to max", () => {
    expect(springValue(1, pitch)).toBe(20);
    expect(springValue(-0.5, pitch)).toBe(-10);
    expect(leverValue(-1, throttle)).toBe(0);
    expect(leverValue(0, throttle)).toBe(50);
    expect(leverValue(1, throttle)).toBe(100);
  });

  it("rounds to the step inside the range and writes no trailing zeros", () => {
    expect(quantise(7.4, pitch)).toBe(7);
    expect(quantise(25, pitch)).toBe(20);
    expect(quantise(-2.3, climb)).toBe(-2.5);
    expect(quantise(0.1 + 0.2, climb)).toBe(0.5);
    expect(formatValue(-2.5)).toBe("-2.5");
    expect(formatValue(5)).toBe("5");
    expect(formatValue(-0)).toBe("0");
  });

  it("fills a command from the values and reads one back", () => {
    const values = new Map([["pitch", 3], ["bank", -10]]);
    expect(fillCommand("stick {pitch} {bank}", values)).toBe("stick 3 -10");
    expect(fillCommand("point {turn} {climb}", values)).toBe("point {turn} {climb}");
    expect(readCommand("stick {pitch} {bank}", " stick 4 -2.5 ")).toEqual(new Map([["pitch", 4], ["bank", -2.5]]));
    expect(readCommand("throttle {throttle}", "throttle up")).toBeUndefined();
    expect(readCommand("throttle {throttle}", "throttle 70 now")).toBeUndefined();
  });

  it("gives a standard pad the default assignment, any other controller only what was saved", () => {
    expect(assignmentFor({ id: "pad", mapping: "standard" }, {})).toEqual(standardAssignment());
    expect(assignmentFor({ id: "stick", mapping: "" }, {})).toEqual({});
    expect(assignmentFor({ id: "stick", mapping: "" }, { stick: { throttle: { index: 2, lever: true } } })).toEqual({
      throttle: { index: 2, lever: true },
    });
    expect(assignmentFor({ id: "pad", mapping: "standard" }, { pad: { throttle: { index: 2 } } })).toEqual({
      ...standardAssignment(),
      throttle: { index: 2 },
    });
  });

  it("gives every vehicle axis the MOO sends a control on a standard pad", () => {
    const names = ["pitch", "bank", "turn", "climb", "throttle", "steer", "speed", "xy", "z", "traverse", "elevation"];
    expect(names.filter((name) => !standardAssignment()[name])).toEqual([]);
  });
});
