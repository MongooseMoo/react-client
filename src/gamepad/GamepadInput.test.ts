import { beforeEach, describe, expect, it, vi } from "vitest";
import type { KeystrokeLayer, PadBinding } from "../stores/keystrokesStore";
import type { GamepadAssignments } from "./axes";
import { GamepadInput } from "./GamepadInput";

function pad(axes: number[] = [0, 0, 0, 0], pressed: number[] = [], extra: Partial<Gamepad> = {}): Gamepad {
  const buttons = Array.from({ length: 17 }, (_, index) => ({
    pressed: pressed.includes(index),
    touched: pressed.includes(index),
    value: pressed.includes(index) ? 1 : 0,
  }));
  return { id: "Xbox pad", index: 0, connected: true, mapping: "standard", axes, buttons, timestamp: 0, ...extra } as unknown as Gamepad;
}

const cockpit: KeystrokeLayer = {
  id: "#64763",
  label: "Flight controls",
  modal: true,
  bindings: [],
  pads: [{ pad: "a", command: "takeoff", label: "Take off", autosend: true }],
  axes: [
    { name: "pitch", label: "Pitch", min: -20, max: 20, step: 1, centre: "zero", command: "stick {pitch} {bank}" },
    { name: "bank", label: "Bank", min: -45, max: 45, step: 5, centre: "zero", command: "stick {pitch} {bank}" },
    { name: "throttle", label: "Throttle", min: 0, max: 100, step: 10, centre: "hold", command: "throttle {throttle}", value: 70 },
  ],
};

describe("GamepadInput", () => {
  let gamepads: (Gamepad | null)[];
  let layers: KeystrokeLayer[];
  let saved: GamepadAssignments;
  let active: boolean;
  let send: ReturnType<typeof vi.fn<(command: string) => void>>;
  let fired: PadBinding[];
  let input: GamepadInput;

  beforeEach(() => {
    gamepads = [pad()];
    layers = [cockpit];
    saved = {};
    active = true;
    send = vi.fn<(command: string) => void>();
    fired = [];
    input = new GamepadInput({
      getGamepads: () => gamepads,
      layers: () => layers,
      assignments: () => saved,
      active: () => active,
      send,
      pad: (binding) => fired.push(binding),
    });
  });

  it("sends nothing for where the controls stand when the axes arrive", () => {
    input.poll(0);
    input.poll(50);
    expect(send).not.toHaveBeenCalled();
  });

  it("sends the stick as one command, at most every 250 ms, and the settled value once", () => {
    input.poll(0);
    gamepads = [pad([0.5, 0.3, 0, 0])];
    input.poll(50);
    expect(send).toHaveBeenLastCalledWith("stick 4 20");
    gamepads = [pad([1, 1, 0, 0])];
    input.poll(100);
    input.poll(200);
    expect(send).toHaveBeenCalledTimes(1);
    input.poll(300);
    expect(send).toHaveBeenLastCalledWith("stick 20 45");
    gamepads = [pad([0, 0, 0, 0])];
    input.poll(350);
    input.poll(550);
    expect(send).toHaveBeenCalledTimes(3);
    expect(send).toHaveBeenLastCalledWith("stick 0 0");
    input.poll(900);
    expect(send).toHaveBeenCalledTimes(3);
  });

  it("moves a hold axis from the server's value at half its range a second, and keeps it when let go", () => {
    input.poll(0);
    // Right stick pushed fully forward (negative) opens the throttle.
    gamepads = [pad([0, 0, 0, -1])];
    input.poll(100);
    input.poll(200);
    input.poll(300);
    expect(send).toHaveBeenLastCalledWith("throttle 80");
    gamepads = [pad()];
    input.poll(400);
    input.poll(800);
    expect(send).toHaveBeenLastCalledWith("throttle 90");
    input.poll(1200);
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("carries on from a typed axis command", () => {
    input.poll(0);
    input.noteCommand("throttle 30");
    gamepads = [pad([0, 0, 0, -1])];
    input.poll(100);
    input.poll(300);
    expect(send).toHaveBeenLastCalledWith("throttle 40");
  });

  it("takes a lever's position as a hold axis's value on a saved assignment", () => {
    saved = { "Throttle quadrant": { throttle: { index: 2, lever: true } } };
    gamepads = [pad([0, 0, -1, 0], [], { id: "Throttle quadrant", mapping: "" })];
    input.poll(0);
    gamepads = [pad([0, 0, 0.6, 0], [], { id: "Throttle quadrant", mapping: "" })];
    input.poll(300);
    expect(send).toHaveBeenLastCalledWith("throttle 80");
  });

  it("fires a pad button once per press, not for a button held when first seen or while the page is away", () => {
    gamepads = [pad([0, 0, 0, 0], [0])];
    input.poll(0);
    expect(fired).toEqual([]);
    gamepads = [pad()];
    input.poll(50);
    gamepads = [pad([0, 0, 0, 0], [0])];
    input.poll(100);
    input.poll(150);
    expect(fired.map((binding) => binding.command)).toEqual(["takeoff"]);
    active = false;
    gamepads = [pad()];
    input.poll(200);
    gamepads = [pad([0, 0, 0, 0], [0])];
    input.poll(250);
    active = true;
    input.poll(300);
    expect(fired).toHaveLength(1);
  });

  it("drives a car on a standard pad with nothing assigned: left stick steers, right stick sets the speed", () => {
    // The car layer #64761 sends at the wheel: steer sprung -1..1, speed held -5..30 with no value yet.
    layers = [
      {
        id: "#64763",
        label: "Driving controls",
        modal: true,
        bindings: [],
        pads: [],
        axes: [
          { name: "steer", label: "Steering", min: -1, max: 1, step: 0.05, centre: "zero", command: "steer {steer}" },
          { name: "speed", label: "Speed", min: -5, max: 30, step: 0.5, centre: "hold", command: "speed {speed}" },
        ],
      },
    ];
    input.poll(0);
    gamepads = [pad([0.55, 0, 0, 0])];
    input.poll(50);
    expect(send).toHaveBeenLastCalledWith("steer 0.5");
    // Right stick pushed fully forward: 17.5 m/s a second from a standstill (0.875 + 3 x 1.75 = 6.125 by 400 ms).
    gamepads = [pad([0.55, 0, 0, -1])];
    for (const at of [100, 200, 300, 400]) input.poll(at);
    expect(send).toHaveBeenLastCalledWith("speed 6");
    // Pulled back, it slows through zero into reverse and stops at the 5 m/s reverse limit.
    gamepads = [pad([0.55, 0, 0, 1])];
    for (let at = 500; at <= 1400; at += 100) input.poll(at);
    expect(send).toHaveBeenLastCalledWith("speed -5");
  });

  it("lays the standard controls under a standard pad's saved assignment", () => {
    saved = { "Xbox pad": { throttle: { index: 2 } } };
    layers = [
      {
        id: "#12459",
        label: "Gunner's controls",
        modal: true,
        bindings: [],
        pads: [],
        axes: [
          { name: "traverse", label: "Gun bearing", min: 0, max: 359, step: 1, centre: "hold", command: "train {traverse}", value: 100 },
        ],
      },
    ];
    input.poll(0);
    gamepads = [pad([1, 0, 0, 0])];
    input.poll(200);
    expect(send).toHaveBeenLastCalledWith("train 136");
  });

  it("does nothing while the page is away, and forgets a layer's axes when it goes", () => {
    input.poll(0);
    active = false;
    gamepads = [pad([1, 0, 0, 0])];
    input.poll(300);
    expect(send).not.toHaveBeenCalled();
    layers = [];
    active = true;
    input.poll(600);
    expect(send).not.toHaveBeenCalled();
  });
});
