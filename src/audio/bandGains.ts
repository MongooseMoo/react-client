// Per-voice band gains: eight linear amplitude gains at 125 Hz .. 16 kHz that
// the MOO computes for a sound's path (air absorption over the distance times
// door and wall transmission). Cacophony renders them in a stage of its own
// inside each Playback, ahead of the panner, so they are independent of
// volume, fades, distance gain, sends and effect routing.

import { OCTAVE_BAND_COUNT } from 'cacophony';

/** How long a live voice takes to reach new band gains (a door opening, a source moving away). */
export const BAND_GAIN_GLIDE_MS = 150;

/** All bands at unity: the gains of a voice whose Play carried none. */
export const UNITY_BAND_GAINS: readonly number[] = Object.freeze(Array<number>(OCTAVE_BAND_COUNT).fill(1));

/** A voice whose engine renders band gains (Cacophony >= 0.38 `Playback`). */
export interface BandGainVoice {
  setBandGains(gains: readonly number[], durationMs?: number): void;
}

/** Whether this voice (or a voice prototype) has the engine's band-gain stage. */
export function hasBandGains(voice: unknown): voice is BandGainVoice {
  return (
    typeof voice === 'object' &&
    voice !== null &&
    typeof (voice as Partial<BandGainVoice>).setBandGains === 'function'
  );
}

/** Whether two band-gain lists are the same gains. */
export function sameBandGains(a: readonly number[], b: readonly number[]): boolean {
  return a.length === b.length && a.every((gain, i) => gain === b[i]);
}
