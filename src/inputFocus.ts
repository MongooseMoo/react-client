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
