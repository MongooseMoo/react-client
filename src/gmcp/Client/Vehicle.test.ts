import { describe, expect, it, vi } from "vitest";

import type MudClient from "../../client";
import { AttitudeTone, BASE_HZ, GMCPClientVehicle, frequencyFor, panFor, type AttitudeToneMaker } from "./Vehicle";

interface FakeTone {
  type: OscillatorType | undefined;
  frequency: number;
  stereoPan: number;
  volume: number | undefined;
  stopped: boolean;
  play: (options: { volume: number }) => void;
  stop: () => void;
}

function fakeAudio() {
  const made: FakeTone[] = [];
  const audio = {
    createOscillator: vi.fn((options: OscillatorOptions) => {
      const tone: FakeTone = {
        type: options.type,
        frequency: options.frequency ?? 0,
        stereoPan: 0,
        volume: undefined,
        stopped: false,
        play(o) { tone.volume = o.volume; },
        stop() { tone.stopped = true; },
      };
      made.push(tone);
      return tone;
    }),
  } as unknown as AttitudeToneMaker;
  return { audio, made };
}

describe("frequencyFor and panFor", () => {
  it("level flight is the base pitch, a semitone a degree, at most two octaves", () => {
    expect(frequencyFor(0)).toBe(BASE_HZ);
    expect(frequencyFor(12)).toBeCloseTo(BASE_HZ * 2);
    expect(frequencyFor(-12)).toBeCloseTo(BASE_HZ / 2);
    expect(frequencyFor(90)).toBeCloseTo(BASE_HZ * 4);
    expect(frequencyFor(Number.NaN)).toBe(BASE_HZ);
  });

  it("bank pans, full at 45 degrees", () => {
    expect(panFor(0)).toBe(0);
    expect(panFor(22.5)).toBe(0.5);
    expect(panFor(-90)).toBe(-1);
  });
});

describe("AttitudeTone", () => {
  it("starts one sine on, retunes and pans it on each update, stops it on off", () => {
    const { audio, made } = fakeAudio();
    const tone = new AttitudeTone(audio);
    tone.set({ on: true, pitch: 0, bank: 0 });
    expect(made).toHaveLength(1);
    expect(made[0]).toMatchObject({ type: "sine", frequency: BASE_HZ, stereoPan: 0, volume: 0.3 });

    tone.set({ on: true, pitch: 12, bank: -45 });
    expect(made).toHaveLength(1);
    expect(made[0].frequency).toBeCloseTo(BASE_HZ * 2);
    expect(made[0].stereoPan).toBe(-1);

    tone.set({ on: false, pitch: 0, bank: 0 });
    expect(made[0].stopped).toBe(true);
    expect(tone.playing).toBe(false);
  });
});

describe("GMCPClientVehicle", () => {
  it("plays the tone from Client.Vehicle.Attitude and stops it on reset", () => {
    const { audio, made } = fakeAudio();
    const client = { gmcp: { send: vi.fn() } } as unknown as MudClient;
    const vehicle = new GMCPClientVehicle(client, audio);
    expect(vehicle.packageName).toBe("Client.Vehicle");
    vehicle.receiveRegisteredMessage("Attitude", { on: true, pitch: 5, bank: 10 });
    expect(vehicle.tonePlaying).toBe(true);
    expect(made[0].frequency).toBeCloseTo(frequencyFor(5));
    vehicle.reset();
    expect(made[0].stopped).toBe(true);
    expect(vehicle.tonePlaying).toBe(false);
  });
});
