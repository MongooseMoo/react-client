import type React from "react";
import { eventKey } from "../keystrokeChords";
import { BUFFER_LETTERS } from "../reservedShortcuts";
import { useRef, useEffect, useCallback, useLayoutEffect, useState } from "react";
import { CommandHistory } from "../CommandHistory";
import "./input.css";
import { announce } from "@react-aria/live-announcer";
import { useInputStore } from "../stores/inputStore";
import { useKeystrokesStore } from "../stores/keystrokesStore";
import { type Completion, type Draft, commandVerb, completions } from "../commandCompletion";
import CommandDialog, { type CommandTool } from "./CommandDialog";
import { endAction, type InputSelection, registerCommandInput } from "../inputFocus";
import VoiceCommandButton from "./VoiceCommandButton";
import { personalStorageKey, usePersonalDataStore } from '../stores/personalDataStore';
import type { default as MudClient, SendOutcome } from "../client";
import {
  loadStoredValue,
  saveStoredValue,
  type LocalStorageSchema,
} from "../persistence";

type SendFunction = (text: string) => SendOutcome | Promise<SendOutcome> | void;

type Props = {
  onSend: SendFunction;
  inputRef: React.RefObject<HTMLTextAreaElement>;
  client?: MudClient;
};

const STORAGE_KEY = 'command_history';
const STORAGE_VERSION = 1;
const MAX_HISTORY = 1000;

const commandHistorySchema: LocalStorageSchema<string[]> = {
  key: STORAGE_KEY,
  version: STORAGE_VERSION,
  migrate: (data, storedVersion) => {
    if (storedVersion > STORAGE_VERSION || !Array.isArray(data)) {
      return undefined;
    }
    return data.filter((command): command is string => typeof command === "string");
  },
};

const CommandInput = ({ onSend, inputRef, client }: Props) => {
  const commandHistoryRef = useRef(new CommandHistory());
  const text = useInputStore((s) => s.text);
  const finishing = useInputStore((s) => s.finishing);
  const interaction = useKeystrokesStore(s => s.interacting && s.keysMode ? s.interactMessage : undefined);
  const owner = usePersonalDataStore((s) => s.owner);
  const visitor = usePersonalDataStore((s) => s.visitor);
  const historyKey = personalStorageKey('commands', owner);

  const [cycle, setCycle] = useState<{ draft: Draft; candidate: Completion; status: string }>();
  const [tool, setTool] = useState<CommandTool>();
  const selection = useRef<Draft>();
  const restore = useRef<InputSelection>();

  // Apply selection only after the controlled textarea contains the new draft.
  useLayoutEffect(() => {
    const next = restore.current;
    restore.current = undefined;
    if (next && inputRef.current?.value === next.text) {
      if (!next.preserveFocus) inputRef.current.focus();
      inputRef.current.setSelectionRange(next.start, next.end, next.direction);
    }
  });

  const edit = (draft: InputSelection) => {
    restore.current = draft;
    useInputStore.getState().setText(draft.text);
  };

  const finish = (command?: string) => {
    const draft = selection.current;
    selection.current = undefined;
    setTool(undefined);
    if (!draft || useInputStore.getState().text !== draft.text) return;
    if (command === undefined) edit(draft);
    else {
      edit({ text: command, start: command.length, end: command.length, direction: "none" });
      // A held Enter accepting a match must never send it on repeat.
      useInputStore.getState().setNeedsFreshEnter(true);
    }
  };

  // Load saved history on component mount
  useLayoutEffect(() => {
    setTool(undefined);
    selection.current = undefined;
    setCycle(undefined);
    commandHistoryRef.current = new CommandHistory();
    const savedHistory = historyKey ? loadStoredValue({ ...commandHistorySchema, key: historyKey }, []) : [];
    savedHistory.forEach((command) => {
      commandHistoryRef.current.addCommand(command);
    });
  }, [historyKey, visitor, owner]);

  // Register input ref with InputStore for focus functionality
  useEffect(() => registerCommandInput(inputRef, restore), [inputRef]);

  // Save history when commands are added
  const saveHistory = useCallback(() => {
    if (!historyKey || historyKey !== personalStorageKey('commands')) return;
    try {
      // Get direct access to the history array
      const history = commandHistoryRef.current.getHistory();
      // Save only up to MAX_HISTORY commands
      const trimmedHistory = history.slice(-MAX_HISTORY);
      saveStoredValue({ ...commandHistorySchema, key: historyKey }, trimmedHistory);
    } catch (e) {
      console.warn('Failed to save command history:', e);
    }
  }, [historyKey]);

  const handleSend = useCallback(() => {
    // While a voice command listens, the text is not yet the player's: Enter or
    // Send finishes listening, and the final transcript is sent instead.
    if (useInputStore.getState().dictation?.interceptSend()) return;
    // From the store, not the render: a voice command sets the text and sends at once.
    const { text: currentInput, finishing, ownerResets } = useInputStore.getState();
    const outcome = onSend(currentInput);
    if (outcome === "refused") {
      // It stays in the box to edit and send again, but a held Enter does not send it.
      useInputStore.getState().setNeedsFreshEnter(true);
      return;
    }
    const remember = () => {
      if (!currentInput.trim() || !owner) return;
      commandHistoryRef.current.addCommand(currentInput);
      saveHistory();
    };
    if (useKeystrokesStore.getState().commandSent(currentInput)) announce("Keys mode on", "assertive", 2000);
    if (finishing) endAction();
    else useInputStore.setState({ text: "", needsFreshEnter: false });
    if (outcome instanceof Promise) {
      void outcome.then(result => {
        const personal = usePersonalDataStore.getState();
        const input = useInputStore.getState();
        if (result === "stale" || personal.owner !== owner || input.ownerResets !== ownerResets) return;
        if (result !== "refused") return remember();
        const draft: Draft = { text: currentInput, start: currentInput.length, end: currentInput.length, direction: "none" };
        if (!input.text) return edit({ ...draft, preserveFocus: true });
        input.setAside(draft);
        announce(`Not sent, and set aside: ${currentInput}`, "polite");
      });
    } else remember();
    inputRef.current?.focus();
    setCycle(undefined);
  }, [onSend, inputRef, saveHistory, owner]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const commandHistory = commandHistoryRef.current;
    const currentInputText = text;
    const textArea = inputRef.current;
    const isPlainAlt = e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey;
    const canRecallHistory = !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey &&
      !currentInputText.includes('\n') && textArea?.selectionStart === textArea?.selectionEnd;

    if (!textArea || e.nativeEvent.isComposing) return;
    const draft: Draft = {
      text, start: textArea.selectionStart, end: textArea.selectionEnd, direction: textArea.selectionDirection,
    };
    const active = cycle && cycle.candidate.text === text && cycle.candidate.caret === draft.start &&
      draft.start === draft.end ? cycle : undefined;
    const plain = !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey;

    if (plain && e.key === "Tab") {
      const original = active?.draft ?? draft;
      const choices = completions(original);
      if (!choices.length) {
        if (active) edit(original);
        setCycle(undefined);
        return;
      }
      e.preventDefault();
      const previous = choices.findIndex(candidate => candidate.key === active?.candidate.key);
      const index = (previous + 1) % choices.length;
      const candidate = choices[index];
      const { text: replacement, caret } = candidate;
      edit({ text: replacement, start: caret, end: caret, direction: "none" });
      setCycle({ draft: original, candidate, status: `${candidate.label}, ${index + 1} of ${choices.length}` });
      return;
    }
    if (e.key === "Escape" && active) {
      e.preventDefault();
      edit(active.draft);
      setCycle(undefined);
      return;
    }
    if (e.key === "Escape" && plain && finishing) {
      e.preventDefault();
      endAction();
      if (useKeystrokesStore.getState().resumeOnSend) useKeystrokesStore.getState().setKeysMode(true);
      announce("Action cancelled", "assertive", 2000);
      return;
    }
    if (["Control", "Alt", "Meta", "Shift"].includes(e.key)) return;
    setCycle(undefined);
    if (e.ctrlKey && !e.altKey && !e.metaKey && !e.shiftKey) {
      if (eventKey(e.nativeEvent) === "r") {
        e.preventDefault();
        selection.current = draft;
        setTool({ history: commandHistory });
        return;
      }
      if (e.key === "F1" && client) {
        e.preventDefault();
        selection.current = draft;
        const line = text.slice(text.lastIndexOf("\n", draft.start - 1) + 1).split("\n", 1)[0];
        setTool({ client, verb: commandVerb(line) });
        return;
      }
    }

    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      // A held Enter must not send a time-limited voice command before the player has checked it.
      if (e.repeat && useInputStore.getState().needsFreshEnter) return;
      handleSend();
    } else if (isPlainAlt && (
      e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "ArrowRight" ||
      BUFFER_LETTERS.includes(eventKey(e.nativeEvent))
    )) {
      e.preventDefault();
    } else if (isPlainAlt && e.code === "Space") {
      e.preventDefault();
    } else if (e.key === "ArrowUp" && canRecallHistory) {
      e.preventDefault();
      const prevCommand = commandHistory.navigateUp(currentInputText);
      useInputStore.getState().setText(prevCommand);
    } else if (e.key === "ArrowDown" && canRecallHistory) {
      e.preventDefault();
      const nextCommand = commandHistory.navigateDown(currentInputText);
      useInputStore.getState().setText(nextCommand);
    }
  };

  return (
    <div className="command-input-container">
      <div role="status" className="command-completion">{!interaction && cycle?.status}</div>
      {interaction && <div className="command-completion interact-message">
        <strong>Interact</strong> · {interaction}
      </div>}
      {tool && <CommandDialog tool={tool} finish={finish} />}
      <textarea
        value={text}
        onChange={(e) => {
          useInputStore.getState().setText(e.target.value);
          setCycle(undefined);
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => setCycle(undefined)}
        onClick={() => setCycle(undefined)}
        data-completing={cycle || finishing ? "" : undefined}
        aria-keyshortcuts="Control+r Control+F1"
        onKeyUp={(e) => {
          if (e.key === "Enter" && useInputStore.getState().needsFreshEnter) {
            useInputStore.getState().setNeedsFreshEnter(false);
          }
        }}
        id="command-input"
        aria-label="Command"
        ref={inputRef}
        autoFocus
      />
      <VoiceCommandButton onSend={handleSend} />
      <button type="button" onClick={handleSend} className="send-button" data-description="Send the current command draft.">
        Send
      </button>
    </div>
  );
};

export default CommandInput;
