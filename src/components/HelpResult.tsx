import { helpTitle, type GMCPMessageHelpTopic } from "../gmcp/Help";
import { useConnectionStore } from "../stores/connectionStore";
import { splitHelpLine } from "./helpLinks";
import "./HelpPanel.css";

export function HelpResult({ current, headingId, lookUp }: {
  current: GMCPMessageHelpTopic;
  headingId: string;
  lookUp: (topic: string) => void;
}) {
  const ready = useConnectionStore((state) => state.sessionReady);
  // The server writes an ambiguous result's choices as help lines; list only those the text does not link.
  const linked = new Set(
    current.lines.flatMap((line) => splitHelpLine(line, current.choices).flatMap((piece) => piece.topic ?? [])),
  );
  const unlinkedChoices = current.choices.filter((choice) => !linked.has(choice));
  const topicButton = (topic: string, text: string, key: number | string) => (
    <button key={key} type="button" className="help-link" disabled={!ready} onClick={() => lookUp(topic)}>
      {text}
    </button>
  );

  return (
    <div className="help-result">
      <h4 id={headingId} tabIndex={-1}>
        {helpTitle(current)}
      </h4>
      {current.status === "none" && !current.lines.length && <p>No help found.</p>}
      {current.status === "broken" && !current.lines.length && <p>This help topic is broken.</p>}
      {current.status === "shown" && <p>This topic was printed in the game output.</p>}
      {current.lines.length > 0 && (
        <pre className="help-text">
          {current.lines.map((line, lineIndex) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: lines are fixed for this result and may repeat
            <span key={lineIndex}>
              {splitHelpLine(line, current.choices).map((piece, pieceIndex) =>
                piece.topic ? topicButton(piece.topic, piece.text, pieceIndex) : piece.text,
              )}
              {"\n"}
            </span>
          ))}
        </pre>
      )}
      {unlinkedChoices.length > 0 && (
        <ul className="help-choices" aria-label="Matching topics">
          {unlinkedChoices.map((choice) => (
            <li key={choice}>{topicButton(choice, choice, choice)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
