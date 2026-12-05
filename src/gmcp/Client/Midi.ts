import type { MidiMessage, MidiNote } from "../../MidiService";
import { usePreferences } from "../../stores/preferencesStore";
import { duplex, inbound } from "../../protocol/messages";
import { decodeMidiRoute, type MidiRoute } from '../../audio/MidiAudioRoute';
import { SOUNDFONT_OUTPUT } from "../../midi/soundfonts";
import { gmcpJsonMessage } from "../messages";
import { GMCPMessage, GMCPPackage } from "../package";

export class GMCPMessageClientMidiNote extends GMCPMessage {
  public readonly note!: number;
  public readonly velocity!: number;
  public readonly on!: boolean;
  public readonly channel?: number;
  public readonly duration?: number;
}

export interface MidiSongNote {
  note: number;
  offset: number;
  duration: number;
  velocity?: number;
  channel?: number;
}

/**
 * A whole song in one message: each note starts `offset` ms after arrival.
 *
 * With `id` and `program` (or `percussion`) the client chooses the channel:
 * the first Song for an id it is not holding takes a free channel (percussion
 * takes 9) and sends `program` on it; later Songs with that id use the same
 * channel, which is freed when the id's last note ends. `stop` cancels the
 * id's queued notes, releases its sounding ones and frees its channel. Rows'
 * own `channel` is used only by Songs without a program.
 */
export class GMCPMessageClientMidiSong extends GMCPMessage {
  public readonly notes?: MidiSongNote[];
  public readonly id?: string;
  public readonly program?: number;
  public readonly percussion?: boolean;
  public readonly stop?: boolean;
}

/** Channels a Song with a program may take: 0–3 are used by fixed-channel Songs and 9 is percussion. */
export const SONG_CHANNELS = [4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15] as const;
const PERCUSSION_CHANNEL = 9;

interface OpenSong {
  channel: number;
  program?: number;
  /** Note-on timers not yet fired. */
  pending: Set<ReturnType<typeof setTimeout>>;
  /** Notes started and not yet past their duration. */
  sounding: Set<number>;
  /** When the last note ends, in Date.now() milliseconds. */
  endsAt: number;
  release?: ReturnType<typeof setTimeout>;
}

export class GMCPMessageClientMidiControlChange extends GMCPMessage {
  public readonly controller!: number;
  public readonly value!: number;
  public readonly channel!: number;
}

export class GMCPMessageClientMidiProgramChange extends GMCPMessage {
  public readonly program!: number;
  public readonly channel!: number;
}

export class GMCPMessageClientMidiSystemMessage extends GMCPMessage {
  public readonly type!: string;
  public readonly data!: number[];
}

export class GMCPMessageClientMidiRawMessage extends GMCPMessage {
  public readonly hex!: string;
  public readonly data!: number[];
  public readonly type!: string;
}

export class GMCPMessageClientMidiEnable extends GMCPMessage {
  public readonly enabled!: boolean;
}

type MidiService = typeof import("../../MidiService").midiService;

const midiNote = gmcpJsonMessage<"Note", GMCPMessageClientMidiNote>("Note");
const midiSong = gmcpJsonMessage<"Song", GMCPMessageClientMidiSong>("Song");
const midiControlChange = gmcpJsonMessage<
  "ControlChange",
  GMCPMessageClientMidiControlChange
>("ControlChange");
const midiProgramChange = gmcpJsonMessage<
  "ProgramChange",
  GMCPMessageClientMidiProgramChange
>("ProgramChange");
const midiSystemMessage = gmcpJsonMessage<
  "SystemMessage",
  GMCPMessageClientMidiSystemMessage
>("SystemMessage");
const midiRawMessage = gmcpJsonMessage<"RawMessage", GMCPMessageClientMidiRawMessage>("RawMessage");
const midiEnable = gmcpJsonMessage<"Enable", GMCPMessageClientMidiEnable>("Enable");
const midiRoute = gmcpJsonMessage<'Route', MidiRoute>('Route', { decode: decodeMidiRoute, encode: (payload) => payload });

const GMCPClientMidiBase = GMCPPackage.with({
  packageName: "Client.Midi",
  messages: [
    duplex(midiNote),
    inbound(midiSong),
    duplex(midiControlChange),
    duplex(midiProgramChange),
    duplex(midiSystemMessage),
    duplex(midiRawMessage),
    duplex(midiEnable),
    inbound(midiRoute),
  ] as const,
});

export class GMCPClientMidi extends GMCPClientMidiBase {
  public packageVersion?: number = 1;
  private activeNotes: Map<string, NodeJS.Timeout> = new Map();
  private songs: Map<string, OpenSong> = new Map();
  private isAdvertised: boolean = false;
  private debugCallback?: (hex: string, type: string, gmcpMessage: string) => void;
  private midiServicePromise: Promise<MidiService> | null = null;
  private outputConnecting: Promise<void> | null = null;
  private serviceInitialized = false;
  private hasInputDeviceConnected = false;
  private hasOutputDeviceConnected = false;

  get enabled(): boolean {
    return usePreferences.getState().midi.enabled;
  }

  constructor(client: ConstructorParameters<typeof GMCPClientMidiBase>[0]) {
    super(client);
    this.on("note", (data) => this.handleNote(data));
    this.on("song", (data) => this.handleSong(data));
    this.on("controlChange", (data) => this.handleControlChange(data));
    this.on("programChange", (data) => this.handleProgramChange(data));
    this.on("systemMessage", (data) => this.handleSystemMessage(data));
    this.on("rawMessage", (data) => this.handleRawMessage(data));
    this.on("enable", (data) => this.handleEnable(data));
    this.on('route', (data) => { if (this.enabled) this.client.media.setMidiRoute(data); });
  }

  private loadMidiService(): Promise<MidiService> {
    this.midiServicePromise ??= Promise.all([import("../../MidiService"), import("../../VirtualMidiService")])
      .then(async ([{ midiService }, { virtualMidiService }]) => {
        // Render the synth (and soundfonts, which use its output) into the
        // client's master gain before any output connects, so it shares the
        // client's clock, volume, mute, and autoplay unlock.
        virtualMidiService.setPlaybackSource(this.client.media);
        await virtualMidiService.setAudioOutput(this.client.media.getMidiAudioOutput());
        void virtualMidiService.initialize();
        return midiService;
      });
    return this.midiServicePromise;
  }

  /** On server reconnect. Before MIDI loads, the flags are already false. */
  resetIntentionalDisconnects(): void {
    void this.midiServicePromise?.then((midiService) => midiService.resetIntentionalDisconnectFlags());
  }

  /**
   * The service, with an output connected for a MOO message unless the user
   * disconnected it on purpose. Concurrent callers share one connect.
   */
  private async loadMidiOutput(): Promise<MidiService> {
    const midiService = await this.loadMidiService();
    if (!midiService.connectionStatus.outputConnected && !midiService.intentionalDisconnectStatus.output) {
      this.outputConnecting ??= this.connectAutomaticOutput(midiService)
        .finally(() => { this.outputConnecting = null; });
      await this.outputConnecting;
    }
    return midiService;
  }

  private async connectAutomaticOutput(midiService: MidiService): Promise<void> {
    const saved = usePreferences.getState().midi.lastOutputDeviceId;
    // The soundfont needs no Web MIDI, so only a saved hardware or virtual
    // output initializes JZZ (and its permission prompt).
    if (saved && saved !== SOUNDFONT_OUTPUT) {
      await this.ensureInitialized();
      if (midiService.connectionStatus.outputConnected) return;
    }
    const available = midiService.getOutputDevices().some((device) => device.id === saved);
    await midiService.connectOutputDevice(saved && available ? saved : SOUNDFONT_OUTPUT);
    this.syncConnectionState(midiService);
  }

  private syncConnectionState(midiService: MidiService): void {
    const status = midiService.connectionStatus;
    this.hasInputDeviceConnected = status.inputConnected;
    this.hasOutputDeviceConnected = status.outputConnected;
  }

  async ensureInitialized(): Promise<boolean> {
    if (!this.enabled) {
      return false;
    }

    if (this.serviceInitialized) {
      return true;
    }

    const midiService = await this.loadMidiService();
    if (!midiService.isSupported) {
      console.log("MIDI not supported in this browser");
      return false;
    }

    const success = await midiService.initialize();
    this.serviceInitialized = midiService.isInitialized;
    this.syncConnectionState(midiService);
    if (success) {
      console.log("MIDI service initialized");

      await midiService.attemptAutoReconnectInput((message) => {
        this.handleInputMessage(message);
      });
    }
    return success;
  }

  get isInitialized(): boolean {
    return this.serviceInitialized;
  }

  public async connectInputDevice(deviceId: string): Promise<boolean> {
    const initialized = await this.ensureInitialized();
    if (!initialized) return false;

    const midiService = await this.loadMidiService();
    const connected = await midiService.connectInputDevice(deviceId, (message: MidiMessage) => {
      this.handleInputMessage(message);
    });
    this.syncConnectionState(midiService);
    return connected;
  }

  public async connectOutputDevice(deviceId: string): Promise<boolean> {
    const initialized = await this.ensureInitialized();
    if (!initialized) return false;

    const midiService = await this.loadMidiService();
    const connected = await midiService.connectOutputDevice(deviceId);
    this.syncConnectionState(midiService);
    return connected;
  }

  private handleInputMessage(message: MidiMessage): void {
    let gmcpMessage = "";

    const hex = message.rawData.hex;
    const type = message.rawData.type;

    if (message.note) {
      const noteData = {
        note: message.note.note,
        velocity: message.note.velocity,
        on: message.note.on,
        channel: message.note.channel,
      };
      this.sendNote(noteData);
      gmcpMessage = `Client.Midi.Note ${JSON.stringify(noteData)}`;
    } else if (message.controlChange) {
      const ccData = {
        controller: message.controlChange.controller,
        value: message.controlChange.value,
        channel: message.controlChange.channel,
      };
      this.sendControlChange(ccData);
      gmcpMessage = `Client.Midi.ControlChange ${JSON.stringify(ccData)}`;
    } else if (message.programChange) {
      const pcData = {
        program: message.programChange.program,
        channel: message.programChange.channel,
      };
      this.sendProgramChange(pcData);
      gmcpMessage = `Client.Midi.ProgramChange ${JSON.stringify(pcData)}`;
    } else if (message.systemMessage) {
      const sysData = {
        type: message.systemMessage.type,
        data: message.systemMessage.data,
      };
      this.sendSystemMessage(sysData);
      gmcpMessage = `Client.Midi.SystemMessage ${JSON.stringify(sysData)}`;
    } else if (message.raw) {
      const rawData = {
        hex: message.raw.hex,
        data: Array.from(message.raw.data),
        type: message.raw.type,
      };
      this.sendRawMessage(rawData);
      gmcpMessage = `Client.Midi.RawMessage ${JSON.stringify(rawData)}`;
    }

    if (this.debugCallback && gmcpMessage) {
      this.debugCallback(hex, type, gmcpMessage);
    }
  }

  private sendNoteToServer(note: MidiNote, duration?: number): void {
    const noteData: GMCPMessageClientMidiNote = {
      note: note.note,
      velocity: note.velocity,
      on: note.on,
      channel: note.channel,
      ...(duration === undefined ? {} : { duration }),
    };

    this.sendNote(noteData);
  }

  handleNote(data: GMCPMessageClientMidiNote): void {
    if (!this.enabled) return;
    void this.handleNoteAsync(data);
  }

  handleSong(data: GMCPMessageClientMidiSong): void {
    if (!this.enabled) return;
    const notes = data.notes ?? [];
    if (data.id !== undefined && data.stop) this.stopSong(data.id);
    if (data.id === undefined || (data.program === undefined && !data.percussion)) {
      for (const row of notes) {
        const note: GMCPMessageClientMidiNote = {
          note: row.note, velocity: row.velocity ?? 64, on: true, channel: row.channel, duration: row.duration,
        };
        setTimeout(() => void this.handleNoteAsync(note), row.offset);
      }
      return;
    }
    if (!notes.length) return;
    const id = data.id;
    const song = this.openSong(id, data.program, !!data.percussion);
    const now = Date.now();
    for (const row of notes) {
      const note: GMCPMessageClientMidiNote = {
        note: row.note, velocity: row.velocity ?? 64, on: true, channel: song.channel, duration: row.duration,
      };
      const timer = setTimeout(() => {
        song.pending.delete(timer);
        song.sounding.add(row.note);
        const ended = setTimeout(() => { song.sounding.delete(row.note); song.pending.delete(ended); }, row.duration);
        song.pending.add(ended);
        void this.handleNoteAsync(note);
      }, row.offset);
      song.pending.add(timer);
      song.endsAt = Math.max(song.endsAt, now + row.offset + row.duration);
    }
    if (song.release) clearTimeout(song.release);
    song.release = setTimeout(() => {
      if (this.songs.get(id) === song) this.songs.delete(id);
    }, song.endsAt - now);
  }

  /** The id's open song, or a new one on a free channel with its program sent first. */
  private openSong(id: string, program: number | undefined, percussion: boolean): OpenSong {
    let song = this.songs.get(id);
    if (!song) {
      const taken = new Set([...this.songs.values()].map((open) => open.channel));
      let channel: number = percussion ? PERCUSSION_CHANNEL : SONG_CHANNELS.find((c) => !taken.has(c)) ?? -1;
      if (channel < 0) {
        // Every channel is held: take the one whose song ends soonest.
        const [oldestId, oldest] = [...this.songs.entries()]
          .filter(([, open]) => open.channel !== PERCUSSION_CHANNEL)
          .reduce((a, b) => (b[1].endsAt < a[1].endsAt ? b : a));
        this.stopSong(oldestId);
        channel = oldest.channel;
      }
      song = { channel, pending: new Set(), sounding: new Set(), endsAt: 0 };
      this.songs.set(id, song);
    }
    if (!percussion && program !== undefined && song.program !== program) {
      song.program = program;
      void this.sendRawToOutput([0xC0 | song.channel, program]);
    }
    return song;
  }

  /** Cancel the id's queued notes, release its sounding notes and free its channel. */
  private stopSong(id: string): void {
    const song = this.songs.get(id);
    if (!song) return;
    this.songs.delete(id);
    song.pending.forEach((timer) => clearTimeout(timer));
    if (song.release) clearTimeout(song.release);
    for (const note of song.sounding) {
      void this.handleNoteAsync({ note, velocity: 0, on: false, channel: song.channel });
    }
  }

  private async handleNoteAsync(data: GMCPMessageClientMidiNote): Promise<void> {
    const midiService = await this.loadMidiOutput();
    const note: MidiNote = {
      note: data.note,
      velocity: data.velocity,
      on: data.on,
      channel: data.channel,
    };

    const noteKey = `${data.note}_${data.channel || 0}`;
    const activeNoteTimeout = this.activeNotes.get(noteKey);
    if (activeNoteTimeout) {
      clearTimeout(activeNoteTimeout);
      this.activeNotes.delete(noteKey);
    }

    midiService.sendNote(note);

    if (data.on && data.duration) {
      // The virtual synth schedules the release on its audio clock; hardware
      // ports have no clock we can target, so they keep a timer.
      if (midiService.scheduleNoteOff(note, data.duration)) return;

      const timeout = setTimeout(() => {
        midiService.sendNote({
          ...note,
          on: false,
          velocity: 0,
        });
        this.activeNotes.delete(noteKey);
      }, data.duration);

      this.activeNotes.set(noteKey, timeout);
    }
  }

  handleControlChange(data: GMCPMessageClientMidiControlChange): void {
    if (!this.enabled) return;
    void this.sendRawToOutput([0xB0 | data.channel, data.controller, data.value]);
  }

  handleProgramChange(data: GMCPMessageClientMidiProgramChange): void {
    if (!this.enabled) return;
    void this.sendRawToOutput([0xC0 | data.channel, data.program]);
  }

  handleSystemMessage(data: GMCPMessageClientMidiSystemMessage): void {
    if (!this.enabled) return;
    void this.sendRawToOutput(data.data);
  }

  handleRawMessage(data: GMCPMessageClientMidiRawMessage): void {
    if (!this.enabled) return;
    void this.sendRawToOutput(data.data);
  }

  private async sendRawToOutput(data: number[]): Promise<void> {
    const midiService = await this.loadMidiOutput();
    this.syncConnectionState(midiService);
    if (midiService.hasOutputDevice) {
      midiService.sendRawMessage(data);
    }
  }

  handleEnable(data: GMCPMessageClientMidiEnable): void {
    console.log("Server MIDI enable status:", data.enabled);
  }

  advertiseMidiSupport(): void {
    if (!this.isAdvertised) {
      const coreSupports = this.client.gmcp.handlers["Core.Supports"];
      if (coreSupports) {
        coreSupports.sendAdd([`Client.Midi ${this.packageVersion || 1}`]);
        this.isAdvertised = true;
        console.log("Advertised MIDI support to server");
      }
    }
  }

  unadvertiseMidiSupport(): void {
    if (this.isAdvertised) {
      const coreSupports = this.client.gmcp.handlers["Core.Supports"];
      if (coreSupports) {
        coreSupports.sendRemove(["Client.Midi"]);
        this.isAdvertised = false;
        console.log("Removed MIDI support advertisement from server");
      }
    }
  }

  sendMidiCapability(): void {
    if (!this.enabled) {
      this.sendEnable({ enabled: false });
      return;
    }

    void this.loadMidiService().then((midiService) => {
      this.sendEnable({
        enabled: midiService.isSupported && midiService.isInitialized,
      });
    });
  }

  sendManualNote(note: number, velocity: number, on: boolean, channel?: number, duration?: number): void {
    const noteData = {
      note,
      velocity,
      on,
      channel: channel || 0,
    };

    this.sendNoteToServer(noteData, duration);
  }

  sendAllNotesOff(): void {
    // Nothing can be sounding before MIDI has loaded, so don't load it here.
    if (this.enabled) {
      void this.midiServicePromise?.then((midiService) => {
        midiService.sendAllNotesOff();
      });
    }

    this.activeNotes.forEach((timeout) => {
      clearTimeout(timeout);
    });
    this.activeNotes.clear();
    for (const song of this.songs.values()) {
      song.pending.forEach((timer) => clearTimeout(timer));
      if (song.release) clearTimeout(song.release);
    }
    this.songs.clear();
  }

  async getInputDevices() {
    const initialized = await this.ensureInitialized();
    if (!initialized) return [];

    const midiService = await this.loadMidiService();
    return midiService.getInputDevices();
  }

  async getOutputDevices() {
    const initialized = await this.ensureInitialized();
    if (!initialized) return [];

    const midiService = await this.loadMidiService();
    return midiService.getOutputDevices();
  }

  get hasInputDevice(): boolean {
    return this.hasInputDeviceConnected;
  }

  get hasOutputDevice(): boolean {
    return this.hasOutputDeviceConnected;
  }

  setDebugCallback(callback: (hex: string, type: string, gmcpMessage: string) => void): void {
    this.debugCallback = callback;
  }

  override reset(): void {
    this.sendAllNotesOff();
    this.isAdvertised = false;
  }

  shutdown(): void {
    this.reset();
    if (this.midiServicePromise) {
      void this.midiServicePromise.then((midiService) => {
        midiService.disconnect();
        this.syncConnectionState(midiService);
      });
    }
  }
}
