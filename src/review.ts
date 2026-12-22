import { announce } from "@react-aria/live-announcer";
import type MudClient from "./client";
import { missedWords, useReviewStore } from "./stores/reviewStore";

export const GONE = "That line is no longer kept.";

/** Pauses or resumes the automatic reading. What came meanwhile is counted, not read out. */
export function toggleReading(client: Pick<MudClient, "cancelSpeech">): void {
  const paused = !useReviewStore.getState().paused;
  useReviewStore.setState({ paused });
  if (paused) client.cancelSpeech();
  announce(paused ? "Automatic reading paused" : `Automatic reading resumed. ${missedWords()}.`, "assertive", 2000);
}

export async function copyReviewed(text: string, urgency: "polite" | "assertive"): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    announce("Copied", urgency, 2000);
  } catch (error) {
    console.error("Failed to copy:", error);
    announce("Could not copy", urgency, 2000);
  }
}
