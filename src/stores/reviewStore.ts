import { create } from "zustand";

/** The latest stretch of things that came and were not read: where it starts and how many came. */
export interface Missed {
  first: number;
  count: number;
  /** Something has been read normally since, so the next thing missed starts a new stretch. */
  over?: boolean;
}

/** What the player last had read to them on request. Messages can share an id with older saved ones, but not a time as well. */
export type Reviewed = { kind: "line"; id: number } | { kind: "message"; id: number; timestamp: number };

interface ReviewState {
  /** Routine automatic reading is paused. */
  paused: boolean;
  /** The history search is open. */
  searching: boolean;
  /** Game output lines, by line id. */
  lines?: Missed;
  /** Channel messages, by message id. */
  messages?: Missed;
  reviewed?: Reviewed;
  /** Counts something that came if it was not read: reading is paused, or the player is reviewing something earlier. */
  arrived: (kind: "lines" | "messages", id: number, reviewing?: boolean) => void;
  reset: () => void;
}

export const useReviewStore = create<ReviewState>((set, get) => ({
  paused: false,
  searching: false,
  arrived: (kind, id, reviewing = false) => {
    const now = get()[kind];
    if (reviewing || routineReadingPaused()) set({ [kind]: now && !now.over ? { ...now, count: now.count + 1 } : { first: id, count: 1 } });
    // The answer to a command, read during a pause, does not end what was missed.
    else if (now && !now.over && !get().paused) set({ [kind]: { ...now, over: true } });
  },
  reset: () => {
    lastCommandAt = Number.NEGATIVE_INFINITY;
    set({ paused: false, lines: undefined, messages: undefined, reviewed: undefined });
  },
}));

/** Lines that come this soon after the player's own command are read even while reading is paused. */
const REPLY_MS = 1500;
let lastCommandAt = Number.NEGATIVE_INFINITY;

export function noteCommand(): void {
  lastCommandAt = Date.now();
}

/** Whether game text and channel speech should stay unread now. */
export function routineReadingPaused(): boolean {
  return useReviewStore.getState().paused && Date.now() - lastCommandAt > REPLY_MS;
}

/** "12 new lines, 1 new channel message". */
export function missedWords(): string {
  const { lines, messages } = useReviewStore.getState();
  const part = (missed: Missed | undefined, thing: string) =>
    missed && !missed.over ? [`${missed.count} new ${thing}${missed.count === 1 ? "" : "s"}`] : [];
  return [...part(lines, "line"), ...part(messages, "channel message")].join(", ") || "Nothing new came";
}
