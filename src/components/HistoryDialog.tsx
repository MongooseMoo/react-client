import { announce } from "@react-aria/live-announcer";
import { useLayoutEffect, useRef, useState } from "react";
import { ALL_BUFFER_NAME, type ChannelHistory, formatAnnouncementMessage, type Message } from "../hooks/useChannelHistory";
import { useReviewStore } from "../stores/reviewStore";
import type Output from "./output";
import "./CommandPalette.css";

interface Entry {
  key: string;
  text: string;
  speaker?: string;
  bookmarked: boolean;
  go: () => void;
  toggle: () => boolean | undefined;
}

const GAME = "";
const SHOWN = 25;

interface Props {
  output: Output | null;
  channels: Pick<ChannelHistory, "buffers" | "bufferOrder" | "goToMessage" | "toggleMessageBookmark">;
  close: () => void;
}

/** Searches what is kept of the game output or of the channels, and goes to a match. */
export default function HistoryDialog({ output, channels, close }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [place, setPlace] = useState(GAME);
  const [speaker, setSpeaker] = useState("");
  const [query, setQuery] = useState("");
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  // How far from the newest match; the newest is where a search starts.
  const [fromNewest, setFromNewest] = useState(0);
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  // Taken once, so matches do not move under the player as more arrives.
  const [lines] = useState(() => output?.history() ?? []);
  const [buffers] = useState(channels.buffers);

  const entries: Entry[] = place === GAME
    ? lines.map(({ id, text, bookmarked }) => ({
      key: `line-${id}`, text, bookmarked,
      go: () => output?.goToLine(id),
      toggle: () => output?.toggleBookmark(id),
    }))
    : (buffers.get(place)?.messages ?? []).map((message: Message) => ({
      key: `message-${message.id}-${message.timestamp}`,
      text: formatAnnouncementMessage(message),
      speaker: message.talker,
      bookmarked: !!message.bookmarked,
      go: () => channels.goToMessage(place, message),
      toggle: () => channels.toggleMessageBookmark(message),
    }));
  const speakers = [...new Set(entries.flatMap(entry => (entry.speaker ? [entry.speaker] : [])))].sort((a, b) => a.localeCompare(b));
  const wanted = query.trim().toLowerCase();
  const isMarked = (entry: Entry) => marks[entry.key] ?? entry.bookmarked;
  const matches = entries.filter(entry => (!speaker || entry.speaker === speaker) &&
    (!bookmarksOnly || isMarked(entry)) && entry.text.toLowerCase().includes(wanted));
  const index = Math.max(0, matches.length - 1 - fromNewest);
  const selected = matches[index] as Entry | undefined;
  const first = Math.max(0, index - SHOWN);
  const optionId = (at: number) => `history-match-${at}`;

  useLayoutEffect(() => {
    const modal = dialog.current!;
    const previous = document.activeElement;
    modal.showModal();
    input.current?.focus();
    useReviewStore.setState({ searching: true });
    return () => {
      useReviewStore.setState({ searching: false });
      modal.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, []);

  useLayoutEffect(() => {
    document.getElementById(`history-match-${index}`)?.scrollIntoView?.({ block: "nearest" });
  }, [index]);

  const go = (entry = selected) => {
    if (!entry) return;
    close();
    // The closing window gives focus back first.
    requestAnimationFrame(entry.go);
  };
  const narrow = (change: () => void) => { change(); setFromNewest(0); };
  const move = (by: number) => setFromNewest(matches.length - 1 - Math.min(matches.length - 1, Math.max(0, index + by)));

  return (
    <dialog ref={dialog} className="command-dialog command-palette" aria-labelledby="history-title"
      onCancel={event => { event.preventDefault(); close(); }}
      onKeyDown={event => {
        // No game key works behind the window.
        event.stopPropagation();
        if (event.key === "Escape" && !event.nativeEvent.isComposing) { event.preventDefault(); close(); }
      }}>
      <h2 id="history-title">Search history</h2>
      <label htmlFor="history-place">Where</label>
      <select id="history-place" value={place} onChange={event => {
        const value = event.currentTarget.value;
        narrow(() => { setPlace(value); setSpeaker(""); });
      }}>
        <option value={GAME}>Game output</option>
        {channels.bufferOrder.map(name => <option key={name} value={name}>{name === ALL_BUFFER_NAME ? "All channels" : name}</option>)}
      </select>
      {speakers.length > 0 && (
        <>
          <label htmlFor="history-speaker">Speaker</label>
          <select id="history-speaker" value={speaker} onChange={event => {
            const value = event.currentTarget.value;
            narrow(() => setSpeaker(value));
          }}>
            <option value="">Anyone</option>
            {speakers.map(name => <option key={name} value={name}>{name}</option>)}
          </select>
        </>
      )}
      <label><input type="checkbox" checked={bookmarksOnly} onChange={event => {
        const { checked } = event.currentTarget;
        narrow(() => setBookmarksOnly(checked));
      }} /> Bookmarks only</label>
      <label htmlFor="history-query">Find</label>
      <input ref={input} id="history-query" type="text" role="combobox" autoComplete="off" value={query}
        aria-expanded="true" aria-autocomplete="list" aria-controls="history-matches"
        aria-activedescendant={selected && optionId(index)} aria-describedby="history-count history-hint"
        onChange={event => {
          const { value } = event.currentTarget;
          narrow(() => setQuery(value));
        }}
        onKeyDown={event => {
          if (event.nativeEvent.isComposing || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
          const by = { ArrowUp: -1, ArrowDown: 1, PageUp: -10, PageDown: 10 }[event.key];
          if (by) { event.preventDefault(); if (matches.length) move(by); }
          else if (event.key === "Enter") { event.preventDefault(); if (!event.repeat) go(); }
        }} />
      <div id="history-count" role="status" aria-atomic="true">
        {matches.length ? `${matches.length} match${matches.length === 1 ? "" : "es"}` : "No matches"}
      </div>
      {/* Only the matches round the selected one are drawn: thousands would slow a screen reader down. */}
      <div id="history-matches" role="listbox" aria-label="Matches">
        {matches.slice(first, index + SHOWN + 1).map((entry, i) => (
          <div key={entry.key} id={optionId(first + i)} role="option" aria-selected={first + i === index}
            aria-posinset={first + i + 1} aria-setsize={matches.length}
            onMouseDown={event => event.preventDefault()} onClick={() => go(entry)}>
            {isMarked(entry) && "Bookmarked. "}{entry.text}
          </div>
        ))}
      </div>
      <p id="history-hint">Up for older, Down for newer. Enter to go there. Escape to return.</p>
      {selected && <button type="button" onClick={() => {
        const marked = selected.toggle();
        if (marked === undefined) return;
        setMarks(now => ({ ...now, [selected.key]: marked }));
        announce(marked ? "Bookmarked" : "Bookmark removed", "polite");
      }}>{isMarked(selected) ? "Remove bookmark" : "Bookmark"}</button>}
      {selected && <button type="button" onClick={() => go()}>Go to match</button>}
      <button type="button" onClick={close}>Cancel</button>
    </dialog>
  );
}
