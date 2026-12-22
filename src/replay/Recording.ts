/** One thing the server sent: a line of text, or a Client.Media or Client.Spatial message as it came. */
export interface Frame {
  /** Milliseconds on the recorder's clock. */
  at: number;
  /** Empty for text, else the GMCP message name. */
  name: string;
  /** The line, or the message's JSON. */
  data: string;
}

export const KEPT_MS = 10 * 60 * 1000;
/** Characters of text and JSON kept. A string takes at most two bytes a character. */
export const KEPT_CHARACTERS = 8_000_000;

const RECORDED = /^client\.(media|spatial)\./i;

type Payload = Record<string, unknown>;

function payloadOf(frame: Frame): Payload {
  try {
    const payload: unknown = JSON.parse(frame.data);
    return payload && typeof payload === "object" ? (payload as Payload) : {};
  } catch {
    return {};
  }
}

/** Whether a Client.Media.Stop ends what this Play started. Any one field that matches is enough, and none at all means everything. */
function stops(stop: Payload, play: Payload): boolean {
  const fields = ["name", "type", "tag", "key"].filter(field => stop[field]);
  return !fields.length || fields.some(field => stop[field] === (field === "type" ? play.type ?? "sound" : play[field]));
}

/**
 * The fewest frames that lead to where these ones do: the scene with everyone in it as they last stood, and the
 * looping sounds nobody has stopped. Text and sounds that play once are over.
 */
export function stateAfter(frames: readonly Frame[]): Frame[] {
  let scene: Frame | undefined;
  const settings = new Map<string, Frame>();
  const plays = new Map<string, Frame[]>();
  const poses = new Map<string, Frame>();
  for (const frame of frames) {
    const name = frame.name.toLowerCase();
    if (!name) continue;
    const payload = payloadOf(frame);
    const id = String(payload.entityId ?? (payload.entity as Payload | undefined)?.id ?? "");
    switch (name) {
      case "client.spatial.scene":
        scene = frame;
        poses.clear();
        break;
      case "client.spatial.entityenter":
        poses.delete(`move ${id}`);
        poses.delete(`leave ${id}`);
        poses.set(`enter ${id}`, frame);
        break;
      case "client.spatial.entityleave":
        poses.delete(`move ${id}`);
        poses.delete(`enter ${id}`);
        poses.set(`leave ${id}`, frame);
        break;
      case "client.spatial.entitymove":
        poses.delete(`move ${id}`);
        poses.set(`move ${id}`, frame);
        break;
      case "client.spatial.listenerposition":
      case "client.spatial.listenerorientation":
        poses.delete(name);
        poses.set(name, frame);
        break;
      case "client.media.default":
      case "client.media.chain":
        settings.set(`${name} ${payload.id ?? ""}`, frame);
        break;
      case "client.media.chainstop":
        settings.delete(`client.media.chain ${payload.id ?? ""}`);
        break;
      case "client.media.play": {
        const key = String(payload.key ?? payload.name);
        if (payload.loops === -1) plays.set(key, [frame]);
        else plays.delete(key);
        break;
      }
      case "client.media.update": {
        const key = String(payload.key ?? payload.name);
        plays.get(key)?.push(frame);
        break;
      }
      case "client.media.stop":
        for (const [key, [play]] of plays) if (stops(payload, payloadOf(play))) plays.delete(key);
        break;
    }
  }
  return [...settings.values(), ...(scene ? [scene] : []), ...poses.values(),
    ...[...plays.values()].flatMap(([play, ...updates]) => [play, ...lastOfEachShape(updates)])];
}

/** Of a sound's updates, the last of each set of fields: a position every step would otherwise pile up for as long as it loops. */
function lastOfEachShape(updates: Frame[]): Frame[] {
  const last = new Map<string, Frame>();
  for (const update of updates) {
    const shape = Object.keys(payloadOf(update)).sort().join();
    last.delete(shape);
    last.set(shape, update);
  }
  return [...last.values()];
}

/** The last minutes of play, in memory only. */
export class Recording {
  private before: Frame[] = [];
  private frames: Frame[] = [];
  private characters = 0;
  /** Called when it is thrown away. */
  onClear?: () => void;

  constructor(private readonly now: () => number = () => performance.now()) {}

  text(line: string): void {
    this.add("", line);
  }

  message(name: string, data: string | undefined): void {
    if (RECORDED.test(name)) this.add(name, data ?? "{}");
  }

  private add(name: string, data: string): void {
    this.frames.push({ at: this.now(), name, data });
    this.characters += name.length + data.length;
    const oldest = this.now() - KEPT_MS;
    // A twentieth more than the limit goes at once, so that not every new frame folds the start again.
    if (this.characters > KEPT_CHARACTERS || this.frames[0].at < oldest - KEPT_MS / 20) this.trim(oldest);
  }

  private trim(oldest: number): void {
    let count = 0;
    let characters = this.characters;
    const most = this.characters > KEPT_CHARACTERS ? KEPT_CHARACTERS * 0.95 : KEPT_CHARACTERS;
    while (count < this.frames.length && (characters > most || this.frames[count].at < oldest)) {
      characters -= this.frames[count].name.length + this.frames[count].data.length;
      count++;
    }
    this.before = stateAfter([...this.before, ...this.frames.slice(0, count)]);
    this.frames = this.frames.slice(count);
    this.characters = characters;
  }

  /** What was sent in the last `ms`, and the frames that set up the moment it starts at. */
  last(ms: number): { from: number; to: number; before: Frame[]; frames: Frame[] } {
    const to = this.now();
    const from = Math.max(to - ms, this.frames[0]?.at ?? to);
    const first = this.frames.findIndex(({ at }) => at >= from);
    const split = first < 0 ? this.frames.length : first;
    return { from, to, before: stateAfter([...this.before, ...this.frames.slice(0, split)]), frames: this.frames.slice(split) };
  }

  /** How much there is to go back over, in milliseconds. */
  get length(): number {
    return this.frames.length ? Math.min(this.now() - this.frames[0].at, KEPT_MS) : 0;
  }

  clear(): void {
    this.before = [];
    this.frames = [];
    this.characters = 0;
    this.onClear?.();
  }
}
