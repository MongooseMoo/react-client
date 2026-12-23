import type { Position, Sound, Synth } from 'cacophony';
import { tapSamples } from '../../audio/tapSound';
import type { Struck } from '../../materials';

import type {
  ClientMediaAutomatePayload,
  ClientMediaChainPayload,
  ClientMediaChainStopPayload,
  ClientMediaListenerOrientationPayload,
  ClientMediaListenerPositionPayload,
  ClientMediaLoadPayload,
  ClientMediaPlayPayload,
  ClientMediaStopPayload,
  ClientMediaUpdatePayload,
  ExtendedSound,
  MediaType,
} from '../../audio/MediaService';
import { buildEffectsSupport } from '../../audio/effects/MediaEffects';
import {
  type ClientMediaDefaultPayload,
  decodeMediaAutomate,
  decodeMediaChain,
  decodeMediaChainStop,
  decodeMediaDefault,
  decodeMediaLoad,
  decodeMediaPlay,
  decodeMediaStop,
  decodeMediaUpdate,
  MediaPayloadError,
} from '../../audio/mediaPayloads';
import { errorMessage } from '../../audio/audioDiagnostics';
import { levelOf } from '../../audio/mix';
import {
  mongooseToWebAudioVector,
  mongooseToWebAudioOrientation,
} from '../../audio/mongooseCoordinates';
import type { EffectParams, EffectSpec } from '../../audio/effects/types';
import { inbound, outbound } from '../../protocol/messages';
import { useSpatialStore } from '../../stores/spatialStore';
import { gmcpJsonMessage } from '../messages';
import { GMCPMessage, GMCPPackage } from '../package';

export class GMCPMessageClientMediaLoad extends GMCPMessage implements ClientMediaLoadPayload {
  public readonly url?: string;
  public readonly name!: string;
  public readonly type?: MediaType = 'sound';
}

export type { ExtendedSound, MediaType };

export class GMCPMessageClientMediaPlay extends GMCPMessage implements ClientMediaPlayPayload {
  public readonly name!: string;
  public readonly url?: string;
  public readonly type?: MediaType = 'sound';
  public readonly tag?: string;
  public readonly volume: number = 50;
  public readonly fadein?: number = 0;
  public readonly fadeout?: number = 0;
  public readonly start: number = 0;
  public readonly loopStart?: number;
  public readonly finish?: number;
  public readonly loops?: number = 0;
  public readonly priority?: number = 0;
  public continue?: boolean = true;
  public key?: string;
  public readonly end?: number = 0;
  public is3d: boolean = false;
  public pan: number = 0;
  public position: number[] = [0, 0, 0];
  public readonly upmix?: string;
  public readonly channels?: number;
  public readonly chain?: string;
  public readonly send?: number;
  public readonly effects?: EffectSpec[];
  public readonly title?: string;
  public readonly artist?: string;
  public readonly album?: string;
  public readonly artwork?: MediaImage[];
}

export class GMCPMessageClientMediaStop extends GMCPMessage implements ClientMediaStopPayload {
  public readonly name?: string;
  public readonly type?: MediaType;
  public readonly tag?: string;
  public readonly priority?: number = 0;
  public readonly key?: string;
}

export class GMCPMessageClientMediaUpdate extends GMCPMessage implements ClientMediaUpdatePayload {
  public readonly name?: string;
  public readonly url?: string;
  public readonly type?: MediaType = 'sound';
  public readonly tag?: string;
  public readonly volume?: number;
  public readonly fadein?: number = 0;
  public readonly fadeout?: number = 0;
  public readonly start?: number = 0;
  public readonly loopStart?: number;
  public readonly finish?: number;
  public readonly loops?: number = 0;
  public readonly priority?: number = 0;
  public continue?: boolean = true;
  public key?: string;
  public readonly end?: number = 0;
  public is3d?: boolean = false;
  public pan?: number = 0;
  public position?: number[] = [0, 0, 0];
  public upmix?: string;
  public channels?: number;
  public readonly chain?: string;
  public readonly send?: number;
  public readonly effects?: EffectSpec[];
}

export class GMCPMessageClientMediaChain extends GMCPMessage implements ClientMediaChainPayload {
  public readonly id!: string;
  public readonly effects?: EffectSpec[];
  public readonly preset?: string;
  public readonly gain?: number;
  public readonly fadein?: number;
}

export class GMCPMessageClientMediaChainStop
  extends GMCPMessage
  implements ClientMediaChainStopPayload
{
  public readonly id!: string;
}

export class GMCPMessageClientMediaAutomate
  extends GMCPMessage
  implements ClientMediaAutomatePayload
{
  public readonly chain?: string;
  public readonly key?: string;
  public readonly target!: string | number;
  public readonly params?: EffectParams;
  public readonly ramp?: number;
  public readonly curve?: 'linear' | 'exponential';
  public readonly bypass?: boolean;
}

export class GMCPMessageClientMediaListenerOrientation
  extends GMCPMessage
  implements ClientMediaListenerOrientationPayload
{
  public readonly up?: Position;
  public readonly forward?: Position;
}

export class GMCPMessageClientMediaListenerPosition
  extends GMCPMessage
  implements ClientMediaListenerPositionPayload
{
  public readonly position?: Position;
}

/** An inbound-only codec whose decoder validates the wire payload. */
function inboundCodec<Payload>(decode: (raw: unknown) => Payload) {
  return {
    decode,
    encode(payload: Payload): unknown {
      return payload;
    },
  };
}

const mediaChain = gmcpJsonMessage<'Chain', ClientMediaChainPayload>(
  'Chain',
  inboundCodec(decodeMediaChain),
);
const mediaChainStop = gmcpJsonMessage<'ChainStop', ClientMediaChainStopPayload>(
  'ChainStop',
  inboundCodec(decodeMediaChainStop),
);
const mediaAutomate = gmcpJsonMessage<'Automate', ClientMediaAutomatePayload>(
  'Automate',
  inboundCodec(decodeMediaAutomate),
);
const mediaDefault = gmcpJsonMessage<'Default', ClientMediaDefaultPayload>(
  'Default',
  inboundCodec(decodeMediaDefault),
);
const mediaLoad = gmcpJsonMessage<'Load', ClientMediaLoadPayload>(
  'Load',
  inboundCodec(decodeMediaLoad),
);
const mediaPlay = gmcpJsonMessage<'Play', ClientMediaPlayPayload>(
  'Play',
  inboundCodec(decodeMediaPlay),
);
const mediaUpdate = gmcpJsonMessage<'Update', ClientMediaUpdatePayload>(
  'Update',
  inboundCodec(decodeMediaUpdate),
);
const mediaStop = gmcpJsonMessage<'Stop', ClientMediaStopPayload>(
  'Stop',
  inboundCodec(decodeMediaStop),
);

/** The one key every earcon plays under (see GMCPClientMedia.playEarcon). */
const EARCON_KEY = 'earcon';
/** The key of the exit that calls to a guided player, so it and the other earcons leave each other alone. */
const GUIDE_KEY = 'guide';

/** Log an async Client.Media failure as one bounded line (never an unhandled rejection). */
function logMediaFailure(
  message: string,
  data: { key?: string; name?: string },
  error: unknown,
): void {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(
    `Client.Media.${message} failed for '${data.key ?? data.name ?? '?'}': ${detail.slice(0, 200)}`,
  );
}
const mediaListenerPosition = gmcpJsonMessage<
  'ListenerPosition',
  GMCPMessageClientMediaListenerPosition
>('ListenerPosition');
const mediaListenerOrientation = gmcpJsonMessage<
  'ListenerOrientation',
  GMCPMessageClientMediaListenerOrientation
>('ListenerOrientation');
const mediaEffectsSupport = gmcpJsonMessage<
  'EffectsSupport',
  never,
  ReturnType<typeof buildEffectsSupport>
>('EffectsSupport');

const GMCPClientMediaBase = GMCPPackage.with({
  packageName: 'Client.Media',
  messages: [
    inbound(mediaChain),
    inbound(mediaChainStop),
    inbound(mediaAutomate),
    inbound(mediaDefault),
    inbound(mediaLoad),
    inbound(mediaPlay),
    inbound(mediaUpdate),
    inbound(mediaStop),
    inbound(mediaListenerPosition),
    inbound(mediaListenerOrientation),
    outbound(mediaEffectsSupport),
  ] as const,
});

export class GMCPClientMedia extends GMCPClientMediaBase {
  private unsubscribeSpatialStore: (() => void) | undefined;

  constructor(client: ConstructorParameters<typeof GMCPClientMediaBase>[0]) {
    super(client);
    this.on('chain', (data) => this.handleChain(data));
    this.on('chainStop', (data) => this.handleChainStop(data));
    this.on('automate', (data) => this.handleAutomate(data));
    this.on('default', (data) => this.handleDefault(data));
    this.on('load', (data) => {
      this.traceWire('validated', data);
      this.handleLoad(data).catch((error) => logMediaFailure('Load', data, error));
    });
    this.on('play', (data) => {
      this.traceWire('validated', data);
      this.handlePlay(data).catch((error) => logMediaFailure('Play', data, error));
    });
    this.on('update', (data) => this.handleUpdate(data));
    this.on('stop', (data) => this.handleStop(data));
    this.on('listenerPosition', (data) => this.handleListenerPosition(data));
    this.on('listenerOrientation', (data) => this.handleListenerOrientation(data));
    this.unsubscribeSpatialStore = useSpatialStore.subscribe(this.handleSpatialStoreChange);
  }

  get sounds(): Record<string, ExtendedSound> {
    return this.client.media.sounds;
  }

  /**
   * Trace Load and Play frames as received, and any frame the decoder rejects
   * as INVALID_PAYLOAD. The rejection still propagates to the GMCP session.
   */
  override receiveRegisteredMessage(wireName: string, payload: unknown): boolean {
    const traced = wireName === 'Play' || wireName === 'Load';
    if (traced) {
      this.traceWire('received', payload);
    }
    try {
      return super.receiveRegisteredMessage(wireName, payload);
    } catch (error) {
      if (error instanceof MediaPayloadError) {
        this.traceWire('received', payload, `Client.Media.${wireName}: ${errorMessage(error)}`);
      }
      throw error;
    }
  }

  private traceWire(stage: 'received' | 'validated', payload: unknown, invalid?: string): void {
    const fields =
      payload && typeof payload === 'object' ? (payload as Record<string, unknown>) : {};
    const text = (value: unknown) => (typeof value === 'string' ? value : undefined);
    this.client.media.diagnostics.record({
      stage,
      key: text(fields.key),
      name: text(fields.name),
      error: invalid === undefined ? undefined : { code: 'INVALID_PAYLOAD', message: invalid },
    });
  }

  publishEffectsSupport(): void {
    this.sendEffectsSupport(buildEffectsSupport());
  }

  handleChain(data: ClientMediaChainPayload): void {
    this.client.media
      .setChain(data)
      .catch((error) => logMediaFailure('Chain', { key: data.id }, error));
  }

  handleChainStop(data: ClientMediaChainStopPayload): void {
    if (data.id) {
      this.client.media.removeChain(data.id);
    }
  }

  handleAutomate(data: ClientMediaAutomatePayload): void {
    this.client.media.automate(data);
  }

  handleDefault(data: ClientMediaDefaultPayload): void {
    this.client.media.handleDefault(data.url);
  }

  async handleLoad(data: ClientMediaLoadPayload): Promise<void> {
    return this.client.media.load(data);
  }

  mediaUrl(data: ClientMediaPlayPayload): string {
    return this.client.media.mediaUrl(data);
  }

  async handlePlay(data: ClientMediaPlayPayload): Promise<void> {
    return this.client.media.play(this.transformSpatialPayload(data));
  }

  /**
   * Plays an earcon: a Client.Media.Play payload the server sent ahead of time with an item
   * (Char.Items) or an exit (Room.Info earcons), played when the player moves to that thing.
   * It is decoded and placed exactly as a Play. Every earcon shares one key and restarts, so
   * the next one replaces the last instead of piling up. `at`, in the server's axes, plays it
   * there instead of where the payload says.
   */
  playEarcon(raw: unknown, at?: Position, key = EARCON_KEY): Promise<void> {
    const placed = at && { position: at, is3d: true };
    const data = { ...decodeMediaPlay(raw), ...placed, key, continue: false };
    return this.handlePlay(data).catch((error) => logMediaFailure('Play', data, error));
  }

  /** Plays the earcon of the exit a guided player is to take (src/guideCall.ts). One that cannot be read is logged. */
  async playGuideCall(raw: unknown, at?: Position): Promise<void> {
    try {
      await this.playEarcon(raw, at, GUIDE_KEY);
    } catch (error) {
      logMediaFailure('Play', { key: GUIDE_KEY }, error);
    }
  }

  stopGuideCall(): void {
    this.client.media.stop({ key: GUIDE_KEY });
  }

  /** Plays an earcon until it ends, the signal stops it, or it has had `longest` milliseconds. */
  async playEarconThrough(raw: unknown, at: Position | undefined, signal: AbortSignal, longest = 2000): Promise<void> {
    await this.playEarcon(raw, at);
    const [sound] = this.soundsByKey(EARCON_KEY);
    const until = Date.now() + longest;
    while (sound?.isPlaying && !signal.aborted && Date.now() < until) {
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    // Another earcon may have taken the key meanwhile, and is not this one's to stop.
    if (sound && this.soundsByKey(EARCON_KEY)[0] === sound) this.client.media.stop({ key: EARCON_KEY });
  }

  /** A short tone at a point in the room, in the server's axes: for a wall, or a thing with no earcon. */
  playTone(frequency: number, at: Position): void {
    const tone = this.client.media.cacophony.createOscillator({ type: 'triangle', frequency }, 'HRTF');
    placeAt(tone, at);
    tone.play({ volume: 0.4 * levelOf('effects') });
    setTimeout(() => { tone.stop(); tone.cleanup(); }, 90);
  }

  /** A tap on something of this kind at a point in the room, in the server's axes. */
  playTap(struck: Struck, at: Position): void {
    const { cacophony } = this.client.media;
    const { sampleRate } = cacophony.context;
    const samples = tapSamples(struck, sampleRate);
    const buffer = new AudioBuffer({ length: samples.length, sampleRate });
    buffer.getChannelData(0).set(samples);
    cacophony.createSound(buffer, 'buffer', 'HRTF').then((sound) => {
      placeAt(sound, at);
      sound.play({ volume: 0.6 * levelOf('effects') });
      setTimeout(() => sound.cleanup(), buffer.duration * 1000 + 200);
    }).catch((error) => logMediaFailure('Play', { name: `${struck} tap` }, error));
  }

  handleUpdate(data: ClientMediaUpdatePayload): void {
    this.client.media.update(this.transformSpatialPayload(data));
  }

  handleStop(data: ClientMediaStopPayload): void {
    this.client.media.stop(data);
  }

  handleListenerPosition(data: GMCPMessageClientMediaListenerPosition): void {
    this.client.media.setListenerPosition(mongooseToWebAudioVector(data.position));
  }

  handleListenerOrientation(data: GMCPMessageClientMediaListenerOrientation): void {
    this.client.media.setListenerOrientation(mongooseToWebAudioOrientation(data));
  }

  soundsByName(name: string): ExtendedSound[] {
    return this.client.media.soundsByName(name);
  }

  soundsByKey(key: string): ExtendedSound[] {
    return this.client.media.soundsByKey(key);
  }

  soundsByTag(tag: string): ExtendedSound[] {
    return this.client.media.soundsByTag(tag);
  }

  soundsByType(type: MediaType): ExtendedSound[] {
    return this.client.media.soundsByType(type);
  }

  get allSounds(): ExtendedSound[] {
    return this.client.media.allSounds;
  }

  stopAllSounds(): void {
    this.client.media.stopAllSounds();
  }

  override reset(): void {
    this.client.media.reset();
  }

  override shutdown(): void {
    this.reset();
    this.unsubscribeSpatialStore?.();
  }

  private readonly handleSpatialStoreChange = (): void => {
    this.client.media.syncAmbisonicRendererYaw();
  };

  /** Convert MOO east/north/up vectors (position, cone orientation) to Web Audio axes, once. */
  private transformSpatialPayload<
    T extends { position?: number[] | Position; orientation?: number[] },
  >(data: T): T {
    const position = toWebAudio(data.position);
    const orientation = toWebAudio(data.orientation);
    if (!position && !orientation) {
      return data;
    }
    return {
      ...data,
      ...(position ? { position } : {}),
      ...(orientation ? { orientation } : {}),
    };
  }
}

/** Puts a sound the client makes at a point in the server's axes, quieter with distance. */
function placeAt(sound: Sound | Synth, at: Position): void {
  sound.threeDOptions = { distanceModel: 'inverse', refDistance: 2, rolloffFactor: 1 };
  sound.position = mongooseToWebAudioVector(at) ?? at;
}

function toWebAudio(vector: readonly number[] | undefined): Position | undefined {
  if (!vector || vector.length < 3) {
    return undefined;
  }
  return mongooseToWebAudioVector([vector[0], vector[1], vector[2]]) ?? undefined;
}
