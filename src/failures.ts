import { announce } from "@react-aria/live-announcer";
import { useOutputStore } from "./stores/outputStore";

const told = new Set<string>();

/** Tells the player in the output that something went wrong: once, until it works again. */
export function tellFailure(what: string): void {
  if (told.has(what)) return;
  told.add(what);
  useOutputStore.getState().addError(new Error(what));
}

export function clearFailure(what: string): void {
  told.delete(what);
}

/** If the browser will not say these words, the screen reader gets them instead. Speech that was stopped stays unsaid. */
export function announceIfUnspoken(utterance: SpeechSynthesisUtterance, text: string): void {
  utterance.onerror = ({ error }) => {
    if (error !== "canceled" && error !== "interrupted") announce(text, "polite");
  };
}
