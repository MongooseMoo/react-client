import { announce } from "@react-aria/live-announcer";
import stripAnsi from "strip-ansi";
import { useEffect, useLayoutEffect, useReducer, useRef, useState } from "react";
import type MudClient from "../client";
import { placeFrom, placeWords, standing } from "../map/pointing";
import { webAudioToMongooseVector } from "../audio/mongooseCoordinates";
import { Replay } from "../replay/Replay";
import { useOutputStore } from "../stores/outputStore";

const SKIP_MS = 10_000;
const CHOICES = [30, 60, 120, 300, 600].map(seconds => seconds * 1000);

const clock = (ms: number) => `${Math.floor(ms / 60_000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}`;

function lengthWords(ms: number): string {
  const seconds = Math.round(ms / 1000);
  const count = (n: number, unit: string) => (n ? [`${n} ${unit}${n === 1 ? "" : "s"}`] : []);
  return [...count(Math.floor(seconds / 60), "minute"), ...count(seconds % 60, "second")].join(" ") || "0 seconds";
}

const newestLine = () => useOutputStore.getState().entries.at(-1)?.id ?? 0;

/** Everyone else in the replayed scene and which way they were, nearest first. The scene places things as well. */
function whoIsWhere(replay: Replay): string {
  const scene = replay.scene.getState();
  const from = standing(scene);
  if (!from) return "The recording does not say where you were.";
  const others = Object.values(scene.spatialEntities)
    .filter(({ id, name, kind }) => id !== scene.listenerEntityId && kind === "player" && name)
    .map(({ name, position }) => {
      const [x, y] = webAudioToMongooseVector(position);
      return { name, place: placeFrom(from, [[[x, y]]])! };
    })
    .sort((a, b) => a.place.distance - b.place.distance);
  return others.length ? others.map(({ name, place }) => `${name}, ${placeWords(place)}`).join(". ") : "Nobody else is placed here.";
}

/** Goes back over the last minutes of play. The live game goes on behind it, silent until this closes. */
export default function ReplayDialog({ client, close }: { client: MudClient; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLButtonElement>(null);
  const [, refresh] = useReducer((count: number) => count + 1, 0);
  const [replay, setReplay] = useState<Replay>();
  const [newLines, setNewLines] = useState(0);
  const [places, setPlaces] = useState("");
  const [startLine] = useState(newestLine);
  const [kept] = useState(() => client.recording.length);
  // The longest choice is everything there is, unless there is more than it.
  const choices = [...CHOICES.filter(ms => ms < kept), Math.min(kept, CHOICES.at(-1)!)];
  const [back, setBack] = useState(() => choices.find(ms => ms >= 60_000) ?? choices.at(-1)!);
  const spoken = client.willSpeakIncomingMessages();

  useLayoutEffect(() => {
    const modal = dialog.current!;
    const previous = document.activeElement;
    modal.showModal();
    modal.querySelector<HTMLElement>("select, button")?.focus();
    return () => {
      modal.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, []);

  useEffect(() => useOutputStore.subscribe(() => setNewLines(Math.max(0, newestLine() - startLine))), [startLine]);

  // Signing out, or someone else signing in, takes the recording away, and what is playing from it.
  useEffect(() => {
    client.recording.onClear = close;
    return () => { client.recording.onClear = undefined; };
  }, [client, close]);

  useEffect(() => {
    if (!replay) return;
    client.setReplaying(true);
    replay.play();
    main.current?.focus();
    const ticking = setInterval(refresh, 1000);
    return () => {
      clearInterval(ticking);
      replay.stop();
      client.setReplaying(false);
    };
  }, [client, replay]);

  const start = () => {
    setPlaces("");
    setReplay(new Replay(client.recording.last(back), line => {
      if (client.willSpeakIncomingMessages()) client.speak(line, "", true);
      refresh();
    }, refresh));
  };
  const act = (action: () => void) => () => {
    client.cancelSpeech();
    setPlaces("");
    action();
  };
  const finish = () => {
    client.cancelSpeech();
    close();
    const lines = Math.max(0, newestLine() - startLine);
    announce(`Back in the live game. ${lines} new line${lines === 1 ? "" : "s"} came meanwhile.`, "polite");
  };

  return (
    <dialog ref={dialog} className="command-dialog replay-dialog" aria-labelledby="replay-title"
      onCancel={event => { event.preventDefault(); finish(); }}
      onKeyDown={event => {
        // No game key works behind the window.
        event.stopPropagation();
        if (event.key === "Escape" && !event.nativeEvent.isComposing) { event.preventDefault(); finish(); }
      }}>
      <h2 id="replay-title">Replay</h2>
      {!replay ? kept < 1000 ? <p>Nothing is recorded yet.</p> : (
        <>
          <label htmlFor="replay-back">How far back</label>
          <select id="replay-back" value={back} onChange={event => setBack(Number(event.currentTarget.value))}>
            {choices.map(ms => <option key={ms} value={ms}>{ms === kept ? `Everything, ${lengthWords(ms)}` : lengthWords(ms)}</option>)}
          </select>
          <button type="button" onClick={start}>Start</button>
        </>
      ) : (
        <>
          <p>{replay.ended ? "The end" : replay.playing ? "Playing" : "Paused"}, {clock(replay.position)} of {clock(replay.length)}.
            {" "}{newLines} new in the live game.</p>
          <button ref={main} type="button" onClick={act(() => {
            if (replay.ended) { replay.skip(-replay.length); replay.play(); }
            else if (replay.playing) replay.pause();
            else replay.play();
          })}>{replay.ended ? "Play again" : replay.playing ? "Pause" : "Play"}</button>
          <button type="button" onClick={act(() => replay.skip(-SKIP_MS))}>Back 10 seconds</button>
          <button type="button" onClick={act(() => replay.skip(SKIP_MS))}>Forward 10 seconds</button>
          <button type="button" onClick={() => setPlaces(whoIsWhere(replay))}>Who is where</button>
          <p role="status">{places}</p>
          <div className="replay-lines" role="log" aria-label="Replayed text" aria-live={spoken ? "off" : "polite"} tabIndex={0}>
            {replay.lines.map((line, i) => <div key={i}>{stripAnsi(line)}</div>)}
          </div>
        </>
      )}
      <button type="button" onClick={finish}>{replay ? "Stop" : "Cancel"}</button>
    </dialog>
  );
}
