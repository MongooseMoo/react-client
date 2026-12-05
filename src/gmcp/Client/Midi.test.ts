import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { midiService, output } = vi.hoisted(() => {
  const output = { connected: true, intentional: false, initialized: false };
  return {
    output,
    midiService: {
      get connectionStatus() { return { inputConnected: false, outputConnected: output.connected }; },
      get intentionalDisconnectStatus() { return { input: false, output: output.intentional }; },
      get hasOutputDevice() { return output.connected; },
      get isInitialized() { return output.initialized; },
      isSupported: true,
      initialize: vi.fn(async () => { output.initialized = true; return true; }),
      attemptAutoReconnectInput: vi.fn(async () => false),
      getOutputDevices: vi.fn(() => [{ id: 'soundfont-synth', name: 'Soundfont Synthesizer' }]),
      connectOutputDevice: vi.fn(async () => { await Promise.resolve(); output.connected = true; return true; }),
      sendNote: vi.fn(),
      scheduleNoteOff: vi.fn(() => true),
      sendRawMessage: vi.fn(),
      sendAllNotesOff: vi.fn(),
      resetIntentionalDisconnectFlags: vi.fn(),
    },
  };
});

const { virtualMidiService, audioOutput, media } = vi.hoisted(() => {
  const audioOutput = { context: {}, destination: {} };
  return {
    audioOutput,
    media: { getMidiAudioOutput: () => audioOutput },
    virtualMidiService: {
      setPlaybackSource: vi.fn(() => () => {}),
      setAudioOutput: vi.fn(async () => {}),
      initialize: vi.fn(async () => true),
    },
  };
});

vi.mock('../../MidiService', () => ({ midiService }));
vi.mock('../../VirtualMidiService', () => ({ virtualMidiService }));

const makeClient = () => ({ gmcp: { send: vi.fn() }, media }) as never;

import { usePreferences } from '../../stores/preferencesStore';
import { GMCPClientMidi } from './Midi';

describe('GMCPClientMidi ControlChange', () => {
  let midi: GMCPClientMidi;
  const previous = usePreferences.getState().midi;

  beforeEach(() => {
    vi.clearAllMocks();
    usePreferences.getState().setMidi({ ...previous, enabled: true });
    midi = new GMCPClientMidi(makeClient());
  });

  afterEach(() => {
    usePreferences.getState().setMidi(previous);
  });

  it('sends the MOO ControlChange frame as a MIDI CC message (contract case "midi")', async () => {
    midi.receiveRegisteredMessage('ControlChange', { channel: 0, controller: 10, value: 64 });
    await vi.waitFor(() => expect(midiService.sendRawMessage).toHaveBeenCalledWith([0xb0, 10, 64]));
  });

  it('puts the channel in the status byte', async () => {
    midi.receiveRegisteredMessage('ControlChange', { channel: 15, controller: 7, value: 127 });
    await vi.waitFor(() => expect(midiService.sendRawMessage).toHaveBeenCalledWith([0xbf, 7, 127]));
  });
});

describe('GMCPClientMidi Song', () => {
  const previous = usePreferences.getState().midi;

  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    usePreferences.getState().setMidi({ ...previous, enabled: true });
  });

  afterEach(() => {
    vi.useRealTimers();
    usePreferences.getState().setMidi(previous);
  });

  it('plays each note of one Song message at its offset', async () => {
    const midi = new GMCPClientMidi(makeClient());
    const played: number[] = [];
    vi.spyOn(midi as never, 'handleNoteAsync').mockImplementation(((note: { note: number }) => {
      played.push(note.note);
      return Promise.resolve();
    }) as never);
    midi.receiveRegisteredMessage('Song', { notes: [
      { note: 60, offset: 0, duration: 250 },
      { note: 64, offset: 500, duration: 250, velocity: 90, channel: 9 },
    ] });
    await vi.advanceTimersByTimeAsync(0);
    expect(played).toEqual([60]);
    await vi.advanceTimersByTimeAsync(499);
    expect(played).toEqual([60]);
    await vi.advanceTimersByTimeAsync(1);
    expect(played).toEqual([60, 64]);
    expect((midi as never as { handleNoteAsync: ReturnType<typeof vi.fn> }).handleNoteAsync).toHaveBeenLastCalledWith(
      { note: 64, velocity: 90, on: true, channel: 9, duration: 250 });
  });

  describe('with an id and a program', () => {
    let midi: GMCPClientMidi;
    let events: string[];
    const song = (data: object) => midi.receiveRegisteredMessage('Song', data as never);

    beforeEach(() => {
      midi = new GMCPClientMidi(makeClient());
      events = [];
      vi.spyOn(midi as never, 'handleNoteAsync').mockImplementation(((n: { note: number; on: boolean; channel: number }) => {
        events.push(`${n.on ? 'on' : 'off'} ${n.note} ch${n.channel}`);
        return Promise.resolve();
      }) as never);
      vi.spyOn(midi as never, 'sendRawToOutput').mockImplementation(((bytes: number[]) => {
        events.push(`program ${bytes[1]} ch${bytes[0] & 0x0f}`);
        return Promise.resolve();
      }) as never);
    });

    it('takes a free channel, sends the program on it first, and ignores row channels', async () => {
      song({ id: '#2254', program: 25, notes: [{ note: 64, offset: 0, duration: 400, channel: 0 }] });
      await vi.advanceTimersByTimeAsync(0);
      expect(events).toEqual(['program 25 ch4', 'on 64 ch4']);
    });

    it('keeps one channel per id and gives a second id its own', async () => {
      song({ id: '#1', program: 25, notes: [{ note: 60, offset: 0, duration: 1000 }] });
      song({ id: '#2', program: 73, notes: [{ note: 72, offset: 0, duration: 1000 }] });
      song({ id: '#1', program: 25, notes: [{ note: 62, offset: 0, duration: 1000 }] });
      await vi.advanceTimersByTimeAsync(0);
      expect(events).toEqual(['program 25 ch4', 'program 73 ch5', 'on 60 ch4', 'on 72 ch5', 'on 62 ch4']);
    });

    it('frees the channel when the last note ends', async () => {
      song({ id: '#1', program: 25, notes: [{ note: 60, offset: 0, duration: 300 }, { note: 62, offset: 200, duration: 300 }] });
      await vi.advanceTimersByTimeAsync(499);
      song({ id: '#2', program: 73, notes: [{ note: 72, offset: 0, duration: 100 }] });
      await vi.advanceTimersByTimeAsync(0);
      expect(events.at(-1)).toBe('on 72 ch5');
      await vi.advanceTimersByTimeAsync(101);
      song({ id: '#3', program: 0, notes: [{ note: 48, offset: 0, duration: 100 }] });
      await vi.advanceTimersByTimeAsync(0);
      expect(events.slice(-2)).toEqual(['program 0 ch4', 'on 48 ch4']);
    });

    it('stop cancels queued notes, releases sounding ones and frees the channel', async () => {
      song({ id: '#1', program: 25, notes: [
        { note: 60, offset: 0, duration: 2000 },
        { note: 64, offset: 500, duration: 2000 },
      ] });
      await vi.advanceTimersByTimeAsync(100);
      song({ id: '#1', stop: true });
      await vi.advanceTimersByTimeAsync(1000);
      expect(events).toEqual(['program 25 ch4', 'on 60 ch4', 'off 60 ch4']);
      song({ id: '#2', program: 73, notes: [{ note: 72, offset: 0, duration: 100 }] });
      await vi.advanceTimersByTimeAsync(0);
      expect(events.slice(-2)).toEqual(['program 73 ch4', 'on 72 ch4']);
    });

    it('stop with notes replaces what the id was playing', async () => {
      song({ id: '#1', program: 25, notes: [{ note: 60, offset: 0, duration: 2000 }, { note: 67, offset: 900, duration: 100 }] });
      await vi.advanceTimersByTimeAsync(100);
      song({ id: '#1', program: 25, stop: true, notes: [{ note: 62, offset: 0, duration: 100 }] });
      await vi.advanceTimersByTimeAsync(1000);
      expect(events).toEqual(['program 25 ch4', 'on 60 ch4', 'off 60 ch4', 'program 25 ch4', 'on 62 ch4']);
    });

    it('plays percussion on channel 9 with no program change', async () => {
      song({ id: '#drum', percussion: true, notes: [{ note: 36, offset: 0, duration: 100 }] });
      await vi.advanceTimersByTimeAsync(0);
      expect(events).toEqual(['on 36 ch9']);
    });

    it('takes the channel of the song ending soonest when all are held', async () => {
      for (let i = 0; i < 11; i++)
        song({ id: `#${i}`, program: i, notes: [{ note: 60 + i, offset: 0, duration: 5000 - i * 100 }] });
      await vi.advanceTimersByTimeAsync(0);
      events = [];
      song({ id: '#new', program: 99, notes: [{ note: 90, offset: 0, duration: 100 }] });
      await vi.advanceTimersByTimeAsync(0);
      // #10 (channel 15) ends soonest: its note is released and the channel reused.
      expect(events).toEqual(['off 70 ch15', 'program 99 ch15', 'on 90 ch15']);
    });
  });
});

describe('GMCPClientMidi automatic output', () => {
  const previous = usePreferences.getState().midi;
  let midi: GMCPClientMidi;

  beforeEach(() => {
    vi.clearAllMocks();
    Object.assign(output, { connected: false, intentional: false, initialized: false });
    usePreferences.getState().setMidi({ ...previous, enabled: true, lastOutputDeviceId: undefined });
    midi = new GMCPClientMidi(makeClient());
  });

  afterEach(() => {
    Object.assign(output, { connected: true, intentional: false, initialized: false });
    usePreferences.getState().setMidi(previous);
  });

  const note = (n: number) => midi.receiveRegisteredMessage('Note', { note: n, velocity: 90, on: true });

  it('connects the soundfont before the first MOO note, without initializing Web MIDI', async () => {
    note(60);
    await vi.waitFor(() => expect(midiService.sendNote).toHaveBeenCalledWith({ note: 60, velocity: 90, on: true, channel: undefined }));
    expect(midiService.connectOutputDevice).toHaveBeenCalledWith('soundfont-synth');
    expect(midiService.connectOutputDevice.mock.invocationCallOrder[0])
      .toBeLessThan(midiService.sendNote.mock.invocationCallOrder[0]);
    expect(midiService.initialize).not.toHaveBeenCalled();
  });

  it('connects once for notes that arrive while the output is connecting', async () => {
    note(60);
    note(64);
    note(67);
    await vi.waitFor(() => expect(midiService.sendNote).toHaveBeenCalledTimes(3));
    expect(midiService.connectOutputDevice).toHaveBeenCalledOnce();
  });

  it('does not connect after the user disconnected the output on purpose', async () => {
    output.intentional = true;
    note(60);
    await vi.waitFor(() => expect(midiService.sendNote).toHaveBeenCalled());
    expect(midiService.connectOutputDevice).not.toHaveBeenCalled();
  });

  it('initializes and connects the saved output when it is in the device list', async () => {
    usePreferences.getState().setMidi({ ...usePreferences.getState().midi, lastOutputDeviceId: 'hw-1' });
    midiService.getOutputDevices.mockReturnValue([
      { id: 'soundfont-synth', name: 'Soundfont Synthesizer' }, { id: 'hw-1', name: 'Port 1' },
    ]);
    note(60);
    await vi.waitFor(() => expect(midiService.sendNote).toHaveBeenCalled());
    expect(midiService.initialize).toHaveBeenCalledOnce();
    expect(midiService.connectOutputDevice).toHaveBeenCalledWith('hw-1');
  });

  it('falls back to the soundfont when the saved output is gone', async () => {
    usePreferences.getState().setMidi({ ...usePreferences.getState().midi, lastOutputDeviceId: 'hw-gone' });
    midiService.getOutputDevices.mockReturnValue([{ id: 'soundfont-synth', name: 'Soundfont Synthesizer' }]);
    note(60);
    await vi.waitFor(() => expect(midiService.sendNote).toHaveBeenCalled());
    expect(midiService.connectOutputDevice).toHaveBeenCalledWith('soundfont-synth');
  });

  it('renders the synth into the client audio graph before the first output connects', async () => {
    note(60);
    await vi.waitFor(() => expect(midiService.connectOutputDevice).toHaveBeenCalled());
    expect(virtualMidiService.setPlaybackSource).toHaveBeenCalledWith(media);
    expect(virtualMidiService.setAudioOutput).toHaveBeenCalledWith(audioOutput);
    expect(virtualMidiService.setAudioOutput.mock.invocationCallOrder[0])
      .toBeLessThan(midiService.connectOutputDevice.mock.invocationCallOrder[0]);
  });

  it('loads no MIDI code when reset or reconnected before any MIDI message', async () => {
    midi.reset();
    midi.resetIntentionalDisconnects();
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(virtualMidiService.setPlaybackSource).not.toHaveBeenCalled();
    expect(midiService.sendAllNotesOff).not.toHaveBeenCalled();
    expect(midiService.resetIntentionalDisconnectFlags).not.toHaveBeenCalled();
  });

  it('resets the intentional disconnect flags once MIDI is loaded', async () => {
    note(60);
    await vi.waitFor(() => expect(midiService.sendNote).toHaveBeenCalled());
    midi.resetIntentionalDisconnects();
    await vi.waitFor(() => expect(midiService.resetIntentionalDisconnectFlags).toHaveBeenCalledOnce());
  });

  it('connects an output for a MOO ProgramChange before sending it', async () => {
    midi.receiveRegisteredMessage('ProgramChange', { channel: 0, program: 5 });
    await vi.waitFor(() => expect(midiService.sendRawMessage).toHaveBeenCalledWith([0xc0, 5]));
    expect(midiService.connectOutputDevice).toHaveBeenCalledWith('soundfont-synth');
  });
});

describe('GMCPClientMidi effects route', () => {
  it('routes browser synths through the media chain system without loading a synth', () => {
    const previous = usePreferences.getState().midi;
    usePreferences.getState().setMidi({ ...previous, enabled: true });
    const setMidiRoute = vi.fn();
    const midi = new GMCPClientMidi({ media: { setMidiRoute } } as never);
    midi.receiveRegisteredMessage('Route', { chain: 'room', send: 0.4 });
    expect(setMidiRoute).toHaveBeenCalledWith({ chain: 'room', send: 0.4 });
    usePreferences.getState().setMidi({ ...previous, enabled: false });
    midi.receiveRegisteredMessage('Route', {});
    expect(setMidiRoute).toHaveBeenCalledOnce();
    usePreferences.getState().setMidi(previous);
  });
});
