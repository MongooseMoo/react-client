import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type MudClient from "../client";
import { useConnectionStore } from "../stores/connectionStore";
import { useItemsStore } from "../stores/itemsStore";
import { usePreferences } from "../stores/preferencesStore";
import { useRoomStore } from "../stores/roomStore";
import { useSurveyStore } from "../survey";
import SoundPanel from "./SoundPanel";

const { announce } = vi.hoisted(() => ({ announce: vi.fn() }));
vi.mock("@react-aria/live-announcer", () => ({ announce }));

const before = usePreferences.getState();
const room = (num: number) => useRoomStore.getState().setRoomInfo({
  num, name: "Hall", exits: { north: 2 }, earcons: { north: { name: "door.ogg", position: [0, 3, 0] } },
} as never);

function setup() {
  /** Each cue sounds until the test ends it or it is stopped. */
  const cues: { raw: unknown; end: () => void }[] = [];
  const playEarconThrough = vi.fn((raw: unknown, _at: unknown, signal: AbortSignal) => new Promise<void>((end) => {
    cues.push({ raw, end });
    signal.addEventListener("abort", () => end());
  }));
  const client = {
    cancelSpeech: vi.fn(), media: { playing: () => [{ key: "f", name: "heat pump", category: "ambience", file: "fan.m4a" }] },
    gmcp: { handlers: { "Client.Media": { playEarconThrough } } },
  };
  render(<SoundPanel client={client as unknown as MudClient} />);
  return { client, cues };
}

beforeEach(() => {
  announce.mockClear();
  usePreferences.setState({ sound: before.sound, speech: before.speech });
  useSurveyStore.setState({ running: false, last: undefined });
  useConnectionStore.setState({ connected: true });
  room(1);
  useItemsStore.setState({ itemsByLocation: { room: [
    { id: "#1", name: "fountain", earcon: { name: "water.ogg", position: [1, 0, 0] } },
    { id: "#2", name: "rug" },
  ] } as never });
});

const button = (name: string | RegExp) => screen.getByRole("button", { name });

describe("Sounds tab", () => {
  it("saves a mix with a muted kind and brings it back", () => {
    const { client } = setup();
    fireEvent.input(screen.getByRole("slider", { name: "Music" }), { target: { value: "30" } });
    fireEvent.click(button("Mute ambience"));
    fireEvent.input(screen.getByLabelText("Name for these levels"), { target: { value: "Talk" } });
    fireEvent.click(button("Save mix"));

    fireEvent.input(screen.getByRole("slider", { name: "Music" }), { target: { value: "90" } });
    fireEvent.click(button("Mute ambience"));
    fireEvent.input(screen.getByRole("slider", { name: "Client speech" }), { target: { value: "0" } });
    expect(client.cancelSpeech).toHaveBeenCalledOnce();

    fireEvent.click(button("Use Talk"));
    const { sound, speech } = usePreferences.getState();
    expect(sound.levels.music.volume).toBe(0.3);
    expect(sound.levels.ambience).toEqual({ volume: 1, muted: true });
    expect(speech.volume).toBe(1);
    expect(button("Mute ambience")).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(button("Remove Talk"));
    expect(screen.queryByRole("button", { name: "Use Talk" })).toBeNull();
  });

  it("lists what is playing, leaving out a place it does not know", () => {
    setup();
    expect(screen.getByText("heat pump")).toBeInTheDocument();
    expect(screen.getByText("Level: Ambience")).toBeInTheDocument();
  });

  it("plays the room's cues in turn, names each and skips what has none", async () => {
    const { cues } = setup();
    fireEvent.click(button("Hear this room"));
    await waitFor(() => expect(cues).toHaveLength(1));
    expect(announce).toHaveBeenLastCalledWith("fountain", "polite", 3000);
    expect(screen.getByText("No sound of their own: rug.")).toBeInTheDocument();
    cues[0].end();
    await waitFor(() => expect(cues).toHaveLength(2), { timeout: 3000 });
    expect(announce).toHaveBeenLastCalledWith("north exit", "polite", 3000);
    cues[1].end();
    await waitFor(() => expect(button("Hear this room")).toBeInTheDocument(), { timeout: 3000 });
    expect(announce).toHaveBeenLastCalledWith("End of the room", "polite", 2000);
  });

  it.each([
    ["Stop", () => fireEvent.click(button("Stop"))],
    ["another room", () => room(2)],
    ["losing the connection", () => useConnectionStore.setState({ connected: false })],
  ])("ends the tour at %s", async (_, end) => {
    const { cues } = setup();
    fireEvent.click(button("Hear this room"));
    await waitFor(() => expect(cues).toHaveLength(1));
    await act(async () => { end(); });
    await waitFor(() => expect(button("Hear this room")).toBeInTheDocument());
    expect(cues).toHaveLength(1);
  });
});
