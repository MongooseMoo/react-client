import { announce } from "@react-aria/live-announcer";
import { create } from "zustand";
import type MudClient from "./client";
import type { LayoutVector } from "./gmcp/Room";
import { interactTargets, type Root, targetText } from "./interactTargets";
import { placeFrom, placeWords, soundAt, standing } from "./map/pointing";
import { useConnectionStore } from "./stores/connectionStore";
import { useRoomStore } from "./stores/roomStore";
import { useSpatialStore } from "./stores/spatialStore";

/** About how long a name takes to say, so the names keep up with the cues. */
const sayingTime = (text: string) => 300 + 50 * text.length;
const wait = (ms: number, signal: AbortSignal) => new Promise<void>((resolve) => {
  const timer = setTimeout(resolve, ms);
  signal.addEventListener("abort", () => { clearTimeout(timer); resolve(); }, { once: true });
});

/** What the last survey of this room played, in order, and what it left out for want of a cue. */
export interface Survey {
  room: number;
  heard: string[];
  silent: string[];
}

export const useSurveyStore = create<{ running: boolean; last?: Survey }>(() => ({ running: false }));

let current: AbortController | undefined;

/** The thing's own supplied place, or its place in the room's layout when its cue gives none. */
export function cuePlace({ earcon, outlines }: Root): LayoutVector | undefined {
  if (Array.isArray((earcon as { position?: unknown } | null)?.position)) return undefined;
  const from = standing();
  const place = from && placeFrom(from, outlines ?? []);
  return place && soundAt(from, place);
}

function words(root: Root): string {
  const from = standing();
  const place = from && placeFrom(from, root.outlines ?? []);
  return place ? `${targetText(root)}, ${placeWords(place)}` : targetText(root);
}

export function stopSurvey(): void {
  current?.abort();
}

/** Plays the cue of each thing, person and exit of the room in turn, naming each as it sounds. */
export async function surveyRoom(client: MudClient): Promise<void> {
  stopSurvey();
  const media = client.gmcp.handlers["Client.Media"];
  const room = useRoomStore.getState().roomInfo?.num;
  if (!media || room === undefined) return announce("The room is not known", "assertive", 2000);
  const you = useSpatialStore.getState().listenerEntityId;
  const roots = interactTargets().filter(({ group, id }) => group !== "Possessions" && (!id || id !== you));
  const cues = roots.filter(({ earcon }) => earcon !== undefined);
  const last = { room, heard: cues.map(words), silent: roots.filter((root) => !cues.includes(root)).map(targetText) };
  if (!cues.length) {
    useSurveyStore.setState({ last });
    return announce("Nothing in this room has a sound to play", "assertive", 2000);
  }

  const cancel = new AbortController();
  current = cancel;
  useSurveyStore.setState({ running: true, last });
  const stops = [
    useRoomStore.subscribe(({ roomInfo }) => { if (roomInfo?.num !== room) cancel.abort(); }),
    useConnectionStore.subscribe(({ connected }) => { if (!connected) cancel.abort(); }),
  ];
  try {
    for (const [index, cue] of cues.entries()) {
      announce(last.heard[index], "polite", 3000);
      await Promise.all([
        media.playEarconThrough(cue.earcon, cuePlace(cue), cancel.signal),
        wait(sayingTime(last.heard[index]), cancel.signal),
      ]);
      if (cancel.signal.aborted) return;
    }
    announce("End of the room", "polite", 2000);
  } finally {
    for (const stop of stops) stop();
    // A newer survey may already be running.
    if (current === cancel) {
      current = undefined;
      useSurveyStore.setState({ running: false });
    }
  }
}
