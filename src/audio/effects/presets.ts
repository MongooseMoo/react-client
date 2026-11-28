// Client-side preset tables for the MCMP effects extension.
//
// Two levels (design §4):
//   - PER-EFFECT presets: `effect.preset` fills that effect's intent params
//     (explicit `params` still override). Keyed by effect TYPE then preset name.
//   - CHAIN presets: `Chain.preset` expands to a whole ordered effect list
//     client-side (e.g. "telephone" = bandpass → distortion → compressor).
//
// Presets are plain data in engine-neutral wire vocabulary — the obvious place
// to grow the library without touching the protocol or the translator.
//
// Reverb `decayTimes` are T60s (s) at 125, 250, 500, 1k, 2k, 4k, 8k and 16k Hz.
// Each preset was defined as (decayTime, damping) for Cacophony <= 0.37's FDN;
// the values here are what that engine's loops gave, so every preset keeps its
// sound: per line i, a pass of m_i + kappa_i samples (delay line plus DFM delay,
// 48 kHz lengths) lost 60 m_i / (decayTime fs) dB plus the one-pole damping
// filter (1-d) / |1 - d e^{-jw}| at the band centre; T60 = 60 dB over the mean
// of the eight lines' per-sample loss rates (v0.35.0 fdn-reverb-core.ts lineGain
// and absorb), rounded to three significant figures.

import type { EffectParams, EffectSpec } from './types';

/** `PER_EFFECT_PRESETS[type][name]` → intent params merged under `effect.params`. */
export const PER_EFFECT_PRESETS: Readonly<
  Record<string, Record<string, EffectParams>>
> = {
  reverb: {
    room: { decayTimes: [0.823, 0.821, 0.817, 0.801, 0.743, 0.587, 0.363, 0.219], diffusion: 0.5, mix: 0.25 },
    hall: { decayTimes: [1.85, 1.85, 1.83, 1.77, 1.57, 1.11, 0.58, 0.306], diffusion: 0.6, mix: 0.35 },
    plate: { decayTimes: [1.23, 1.23, 1.23, 1.21, 1.14, 0.936, 0.593, 0.34], diffusion: 0.8, mix: 0.4 },
    cave: { decayTimes: [2.87, 2.85, 2.76, 2.45, 1.72, 0.843, 0.363, 0.197], diffusion: 0.7, mix: 0.45 },
    chamber: { decayTimes: [1.44, 1.43, 1.42, 1.35, 1.15, 0.747, 0.379, 0.212], diffusion: 0.65, mix: 0.3 },
    cathedral: { decayTimes: [5.13, 5.09, 4.93, 4.39, 3.07, 1.46, 0.578, 0.282], diffusion: 0.75, mix: 0.5 },
    arena: { decayTimes: [3.7, 3.69, 3.65, 3.48, 2.96, 1.89, 0.873, 0.417], diffusion: 0.7, mix: 0.45 },
    dream: { decayTimes: [8.11, 7.79, 6.71, 4.35, 1.88, 0.666, 0.273, 0.157], diffusion: 0.9, mix: 0.6 },
  },
  distortion: {
    warm: { drive: 2, curve: 'soft', mix: 0.4 },
    light: { drive: 4, curve: 'soft', mix: 0.5 },
    crunch: { drive: 9, curve: 'soft', mix: 0.7 },
    heavy: { drive: 16, curve: 'hard', mix: 0.9 },
    fuzz: { drive: 40, curve: 'hard', mix: 1, output: 0.6 },
  },
  delay: {
    slapback: { delayTime: 120, feedback: 0.15, mix: 0.4 },
    echo: { delayTime: 350, feedback: 0.45, mix: 0.5 },
    dub: { delayTime: 500, feedback: 0.6, mix: 0.55 },
    canyon: { delayTime: 750, feedback: 0.5, mix: 0.5 },
  },
  chorus: {
    subtle: { rate: 0.4, depth: 3, mix: 0.3 },
    lush: { rate: 0.8, depth: 6, mix: 0.5 },
  },
  flanger: {
    jet: { rate: 0.25, depth: 4, feedback: 0.7, mix: 0.5 },
    sweep: { rate: 0.5, depth: 6, feedback: 0.5, mix: 0.5 },
  },
  phaser: {
    slow: { frequency: 500, rate: 0.3, depth: 1.5, stages: 4, mix: 0.5 },
    swirl: { frequency: 800, rate: 1.2, depth: 2, stages: 6, feedback: 0.4, mix: 0.6 },
  },
  tremolo: {
    soft: { rate: 4, depth: 0.4, waveform: 'sine' },
    chop: { rate: 8, depth: 0.9, waveform: 'square' },
  },
  compressor: {
    glue: { threshold: -18, ratio: 3, knee: 6, attack: 0.01, release: 0.2 },
    squash: { threshold: -28, ratio: 8, knee: 3, attack: 0.003, release: 0.1, makeup: 6 },
  },
  gate: {
    tight: { threshold: -45, ratio: 0.05, attack: 0.001, release: 0.08 },
  },
};

/**
 * `CHAIN_PRESETS[name]` → an ordered effect list (engine-neutral wire specs).
 * Expanded by `handleChain` when a `Chain.preset` is sent instead of `effects`.
 */
export const CHAIN_PRESETS: Readonly<Record<string, EffectSpec[]>> = {
  // A narrow telephone band (~300–3400 Hz) plus light grit and leveling.
  telephone: [
    { type: 'bandpass', params: { frequency: 1010, Q: 0.4 } },
    { type: 'distortion', preset: 'light', params: { mix: 0.3 } },
    { type: 'compressor', params: { threshold: -28, ratio: 6 } },
  ],
  // Muffled highs + a long, dark reverb.
  underwater: [
    { type: 'lowpass', params: { frequency: 700, Q: 0.7 } },
    {
      type: 'reverb',
      algorithm: 'fdn',
      params: { decayTimes: [3.47, 3.14, 2.28, 1.14, 0.454, 0.204, 0.117, 0.084], diffusion: 0.8, mix: 0.5 },
    },
  ],
  // AM-radio band + saturation.
  radio: [
    { type: 'bandpass', params: { frequency: 1500, Q: 0.5 } },
    { type: 'distortion', params: { drive: 6, curve: 'soft', mix: 0.5 } },
  ],
  // Mid honk + hard saturation, band-limited.
  megaphone: [
    { type: 'peaking', params: { frequency: 1500, gain: 9, Q: 1 } },
    { type: 'distortion', params: { drive: 8, curve: 'hard', mix: 0.8 } },
    { type: 'bandpass', params: { frequency: 1500, Q: 0.7 } },
  ],
  // A big, dark, modulated space.
  cathedral: [
    {
      type: 'reverb',
      algorithm: 'fdn',
      params: { decayTimes: [6.14, 6.07, 5.77, 4.82, 2.95, 1.24, 0.475, 0.239], diffusion: 0.8, mix: 0.5 },
    },
  ],
  // Intimate small room.
  room: [
    {
      type: 'reverb',
      algorithm: 'fdn',
      params: { decayTimes: [0.72, 0.718, 0.712, 0.69, 0.616, 0.449, 0.264, 0.164], diffusion: 0.5, mix: 0.22 },
    },
  ],
  // Huge open arena with a slapback tail.
  stadium: [
    { type: 'delay', params: { delayTime: 180, feedback: 0.25, mix: 0.3 } },
    {
      type: 'reverb',
      algorithm: 'fdn',
      params: { decayTimes: [4.62, 4.6, 4.5, 4.16, 3.2, 1.73, 0.715, 0.34], diffusion: 0.75, mix: 0.5 },
    },
  ],
  // Lo-fi old recording: band-limited, gently distorted, wobbly.
  vinyl: [
    { type: 'highpass', params: { frequency: 120, Q: 0.7 } },
    { type: 'lowpass', params: { frequency: 6500, Q: 0.7 } },
    { type: 'distortion', params: { drive: 3, curve: 'soft', mix: 0.3 } },
    { type: 'tremolo', params: { rate: 0.7, depth: 0.15, waveform: 'sine' } },
  ],
  // Damaged transmission: harsh band + heavy clip + gating pump.
  brokenSpeaker: [
    { type: 'bandpass', params: { frequency: 1200, Q: 1.2 } },
    { type: 'distortion', params: { drive: 14, curve: 'hard', mix: 0.85 } },
  ],
  // Ethereal, detuned, far-away.
  ghost: [
    { type: 'chorus', params: { rate: 0.5, depth: 8, mix: 0.6 } },
    { type: 'highpass', params: { frequency: 400, Q: 0.7 } },
    {
      type: 'reverb',
      algorithm: 'fdn',
      params: { decayTimes: [5.1, 4.97, 4.51, 3.3, 1.65, 0.635, 0.268, 0.155], diffusion: 0.9, mix: 0.6 },
    },
  ],
  // Dizzy / intoxicated: slow pitch wobble + smear.
  drunk: [
    { type: 'vibrato', params: { rate: 1.2, depth: 6 } },
    {
      type: 'reverb',
      algorithm: 'fdn',
      params: { decayTimes: [2.04, 2, 1.86, 1.46, 0.821, 0.367, 0.182, 0.117], diffusion: 0.85, mix: 0.4 },
    },
  ],
};
