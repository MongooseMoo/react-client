import { announce } from "@react-aria/live-announcer";
import { useEffect, useState } from "react";
import { webAudioToMongooseVector } from "../audio/mongooseCoordinates";
import type { PlayingSound } from "../audio/MediaService";
import { LEVELS } from "../audio/mix";
import type MudClient from "../client";
import { placeFrom, placeWords, standing } from "../map/pointing";
import { type SoundLevels, type SoundMix, usePreferences } from "../stores/preferencesStore";
import { useRoomStore } from "../stores/roomStore";
import { stopSurvey, surveyRoom, useSurveyStore } from "../survey";
import "./SoundPanel.css";

const REFRESH_MS = 1000;
const percent = (volume: number) => Math.round(volume * 100);

function Level({ id, label, value, change }: { id: string; label: string; value: number; change: (value: number) => void }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="range" min="0" max="100" step="5" value={percent(value)} aria-valuetext={`${percent(value)}%`}
        onChange={(event) => change(Number(event.currentTarget.value) / 100)} />
    </>
  );
}

/** "3 m, 30 degrees left", or nothing when the sound or the listener has no known place. */
function placeOf(position: PlayingSound["position"]): string {
  const from = position && standing();
  if (!from) return "";
  const [x, y] = webAudioToMongooseVector(position);
  const place = placeFrom(from, [[[x, y]]]);
  return place ? placeWords(place) : "";
}

const kindOf = (sound: PlayingSound) => LEVELS.find(({ category }) => category === sound.category)?.label ?? "Effects";

function Playing({ client }: { client: MudClient }) {
  const [sounds, setSounds] = useState(() => client.media.playing());
  useEffect(() => {
    const timer = setInterval(() => setSounds(client.media.playing()), REFRESH_MS);
    return () => clearInterval(timer);
  }, [client]);
  if (!sounds.length) return <p>Nothing is playing.</p>;
  return (
    <ul className="sounds-playing" aria-label="Playing now">
      {sounds.map((sound) => {
        const details = [
          `Level: ${kindOf(sound)}`, sound.throughDoor && "Heard through a doorway",
          sound.repeats && "Repeats", sound.file && `File: ${sound.file}`,
        ].filter(Boolean);
        return (
          <li key={sound.key}>
            <details>
              <summary>{[sound.name, placeOf(sound.position)].filter(Boolean).join(", ")}</summary>
              <ul>{details.map((detail) => <li key={String(detail)}>{detail}</li>)}</ul>
            </details>
          </li>
        );
      })}
    </ul>
  );
}

/** The Sounds tab: how loud each kind of sound is, saved mixes, what is playing, and a tour of the room by ear. */
export default function SoundPanel({ client }: { client: MudClient }) {
  const sound = usePreferences((state) => state.sound);
  const speech = usePreferences((state) => state.speech.volume);
  const room = useRoomStore((state) => state.roomInfo?.num);
  const { running, last } = useSurveyStore();
  const [name, setName] = useState("");

  const setLevels = (levels: SoundLevels) => {
    const { sound: now, setSound } = usePreferences.getState();
    setSound({ ...now, levels });
  };
  const setSpeech = (volume: number) => {
    const { speech: now, setSpeech: save } = usePreferences.getState();
    save({ ...now, volume });
    // Speech already under way keeps the volume it began with.
    if (volume === 0) client.cancelSpeech();
  };
  const setMixes = (mixes: SoundMix[]) => {
    const { sound: now, setSound } = usePreferences.getState();
    setSound({ ...now, mixes });
  };
  const saveMix = () => {
    const title = name.trim();
    if (!title) return;
    const others = sound.mixes.filter((mix) => mix.name.toLowerCase() !== title.toLowerCase());
    setMixes([...others, { name: title, levels: sound.levels, speech }].sort((a, b) => a.name.localeCompare(b.name)));
    setName("");
    announce(`Mix ${title} saved`, "polite", 2000);
  };
  const recall = (mix: SoundMix) => {
    setLevels({ ...sound.levels, ...mix.levels });
    setSpeech(mix.speech);
    announce(`Mix ${mix.name} on`, "polite", 2000);
  };

  return (
    <section className="sound-panel" aria-labelledby="sounds-heading">
      <h4 id="sounds-heading">Sounds</h4>

      <section aria-labelledby="sounds-levels-heading">
        <h5 id="sounds-levels-heading">Levels</h5>
        {LEVELS.map(({ category, label }) => {
          const level = sound.levels[category];
          const set = (change: Partial<typeof level>) => setLevels({ ...sound.levels, [category]: { ...level, ...change } });
          return (
            <div key={category} className="sounds-level">
              <Level id={`level-${category}`} label={label} value={level.volume} change={(volume) => set({ volume })} />
              <button type="button" aria-pressed={level.muted} onClick={() => set({ muted: !level.muted })}>Mute {label.toLowerCase()}</button>
            </div>
          );
        })}
        <div className="sounds-level">
          <Level id="level-speech" label="Client speech" value={speech} change={setSpeech} />
        </div>
      </section>

      <section aria-labelledby="sounds-mixes-heading">
        <h5 id="sounds-mixes-heading">Mixes</h5>
        <form onSubmit={(event) => { event.preventDefault(); saveMix(); }}>
          <label htmlFor="mix-name">Name for these levels</label>
          <input id="mix-name" type="text" autoComplete="off" value={name} onChange={(event) => setName(event.currentTarget.value)} />
          <button type="submit" disabled={!name.trim()}>Save mix</button>
        </form>
        {sound.mixes.length > 0 && (
          <ul aria-label="Saved mixes">
            {sound.mixes.map((mix) => (
              <li key={mix.name}>
                <button type="button" onClick={() => recall(mix)}>Use {mix.name}</button>
                <button type="button" onClick={() => {
                  setMixes(sound.mixes.filter((other) => other !== mix));
                  announce(`Mix ${mix.name} removed`, "polite", 2000);
                  document.getElementById("mix-name")?.focus();
                }}>Remove {mix.name}</button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <fieldset>
        <legend>Quieter while reading is paused or history search is open</legend>
        {LEVELS.map(({ category, label }) => (
          <label key={category}>
            <input type="checkbox" checked={sound.lowerInReview.includes(category)} onChange={(event) => {
              const { checked } = event.currentTarget;
              const { sound: now, setSound } = usePreferences.getState();
              const others = now.lowerInReview.filter((other) => other !== category);
              setSound({ ...now, lowerInReview: checked ? [...others, category] : others });
            }} />
            {label}
          </label>
        ))}
      </fieldset>

      <section aria-labelledby="sounds-room-heading">
        <h5 id="sounds-room-heading">This room by ear</h5>
        <button type="button" onClick={() => (running ? stopSurvey() : void surveyRoom(client))}>
          {running ? "Stop" : "Hear this room"}
        </button>
        {last && last.room === room && (
          <>
            {last.heard.length > 0 && <ol aria-label="In the order played">{last.heard.map((text, i) => <li key={i}>{text}</li>)}</ol>}
            {last.silent.length > 0 && <p>No sound of their own: {last.silent.join(", ")}.</p>}
          </>
        )}
      </section>

      <section aria-labelledby="sounds-playing-heading">
        <h5 id="sounds-playing-heading">Playing now</h5>
        <Playing client={client} />
      </section>
    </section>
  );
}
