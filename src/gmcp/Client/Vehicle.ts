import { levelOf } from "../../audio/mix";
import type { Cacophony } from "cacophony";
import type MudClient from "../../client";
import { inbound } from "../../protocol/messages";
import { gmcpJsonMessage } from "../messages";
import { GMCPPackage } from "../package";

/**
 * Client.Vehicle.Attitude: the attitude of the craft this player is flying, sent by
 * the server at each new flight segment while the player's attitude tone is "b".
 * pitch and bank are degrees (pitch up and bank right positive); on false stops the tone.
 */
export interface VehicleAttitudeData {
  on: boolean;
  pitch: number;
  bank: number;
}

const vehicleAttitude = gmcpJsonMessage<"Attitude", VehicleAttitudeData>("Attitude");

const GMCPClientVehicleBase = GMCPPackage.with({
  packageName: "Client.Vehicle",
  messages: [inbound(vehicleAttitude)] as const,
});

/** The part of Cacophony the tone uses: one oscillator, so master volume and mute apply. */
export type AttitudeToneMaker = Pick<Cacophony, "createOscillator">;

/** Level flight; the same pitch as the server's tone a. */
export const BASE_HZ = 247;
const VOLUME = 0.3;

/** One semitone a degree of pitch, at most 24 either way. */
export function frequencyFor(pitch: number): number {
  const semitones = Math.max(-24, Math.min(24, Number.isFinite(pitch) ? pitch : 0));
  return BASE_HZ * 2 ** (semitones / 12);
}

/** Full left or right at 45 degrees of bank. */
export function panFor(bank: number): number {
  return Math.max(-1, Math.min(1, (Number.isFinite(bank) ? bank : 0) / 45));
}

type Tone = ReturnType<AttitudeToneMaker["createOscillator"]>;

/** Keeps one sine tone sounding while the server says on, retuned and panned by each update. */
export class AttitudeTone {
  private tone: Tone | undefined;

  constructor(private readonly audio: AttitudeToneMaker) {}

  get playing(): boolean {
    return this.tone !== undefined;
  }

  set(data: VehicleAttitudeData): void {
    if (!data.on) {
      this.stop();
      return;
    }
    const frequency = frequencyFor(data.pitch);
    const pan = panFor(data.bank);
    if (!this.tone) {
      this.tone = this.audio.createOscillator({ type: "sine", frequency }, "stereo");
      this.tone.stereoPan = pan;
      this.tone.play({ volume: VOLUME * levelOf("effects") });
      return;
    }
    this.tone.frequency = frequency;
    this.tone.volume = VOLUME * levelOf("effects");
    this.tone.stereoPan = pan;
  }

  stop(): void {
    this.tone?.stop();
    this.tone = undefined;
  }
}

export class GMCPClientVehicle extends GMCPClientVehicleBase {
  private readonly attitude: AttitudeTone;

  constructor(client: MudClient, audio: AttitudeToneMaker = client.media.cacophony) {
    super(client);
    this.attitude = new AttitudeTone(audio);
    this.on("attitude", (data) => this.attitude.set(data));
  }

  get tonePlaying(): boolean {
    return this.attitude.playing;
  }

  shutdown(): void {
    this.attitude.stop();
  }

  /** A new connection starts silent: the server sends on again if the tone is still wanted. */
  reset(): void {
    this.attitude.stop();
  }
}
