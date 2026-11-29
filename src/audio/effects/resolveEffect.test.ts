import { describe, expect, it } from 'vitest';

import { resolveEffect, reverbTimeAt1k } from './resolveEffect';
import type { ResolvedEffect } from './types';

/** Narrow a result to a worklet plan (throws in-test if it isn't). */
function worklet(r: ResolvedEffect | null): Extract<ResolvedEffect, { kind: 'worklet' }> {
  expect(r).not.toBeNull();
  expect(r?.kind).toBe('worklet');
  return r as Extract<ResolvedEffect, { kind: 'worklet' }>;
}

function biquad(r: ResolvedEffect | null): Extract<ResolvedEffect, { kind: 'biquad' }> {
  expect(r).not.toBeNull();
  expect(r?.kind).toBe('biquad');
  return r as Extract<ResolvedEffect, { kind: 'biquad' }>;
}

describe('resolveEffect — type → factory mapping', () => {
  it.each([
    ['delay', 'createDelay'],
    ['echo', 'createDelay'], // echo is an alias of delay
    ['chorus', 'createChorus'],
    ['flanger', 'createFlanger'],
    ['vibrato', 'createVibrato'],
    ['doubling', 'createDoubling'],
    ['phaser', 'createPhaser'],
    ['tremolo', 'createTremolo'],
    ['autopan', 'createAutoPan'],
    ['distortion', 'createDistortion'],
    ['compressor', 'createCompressor'],
    ['limiter', 'createLimiter'],
    ['gate', 'createGate'],
  ])('maps %s → %s', (type, factory) => {
    expect(worklet(resolveEffect({ type })).factory).toBe(factory);
  });

  it('maps reverb to FDN by default and Dattorro for algorithm:plate', () => {
    expect(worklet(resolveEffect({ type: 'reverb' })).factory).toBe('createFdnReverb');
    expect(worklet(resolveEffect({ type: 'reverb', algorithm: 'plate' })).factory).toBe(
      'createReverb',
    );
    // unknown algorithm falls back to fdn
    expect(worklet(resolveEffect({ type: 'reverb', algorithm: 'bogus' })).factory).toBe(
      'createFdnReverb',
    );
  });

  it.each([
    'lowpass',
    'highpass',
    'bandpass',
    'lowshelf',
    'highshelf',
    'peaking',
    'notch',
    'allpass',
  ])('maps biquad type %s', (type) => {
    const r = biquad(resolveEffect({ type, params: { frequency: 1000 } }));
    expect(r.options.type).toBe(type);
    expect(r.options.frequency).toBe(1000);
  });

  it('returns null for an unknown type (caller skips, sound plays dry)', () => {
    expect(resolveEffect({ type: 'warp-drive' })).toBeNull();
    expect(resolveEffect({ type: '' })).toBeNull();
  });
});

describe('resolveEffect — diffuse reverb', () => {
  it('maps the room vocabulary to createDiffuseReverb, without diffusion', () => {
    const r = worklet(
      resolveEffect({
        type: 'reverb',
        algorithm: 'diffuse',
        params: {
          decayTimes: [0.7, 0.83, 0.85, 0.95, 0.91, 0.7, 0.48, 0.34],
          preDelay: 0,
          minDelay: 0.0102,
          diffusion: 0.5,
          mix: 1,
        },
      }),
    );
    expect(r.factory).toBe('createDiffuseReverb');
    expect(r.options).toEqual({
      decayTimes: [0.7, 0.83, 0.85, 0.95, 0.91, 0.7, 0.48, 0.34],
      preDelay: 0,
      minDelay: 0.0102,
      mix: 1,
    });
  });
});

describe('resolveEffect — FDN reverb', () => {
  it('passes the neutral vocabulary through 1:1, with one T60 per octave band', () => {
    const r = worklet(
      resolveEffect({
        type: 'reverb',
        algorithm: 'fdn',
        params: {
          decayTimes: [2, 1.9, 1.7, 1.5, 1.2, 0.9, 0.5, 0.2],
          preDelay: 0.05,
          minDelay: 0.0068,
          diffusion: 0.7,
          mix: 0.45,
        },
      }),
    );
    expect(r.factory).toBe('createFdnReverb');
    expect(r.options).toEqual({
      decayTimes: [2, 1.9, 1.7, 1.5, 1.2, 0.9, 0.5, 0.2],
      preDelay: 0.05,
      minDelay: 0.0068,
      diffusion: 0.7,
      mix: 0.45,
    });
  });

  it('clamps out-of-range values, each band to 0.001..20 s', () => {
    const r = worklet(
      resolveEffect({
        type: 'reverb',
        params: { decayTimes: [999, 0, 1, 1, 1, 1, 1, -3], minDelay: 5, mix: -1 },
      }),
    );
    expect(r.options.decayTimes).toEqual([20, 0.001, 1, 1, 1, 1, 1, 0.001]);
    expect(r.options.mix).toBe(0);
    expect(r.options.minDelay).toBe(0.1);
  });

  it.each([
    ['seven bands', [1, 1, 1, 1, 1, 1, 1]],
    ['a scalar', 2],
    ['a string band', [1, 1, 1, 1, 1, 1, 1, 'x']],
  ])('ignores decayTimes given as %s, like any bad param', (_what, decayTimes) => {
    const r = worklet(
      resolveEffect({ type: 'reverb', params: { decayTimes, mix: 0.3 } as never }),
    );
    expect(r.options).toEqual({ mix: 0.3 });
  });

  it('no longer reads the old scalar decayTime or damping', () => {
    const r = worklet(resolveEffect({ type: 'reverb', params: { decayTime: 2, damping: 0.5 } }));
    expect(r.options).toEqual({});
  });
});

describe('resolveEffect — plate (Dattorro) reverb translation', () => {
  it('converts preDelay seconds → samples using the sample rate', () => {
    const r = worklet(
      resolveEffect({ type: 'reverb', algorithm: 'plate', params: { preDelay: 0.01 } }, 48000),
    );
    expect(r.options.preDelay).toBe(480); // 0.01s * 48000
  });

  it('splits mix into wet and dry = 1 − mix', () => {
    const r = worklet(resolveEffect({ type: 'reverb', algorithm: 'plate', params: { mix: 0.3 } }));
    expect(r.options.wet).toBeCloseTo(0.3);
    expect(r.options.dry).toBeCloseTo(0.7);
    expect(r.options.mix).toBeUndefined(); // never leaks the FDN name onto the plate
  });

  it('maps decayTime → a monotonic normalized decay in (0, 0.95]', () => {
    const short = worklet(
      resolveEffect({ type: 'reverb', algorithm: 'plate', params: { decayTime: 1 } }),
    );
    const long = worklet(
      resolveEffect({ type: 'reverb', algorithm: 'plate', params: { decayTime: 10 } }),
    );
    expect(short.options.decay).toBeGreaterThan(0);
    expect(long.options.decay).toBeGreaterThan(short.options.decay as number);
    expect(long.options.decay).toBeLessThanOrEqual(0.95);
  });

  it('maps diffusion → both input-diffusion stages', () => {
    const r = worklet(
      resolveEffect({ type: 'reverb', algorithm: 'plate', params: { diffusion: 0.6 } }),
    );
    expect(r.options.inputDiffusion1).toBe(0.6);
    expect(r.options.inputDiffusion2).toBe(0.6);
  });
});

describe('resolveEffect — string mode params (engine-neutral)', () => {
  it('maps distortion curve hard→hardclip, soft→tanh', () => {
    expect(
      worklet(resolveEffect({ type: 'distortion', params: { curve: 'hard' } })).options.shape,
    ).toBe('hardclip');
    expect(
      worklet(resolveEffect({ type: 'distortion', params: { curve: 'soft' } })).options.shape,
    ).toBe('tanh');
  });

  it('ignores an invalid curve (degradation — cacophony default stands)', () => {
    expect(
      worklet(resolveEffect({ type: 'distortion', params: { curve: 'spicy' } })).options.shape,
    ).toBeUndefined();
  });

  it('passes a valid tremolo waveform through as the cacophony shape alias', () => {
    expect(
      worklet(resolveEffect({ type: 'tremolo', params: { waveform: 'triangle' } })).options.shape,
    ).toBe('triangle');
  });

  it('ignores an invalid tremolo waveform', () => {
    expect(
      worklet(resolveEffect({ type: 'tremolo', params: { waveform: 'sawtooth' } })).options.shape,
    ).toBeUndefined();
  });
});

describe('resolveEffect — delay family', () => {
  it('maps delayTime/feedback directly and mix → feedforward (wet tap)', () => {
    const r = worklet(
      resolveEffect({ type: 'delay', params: { delayTime: 300, feedback: 0.4, mix: 0.5 } }),
    );
    expect(r.options.delayTime).toBe(300);
    expect(r.options.feedback).toBe(0.4);
    expect(r.options.feedforward).toBe(0.5);
  });

  it('clamps feedback below 1 to stay stable', () => {
    const r = worklet(resolveEffect({ type: 'delay', params: { feedback: 5 } }));
    expect(r.options.feedback as number).toBeLessThan(1);
  });
});

describe('resolveEffect — dynamics', () => {
  it('limiter ignores ratio but keeps threshold/attack/release', () => {
    const r = worklet(
      resolveEffect({ type: 'limiter', params: { threshold: -6, ratio: 8, attack: 0.01 } }),
    );
    expect(r.options.threshold).toBe(-6);
    expect(r.options.attack).toBe(0.01);
    expect(r.options.ratio).toBeUndefined();
  });

  it('compressor keeps ratio and makeup; gate keeps ratio but drops makeup', () => {
    const comp = worklet(resolveEffect({ type: 'compressor', params: { ratio: 4, makeup: 6 } }));
    expect(comp.options.ratio).toBe(4);
    expect(comp.options.makeup).toBe(6);
    const gate = worklet(resolveEffect({ type: 'gate', params: { ratio: 0.1, makeup: 6 } }));
    expect(gate.options.ratio).toBe(0.1);
    expect(gate.options.makeup).toBeUndefined();
  });
});

describe('resolveEffect — biquad', () => {
  it('clamps frequency/Q/gain and only writes provided params', () => {
    const r = biquad(
      resolveEffect({ type: 'peaking', params: { frequency: 99999, Q: 2, gain: 100 } }),
    );
    expect(r.options.frequency).toBe(24000);
    expect(r.options.Q).toBe(2);
    expect(r.options.gain).toBe(40);
  });

  it('omits absent params', () => {
    const r = biquad(resolveEffect({ type: 'lowpass', params: { frequency: 800 } }));
    expect(r.options).toEqual({ type: 'lowpass', frequency: 800 });
  });
});

describe('resolveEffect — unknown params are ignored', () => {
  it('drops params with no wire meaning for the type', () => {
    const r = worklet(
      resolveEffect({ type: 'tremolo', params: { rate: 5, nonsense: 42, frequency: 1000 } }),
    );
    expect(r.options).toEqual({ rate: 5 }); // nonsense + frequency (not a tremolo param) dropped
  });
});

describe('resolveEffect — presets', () => {
  it('gives a plate reverb naming a preset the preset 1 kHz decay time, and its own damping default', () => {
    const r = worklet(resolveEffect({ type: 'reverb', algorithm: 'plate', preset: 'cave' }));
    expect(r.factory).toBe('createReverb');
    // cave decayTimes[3] (1 kHz) is 2.45 s.
    expect(r.options.decay).toBeCloseTo(1 - Math.exp(-2.45 / 3), 12);
    expect(r.options.damping).toBeUndefined();
    expect(r.options.decayTimes).toBeUndefined();
  });

  it("lets a plate reverb's own decayTime win over a preset's decayTimes", () => {
    const r = worklet(
      resolveEffect({ type: 'reverb', algorithm: 'plate', preset: 'cave', params: { decayTime: 1 } }),
    );
    expect(r.options.decay).toBeCloseTo(1 - Math.exp(-1 / 3), 12);
  });

  it('fills params from a per-effect preset', () => {
    const r = worklet(resolveEffect({ type: 'reverb', preset: 'cave' }));
    expect(r.options.decayTimes).toEqual([2.87, 2.85, 2.76, 2.45, 1.72, 0.843, 0.363, 0.197]);
    expect(r.options.mix).toBe(0.45);
  });

  it('lets explicit params override the preset', () => {
    const r = worklet(resolveEffect({ type: 'reverb', preset: 'cave', params: { mix: 0.1 } }));
    expect(r.options.decayTimes).toHaveLength(8); // from preset
    expect(r.options.mix).toBe(0.1); // overridden
  });

  it('ignores an unknown preset name (degradation)', () => {
    const r = worklet(
      resolveEffect({ type: 'reverb', preset: 'no-such-preset', params: { mix: 0.2 } }),
    );
    expect(r.options).toEqual({ mix: 0.2 });
  });

  it('applies a string-mode preset value (distortion light → soft/tanh)', () => {
    const r = worklet(resolveEffect({ type: 'distortion', preset: 'light' }));
    expect(r.options.shape).toBe('tanh');
    expect(r.options.drive).toBe(4);
  });
});

describe('reverbTimeAt1k', () => {
  const living = [0.155, 0.268, 0.318, 0.345, 0.306, 0.261, 0.223, 0.189];

  it('takes the 1 kHz band of decayTimes, else decayTime', () => {
    expect(reverbTimeAt1k({ type: 'reverb', algorithm: 'diffuse', params: { decayTimes: living } })).toBe(0.345);
    expect(reverbTimeAt1k({ type: 'reverb', algorithm: 'plate', params: { decayTime: 1.2 } })).toBe(1.2);
    expect(reverbTimeAt1k({ type: 'reverb', params: { decayTimes: living, decayTime: 2 } })).toBe(0.345);
  });

  it('reads a preset and clamps like the FDN bands', () => {
    expect(reverbTimeAt1k({ type: 'reverb', preset: 'hall' })).toBe(1.77);
    expect(reverbTimeAt1k({ type: 'reverb', params: { decayTime: 60 } })).toBe(20);
  });

  it('has none for other effects or a reverb without a decay time', () => {
    expect(reverbTimeAt1k({ type: 'lowpass', params: { frequency: 400 } })).toBeUndefined();
    expect(reverbTimeAt1k({ type: 'reverb', params: { mix: 0.3 } })).toBeUndefined();
    expect(reverbTimeAt1k({ type: 'reverb', params: { decayTimes: [1, 2] } })).toBeUndefined();
  });
});
