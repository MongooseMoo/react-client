import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mockAnnounce } = vi.hoisted(() => ({ mockAnnounce: vi.fn() }));

vi.mock("@react-aria/live-announcer", () => ({
  announce: mockAnnounce,
}));

import { useKeystrokesStore } from "../stores/keystrokesStore";
import { usePreferences } from "../stores/preferencesStore";
import GamepadPreferences from "./GamepadPreferences";

const flight = {
  id: "#64763",
  label: "Flight controls",
  modal: false,
  bindings: [],
  axes: [
    { name: "pitch", label: "Pitch", min: -20, max: 20, step: 1, unit: "degrees", centre: "zero" as const, command: "stick {pitch} {bank}" },
    { name: "throttle", label: "Throttle", min: 0, max: 100, step: 10, unit: "per cent", centre: "hold" as const, command: "throttle {throttle}" },
  ],
};

describe("GamepadPreferences", () => {
  let quadrant: number[];

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setInterval", "clearInterval", "setTimeout", "clearTimeout", "performance"] });
    mockAnnounce.mockClear();
    usePreferences.setState({ gamepads: {} });
    useKeystrokesStore.getState().clearLayers();
    quadrant = [0, 0, -1];
    Object.defineProperty(navigator, "getGamepads", {
      configurable: true,
      value: () => [
        { id: "Xbox pad", index: 0, connected: true, mapping: "standard", axes: [0, 0, 0, 0], buttons: [] },
        { id: "Throttle quadrant", index: 1, connected: true, mapping: "", axes: [...quadrant], buttons: [] },
      ],
    });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    Reflect.deleteProperty(navigator, "getGamepads");
  });

  it("shows each controller's control for each axis, the standard pad's by default", () => {
    act(() => {
      useKeystrokesStore.getState().putLayer(flight);
    });
    render(<GamepadPreferences />);

    expect(screen.getByRole("button", { name: "Assign Pitch, now left stick, forward and back" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Assign Throttle, now right stick, forward and back, reversed" })).toBeTruthy();
    expect(screen.getAllByRole("button", { name: "Assign Throttle, now not assigned" })).toHaveLength(1);
  });

  it("takes the control moved most, reversed when moved toward the minimum, a lever for a hold axis", () => {
    act(() => {
      useKeystrokesStore.getState().putLayer(flight);
    });
    render(<GamepadPreferences />);

    fireEvent.click(screen.getByRole("button", { name: "Assign Throttle, now not assigned" }));
    expect(mockAnnounce).toHaveBeenLastCalledWith(
      "Move the control for Throttle toward 100 per cent, or press Escape to cancel",
      "assertive",
      2000,
    );
    quadrant[2] = 1;
    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(usePreferences.getState().gamepads["Throttle quadrant"]).toEqual({ throttle: { index: 2, lever: true } });
    expect(mockAnnounce).toHaveBeenLastCalledWith("Throttle: axis 3, lever", "assertive", 2000);
    expect(screen.getByRole("button", { name: "Assign Throttle, now axis 3, lever" })).toBeTruthy();
  });

  it("cancels on Escape and gives up when nothing moves", () => {
    act(() => {
      useKeystrokesStore.getState().putLayer(flight);
    });
    render(<GamepadPreferences />);
    const button = screen.getByRole("button", { name: "Assign Throttle, now not assigned" });

    fireEvent.click(button);
    fireEvent.keyDown(button, { key: "Escape" });
    expect(mockAnnounce).toHaveBeenLastCalledWith("Assign cancelled", "assertive", 2000);

    fireEvent.click(screen.getByRole("button", { name: "Assign Throttle, now not assigned" }));
    act(() => {
      vi.advanceTimersByTime(11000);
    });
    expect(mockAnnounce).toHaveBeenLastCalledWith("No control moved. Assign cancelled", "assertive", 2000);
    expect(usePreferences.getState().gamepads).toEqual({});
  });

  it("puts a controller back on its default controls", () => {
    usePreferences.setState({ gamepads: { "Xbox pad": { pitch: { index: 3 } } } });
    act(() => {
      useKeystrokesStore.getState().putLayer(flight);
    });
    render(<GamepadPreferences />);

    fireEvent.click(screen.getAllByRole("button", { name: "Use the default controls for this controller" })[0]);
    expect(usePreferences.getState().gamepads).toEqual({});
  });
});
