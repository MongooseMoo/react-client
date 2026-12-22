import type { Cacophony } from 'cacophony';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type SoundLevels, usePreferences } from '../stores/preferencesStore';
import { useReviewStore } from '../stores/reviewStore';
import type { AudioCategory } from './audioDiagnostics';
import { decodeMediaPlay } from './mediaPayloads';
import { MediaService } from './MediaService';
import { levelOf, REVIEW_LEVEL } from './mix';

vi.stubGlobal('MediaStream', vi.fn());

const before = usePreferences.getState().sound;
const set = (category: AudioCategory, level: Partial<SoundLevels[AudioCategory]>) => {
  const { sound, setSound } = usePreferences.getState();
  setSound({ ...sound, levels: { ...sound.levels, [category]: { ...sound.levels[category], ...level } } });
};

function setup() {
  const made: { volume: number; isPlaying: boolean }[] = [];
  const sound = (extra: object = {}) => {
    const it = {
      volume: 1, isPlaying: false, panType: 'stereo', playbacks: [],
      preplay: () => [{ play: () => { it.isPlaying = true; } }],
      play: () => { it.isPlaying = true; return []; },
      on: () => () => {}, loop: vi.fn(), routeTo: vi.fn(), removeSend: vi.fn(), cleanup: vi.fn(),
      ...extra,
    };
    made.push(it);
    return it;
  };
  const bus = { gain: 1, input: {}, connect: vi.fn(), disconnect: vi.fn(), destroy: vi.fn() };
  const cacophony = {
    context: { currentTime: 0, sampleRate: 48000 },
    createSound: vi.fn(async (url: string) => sound({ url })),
    createMediaStreamSound: vi.fn(() => sound()),
    createBus: () => bus, getBus: () => bus,
    resume: vi.fn(async () => {}), setGlobalVolume: vi.fn(), muted: false,
  };
  const media = new MediaService(cacophony as unknown as Cacophony, { manageFocus: false });
  return { media, made, bus };
}

const play = (media: MediaService, payload: object) => media.play(decodeMediaPlay(payload));

beforeEach(() => usePreferences.getState().setSound(before));
afterEach(() => { useReviewStore.getState().reset(); useReviewStore.setState({ searching: false }); });

describe('sound levels', () => {
  it('sets each kind on its own, for what is playing and for what starts later', async () => {
    const { media, made, bus } = setup();
    media.getMidiAudioOutput();
    await play(media, { name: 'tune.ogg', key: 'm', type: 'music', volume: 80 });
    await play(media, { name: 'rain.ogg', key: 'r', type: 'sound', category: 'ambience', volume: 50 });
    await play(media, { name: 'door.ogg', key: 'd', type: 'sound', volume: 50 });
    media.attachVoice({} as MediaStreamTrack, null, null, 'Ann');
    const volumes = () => made.map(({ volume }) => volume);
    expect(volumes()).toEqual([0.8, 0.5, 0.5, 1]);

    set('music', { volume: 0.5 });
    expect(volumes()).toEqual([0.4, 0.5, 0.5, 1]);
    expect(bus.gain).toBe(0.5);
    set('ambience', { muted: true });
    set('voice', { volume: 0 });
    expect(volumes()).toEqual([0.4, 0, 0.5, 0]);

    await play(media, { name: 'wind.ogg', key: 'w', category: 'ambience', volume: 50 });
    media.attachVoice({} as MediaStreamTrack, null);
    expect(volumes().slice(4)).toEqual([0, 0]);
    set('ambience', { muted: false });
    expect(volumes()[1]).toBe(0.5);
    media.shutdown();
  });

  it('keeps an unclassified or unknown sound under effects', async () => {
    const { media } = setup();
    await play(media, { name: 'ambience/rain-loop.ogg', key: 'a', loops: -1 });
    await play(media, { name: 'b.ogg', key: 'b', category: 'weather' });
    expect(media.playing().map(({ category }) => category)).toEqual(['effects', 'effects']);
    media.shutdown();
  });

  it('lowers only the chosen kinds during review, and keeps a change made meanwhile', () => {
    const { sound, setSound } = usePreferences.getState();
    setSound({ ...sound, lowerInReview: ['music'] });
    useReviewStore.setState({ paused: true });
    expect([levelOf('music'), levelOf('effects')]).toEqual([REVIEW_LEVEL, 1]);
    set('music', { volume: 0.6 });
    expect(usePreferences.getState().sound.levels.music.volume).toBe(0.6);
    useReviewStore.setState({ paused: false });
    expect(levelOf('music')).toBe(0.6);
    useReviewStore.setState({ searching: true });
    expect(levelOf('music')).toBeCloseTo(0.6 * REVIEW_LEVEL);
  });

  it('lists what plays, by who makes it, and drops it when it stops', async () => {
    const { media } = setup();
    await play(media, { name: 'bg/fan-loop-01.m4a', key: 'f', loops: -1, category: 'ambience', source: { ownerName: 'heat pump', throughDoor: 1 } });
    media.attachVoice({} as MediaStreamTrack, [1, 0, 2], null, 'Ann');
    expect(media.playing()).toMatchObject([
      { name: 'heat pump, fan loop 01', category: 'ambience', position: undefined, throughDoor: true, repeats: true },
      { name: 'Ann', category: 'voice', position: [1, 0, 2] },
    ]);
    media.stop({ key: 'f' });
    expect(media.playing().map(({ name }) => name)).toEqual(['Ann']);
    media.shutdown();
  });
});
