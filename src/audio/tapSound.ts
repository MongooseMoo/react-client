import type { Struck } from "../materials";

/** One ringing tone of a struck body: hertz, strength, and seconds to fall to a third. */
type Mode = [frequency: number, gain: number, decay: number];

interface Body {
  modes: Mode[];
  /** The knock itself: strength, seconds to fall to a third, and how much of the high end is left (0 to 1). */
  knock: [gain: number, decay: number, bright: number];
  /** How far the tones rise as they fade, as a share of their pitch. A drop does; a solid does not. */
  rise?: number;
}

const BODIES: Record<Struck, Body> = {
  metal: { modes: [[1050, 1, 0.3], [2480, 0.6, 0.22], [4130, 0.35, 0.14], [5900, 0.2, 0.08]], knock: [0.2, 0.003, 1] },
  glass: { modes: [[2100, 1, 0.1], [4700, 0.5, 0.05], [7300, 0.25, 0.03]], knock: [0.15, 0.002, 1] },
  stone: { modes: [[900, 0.5, 0.012], [2100, 0.5, 0.008]], knock: [0.9, 0.007, 0.8] },
  wood: { modes: [[320, 1, 0.045], [780, 0.6, 0.028], [1500, 0.3, 0.014]], knock: [0.4, 0.005, 0.5] },
  plastic: { modes: [[520, 1, 0.022], [1250, 0.5, 0.012]], knock: [0.4, 0.004, 0.6] },
  soft: { modes: [[110, 1, 0.03]], knock: [0.8, 0.018, 0.06] },
  liquid: { modes: [[480, 1, 0.06], [900, 0.3, 0.03]], knock: [0.15, 0.01, 0.3], rise: 0.9 },
  unknown: { modes: [[440, 1, 0.025]], knock: [0.3, 0.004, 0.4] },
};

/** A tap on a body of this kind, as samples from -0.8 to 0.8. */
export function tapSamples(struck: Struck, rate: number): Float32Array {
  const { modes, knock: [gain, decay, bright], rise = 0 } = BODIES[struck];
  const longest = Math.max(decay, ...modes.map(([, , seconds]) => seconds));
  const samples = new Float32Array(Math.ceil(rate * longest * 7));
  const phases = modes.map(() => 0);
  let knocked = 0;
  let peak = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate;
    knocked += bright * (Math.random() * 2 - 1 - knocked);
    // The knock's filter takes most of its strength with the high end.
    let value = (gain / Math.sqrt(bright)) * knocked * Math.exp(-t / decay);
    modes.forEach(([frequency, strength, seconds], m) => {
      value += strength * Math.sin(phases[m]) * Math.exp(-t / seconds);
      phases[m] += (2 * Math.PI * frequency * (1 + rise * Math.min(1, t / seconds / 2))) / rate;
    });
    samples[i] = value;
    peak = Math.max(peak, Math.abs(value));
  }
  return samples.map(value => (value / peak) * 0.8);
}
