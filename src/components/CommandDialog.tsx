import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type MudClient from "../client";
import type { CommandHistory } from "../CommandHistory";
import type { GMCPMessageHelpTopic } from "../gmcp/Help";
import { useConnectionStore } from "../stores/connectionStore";
import { useHelpStore } from "../stores/helpStore";
import { HelpResult } from "./HelpResult";

export type CommandTool = { history: CommandHistory } | { client: MudClient; verb: string };

type Finish = (command?: string) => void;

export default function CommandDialog({ tool, finish }: { tool: CommandTool; finish: Finish }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector<HTMLElement>("input, h2")?.focus();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} className="command-dialog" aria-labelledby="command-dialog-title"
      onCancel={event => { event.preventDefault(); finish(); }}
      onKeyDown={event => {
        if (event.key === "Escape" && !event.nativeEvent.isComposing) {
          event.preventDefault();
          finish();
        }
      }}>
      {"history" in tool ? (
        <HistorySearch history={tool.history} finish={finish} />
      ) : (
        <VerbHelp client={tool.client} verb={tool.verb} />
      )}
      <button type="button" onClick={() => finish()}>Return to command</button>
    </dialog>
  );
}

function HistorySearch({ history, finish }: { history: CommandHistory; finish: Finish }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const matches = useMemo(() => history.search(query), [history, query]);
  const match = matches[index];
  const older = () => setIndex(i => Math.max(0, Math.min(i + 1, matches.length - 1)));
  const newer = () => setIndex(i => Math.max(0, i - 1));

  return (
    <>
      <label id="command-dialog-title" htmlFor="command-search">Search command history</label>
      <input id="command-search" value={query} autoComplete="off" aria-describedby="command-search-keys"
        onChange={event => { setQuery(event.currentTarget.value); setIndex(0); }}
        onKeyDown={event => {
          if (event.nativeEvent.isComposing || event.altKey || event.metaKey || event.shiftKey) return;
          if (event.ctrlKey) {
            if (event.key.toLowerCase() !== "r") return;
            older();
          } else if (event.key === "ArrowUp") older();
          else if (event.key === "ArrowDown") newer();
          else if (event.key === "Enter") {
            if (match && !event.repeat) finish(match);
          } else return;
          event.preventDefault();
        }} />
      <p id="command-search-keys">Up or Ctrl+R for older, Down for newer. Enter to edit, Escape to cancel.</p>
      <div role="status" className="command-match">
        {match ? <>{index + 1} of {matches.length}<strong>{match}</strong></> : "No matches"}
      </div>
      <div className="command-search-actions">
        <button type="button" disabled={index + 1 >= matches.length} onClick={older}>Older</button>
        <button type="button" disabled={!index} onClick={newer}>Newer</button>
        <button type="button" disabled={!match} onClick={() => finish(match)}>Edit command</button>
      </div>
    </>
  );
}

function VerbHelp({ client, verb }: { client: MudClient; verb: string }) {
  const [topic, setTopic] = useState(verb);
  const [result, setResult] = useState<GMCPMessageHelpTopic>();
  const ready = useConnectionStore(state => state.sessionReady);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ready || !topic) return;
    // The sidebar can request the front page concurrently. Ignore other replies.
    const unsubscribe = useHelpStore.subscribe(({ current }) => {
      if (current?.query.toLowerCase() === topic.toLowerCase()) setResult(current);
    });
    client.gmcp.require("Help").sendGet({ topic });
    return unsubscribe;
  }, [topic, ready, client]);
  useLayoutEffect(() => {
    if (result && panel.current?.closest("dialog")?.open) {
      document.getElementById("command-help-result")?.focus();
    }
  }, [result]);

  return (
    <div className="help-panel" ref={panel}>
      <h2 id="command-dialog-title" tabIndex={-1}>Command help</h2>
      {!topic ? <p>Type a verb to look up its help.</p>
        : !ready ? <p>Log in to look up help.</p>
        : result ? <HelpResult current={result} headingId="command-help-result"
          lookUp={next => {
            if (next === topic) return;
            setResult(undefined);
            setTopic(next);
          }} />
        : <p>Looking up {topic}…</p>}
    </div>
  );
}
