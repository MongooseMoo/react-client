import type { Cacophony } from 'cacophony';
import { describe, expect, it, vi } from 'vitest';

const engine = vi.hoisted(() => ({ constructed: [] as unknown[][] }));

vi.mock('cacophony', async (importOriginal) => {
  const actual = await importOriginal<typeof import('cacophony')>();
  class RecordingCacophony {
    constructor(...args: unknown[]) {
      engine.constructed.push(args);
    }
  }
  return { ...actual, Cacophony: RecordingCacophony };
});

import { AUDIO_IDLE_SUSPEND_MS, createClientCacophony, MediaService } from './MediaService';

describe('AudioContext idle suspend (issue #99)', () => {
  it('builds the shared engine with a five-minute idle suspend', () => {
    createClientCacophony();
    expect(AUDIO_IDLE_SUSPEND_MS).toBe(5 * 60 * 1000);
    expect(engine.constructed.at(-1)).toEqual([undefined, undefined, { idleSuspendMs: AUDIO_IDLE_SUSPEND_MS }]);
  });

  it('passes wake holds through to the engine', () => {
    const release = vi.fn();
    const cacophony = {
      context: { currentTime: 0, sampleRate: 48000 },
      createBus: vi.fn(),
      getBus: vi.fn(),
      setGlobalVolume: vi.fn(),
      holdAwake: vi.fn(() => release),
      muted: false,
    };
    const media = new MediaService(cacophony as unknown as Cacophony, { manageFocus: false });
    expect(media.holdAwake('voice chat')).toBe(release);
    expect(cacophony.holdAwake).toHaveBeenCalledWith('voice chat');
    media.shutdown?.();
  });
});
