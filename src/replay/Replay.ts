import { createClientCacophony, MediaService } from "../audio/MediaService";
import type MudClient from "../client";
import { GMCPClientMedia } from "../gmcp/Client/Media";
import { GMCPClientSpatial } from "../gmcp/Client/Spatial";
import { parseGmcpMessageAddress, parseGmcpPayload } from "../gmcp/codec";
import { createSpatialStore } from "../stores/spatialStore";
import { type Frame, type Recording, stateAfter } from "./Recording";

type Slice = ReturnType<Recording["last"]>;

/** The sound engine of a replay: its own, so the live one keeps its sounds, listener and room. */
function replayMedia(): MediaService {
  return new MediaService(createClientCacophony(), { mediaSession: false });
}

/**
 * Plays a stretch of the recording again in its own timing. The messages go through the same handlers as
 * live ones, but those handlers have a sound engine and a scene of their own and no connection, so nothing
 * they do can reach the server or what the live game shows.
 */
export class Replay {
  readonly length: number;
  /** Everyone's place in the replayed scene. */
  readonly scene = createSpatialStore();
  private readonly sounds: GMCPClientMedia;
  private readonly movement: GMCPClientSpatial;
  private next = 0;
  /** Where the replay was, in milliseconds from its start, when it last started or paused. */
  private reached = 0;
  private startedAt: number | undefined;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private stopped = false;

  constructor(
    private readonly slice: Slice,
    /** Called with each line of text as its time comes. */
    private readonly onLine: (line: string) => void,
    /** Called when it starts, pauses, skips or ends. */
    private readonly onChange: () => void,
    private readonly media: MediaService = replayMedia(),
  ) {
    this.length = slice.to - slice.from;
    const alone = { media } as MudClient;
    this.sounds = new GMCPClientMedia(alone);
    this.movement = new GMCPClientSpatial(alone, undefined, this.scene);
    this.setUp();
  }

  get playing(): boolean {
    return this.startedAt !== undefined;
  }

  get ended(): boolean {
    return this.position >= this.length;
  }

  /** Milliseconds from the start of the replay. */
  get position(): number {
    const gone = this.startedAt === undefined ? 0 : performance.now() - this.startedAt;
    return Math.min(this.length, this.reached + gone);
  }

  /** Every line up to now. */
  get lines(): string[] {
    return this.slice.frames.slice(0, this.next).filter(({ name }) => !name).map(({ data }) => data);
  }

  play(): void {
    if (this.stopped || this.playing || this.ended) return;
    this.startedAt = performance.now();
    void this.media.resumeAllSounds();
    this.step();
    this.onChange();
  }

  pause(): void {
    if (!this.playing) return;
    this.halt();
    void this.media.pauseAllSounds();
    this.onChange();
  }

  /** Goes forward or, with a negative number, back. */
  skip(ms: number): void {
    if (this.stopped) return;
    const playing = this.playing;
    const to = Math.max(0, Math.min(this.length, this.position + ms));
    this.halt();
    this.reached = to;
    this.setUp();
    if (playing && !this.ended) this.play();
    else {
      if (!playing) void this.media.pauseAllSounds();
      this.onChange();
    }
  }

  /** Ends the replay and lets its sound engine go. */
  stop(): void {
    if (this.stopped) return;
    this.halt();
    this.stopped = true;
    this.movement.shutdown();
    this.sounds.shutdown();
    this.media.shutdown();
    this.media.cacophony.dispose();
    void this.media.cacophony.context.close?.();
  }

  private halt(): void {
    clearTimeout(this.timer);
    this.reached = this.position;
    this.startedAt = undefined;
  }

  /** Puts the scene and the looping sounds as they were at the point reached. */
  private setUp(): void {
    this.media.stopAllSounds();
    this.movement.reset();
    const at = this.slice.from + this.reached;
    const next = this.slice.frames.findIndex(frame => frame.at >= at);
    this.next = next < 0 || this.ended ? this.slice.frames.length : next;
    if (this.ended) return;
    for (const frame of stateAfter([...this.slice.before, ...this.slice.frames.slice(0, this.next)])) this.deliver(frame);
  }

  private step = (): void => {
    const { frames, from } = this.slice;
    while (this.next < frames.length && frames[this.next].at - from <= this.position) {
      const frame = frames[this.next++];
      if (frame.name) this.deliver(frame);
      else this.onLine(frame.data);
    }
    if (this.ended) {
      this.halt();
      this.media.stopAllSounds();
      this.onChange();
      return;
    }
    const until = this.next < frames.length ? frames[this.next].at - from : this.length;
    this.timer = setTimeout(this.step, Math.max(0, until - this.position));
  };

  private deliver({ name, data }: Frame): void {
    const address = parseGmcpMessageAddress(name);
    if (!address) return;
    const handler = [this.sounds, this.movement].find(({ packageName }) => packageName === address.packageName);
    try {
      handler?.receiveRegisteredMessage(address.messageType, parseGmcpPayload(data));
    } catch {
      // The live game refused this message too, and said so then.
    }
  }
}
