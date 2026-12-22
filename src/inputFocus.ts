import type { MutableRefObject, RefObject } from "react";
import type { Draft } from "./commandCompletion";
import { useInputStore } from "./stores/inputStore";

let commandInputRef: RefObject<HTMLTextAreaElement> | null = null;
export type InputSelection = Draft & { preserveFocus?: boolean };
let nextSelection: MutableRefObject<InputSelection | undefined> | null = null;

/** Register the command input textarea so it can be focused imperatively from anywhere. */
export function registerCommandInput(ref: RefObject<HTMLTextAreaElement>, selection: MutableRefObject<InputSelection | undefined>) {
  commandInputRef = ref;
  nextSelection = selection;
  return () => {
    if (commandInputRef === ref) {
      commandInputRef = null;
      nextSelection = null;
    }
  };
}

/** Place the selection at the same commit as the text, before another keystroke can arrive. */
export function selectDraft(draft: Draft, input = commandInputRef?.current): void {
  if (input?.value === draft.text) input.setSelectionRange(draft.start, draft.end, draft.direction);
  else if (nextSelection) nextSelection.current = { ...draft, preserveFocus: true };
}

/** Focus the registered command input, if one is present. */
export function focusCommandInput(): void {
  commandInputRef?.current?.focus();
}

/**
 * Set the command input text and focus it — used by UI actions such as paging a player.
 * `caret` puts the cursor at that position instead of at the end.
 */
export function setInputTextAndFocus(text: string, caret?: number): void {
  if (caret !== undefined) selectDraft({ text, start: caret, end: caret, direction: "none" });
  useInputStore.getState().setText(text);
  focusCommandInput();
}

/** What is in the command input, with its selection. */
function currentDraft(): Draft {
  const { text } = useInputStore.getState();
  const input = commandInputRef?.current;
  if (input?.value !== text) return { text, start: text.length, end: text.length, direction: "none" };
  return { text, start: input.selectionStart, end: input.selectionEnd, direction: input.selectionDirection };
}

function show(draft: Draft): void {
  selectDraft(draft);
  useInputStore.getState().setText(draft.text);
}

/** Puts an action in the command input for the player to finish, setting aside a draft of theirs that is there. */
export function finishInInput(command: string, caret?: number): void {
  const { text, finishing, setAside } = useInputStore.getState();
  if (text && !finishing) setAside(currentDraft());
  setInputTextAndFocus(command, caret);
  useInputStore.setState({ finishing: true });
}

/** Empties the input after an action was sent or cancelled, and brings back the draft it had set aside. */
export function endAction(): void {
  const store = useInputStore.getState();
  store.setText("");
  const draft = store.takeAside();
  if (draft) show(draft);
}

/** Sets the draft aside, for the player to write something else first. */
export function setDraftAside(): boolean {
  const { text, finishing, setAside, setText } = useInputStore.getState();
  if (!text || finishing) return false;
  setAside(currentDraft());
  setText("");
  focusCommandInput();
  return true;
}

/** Brings back the newest draft set aside. One in the input takes its place. */
export function returnToDraft(): boolean {
  const { text, finishing, takeAside, setAside } = useInputStore.getState();
  const now = currentDraft();
  const draft = takeAside();
  if (!draft) return false;
  if (text && !finishing) setAside(now);
  useInputStore.setState({ finishing: false });
  show(draft);
  focusCommandInput();
  return true;
}
