import type React from "react";
import { useEffect, useRef, useState } from "react";
import { announce } from "@react-aria/live-announcer";
import type MudClient from "../client";
import { describeHelpTopic } from "../gmcp/Help";
import { useFocusRecovery } from "../hooks/useFocusRecovery";
import { useConnectionStore } from "../stores/connectionStore";
import { useHelpStore } from "../stores/helpStore";
import CommandList from "./CommandList";
import { HelpResult } from "./HelpResult";

/**
 * The Help tab: the server's help over GMCP Help.Get / Help.Topic. Every
 * `help <topic>` phrase in a result, and every choice, looks that topic up.
 * Below it, the commands the server says can be typed here.
 */
interface HelpPanelProps {
  client: MudClient;
}

const HEADING_ID = "help-result-heading";

const HelpPanel: React.FC<HelpPanelProps> = ({ client }) => {
  const current = useHelpStore((state) => state.current);
  const canGoBack = useHelpStore((state) => state.history.length > 0);
  const serial = useHelpStore((state) => state.serial);
  const ready = useConnectionStore((state) => state.sessionReady);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const askedForFrontPage = useRef(false);
  useFocusRecovery(rootRef, HEADING_ID);

  const lookUp = (topic: string) => client.gmcp.require("Help").sendGet({ topic });

  useEffect(() => {
    if (!ready || askedForFrontPage.current || useHelpStore.getState().current) return;
    askedForFrontPage.current = true;
    lookUp("");
  });

  const back = () => {
    const previous = useHelpStore.getState().back();
    if (previous) announce(describeHelpTopic(previous), "polite");
  };

  return (
    <div className="help-panel" ref={rootRef}>
      <form
        className="help-lookup"
        onSubmit={(event) => {
          event.preventDefault();
          lookUp(query.trim());
        }}
      >
        <label htmlFor="help-topic">Help topic</label>
        <input id="help-topic" type="text" value={query} onChange={(event) => setQuery(event.currentTarget.value)} />
        <button type="submit" disabled={!ready}>
          Look up
        </button>
      </form>
      <div className="help-nav">
        <button type="button" disabled={!ready} onClick={() => lookUp("")}>
          Front page
        </button>
        <button type="button" disabled={!ready} onClick={() => lookUp("index")}>
          Index
        </button>
        <button type="button" disabled={!canGoBack} onClick={back}>
          Back
        </button>
      </div>
      {!ready && <p>Log in to look up help.</p>}
      {current ? (
        <HelpResult key={serial} current={current} headingId={HEADING_ID} lookUp={lookUp} />
      ) : (
        ready && <p>Loading help…</p>
      )}
      <CommandList client={client} />
    </div>
  );
};

export default HelpPanel;
