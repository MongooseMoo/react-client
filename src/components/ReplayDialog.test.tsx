import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type MudClient from "../client";
import { Recording } from "../replay/Recording";
import { useOutputStore } from "../stores/outputStore";
import ReplayDialog from "./ReplayDialog";

const { media, announce } = vi.hoisted(() => {
  const done = () => vi.fn(() => Promise.resolve());
  return {
    announce: vi.fn(),
    media: {
      play: done(), pauseAllSounds: done(), resumeAllSounds: done(), stopAllSounds: vi.fn(), sceneChanged: vi.fn(), reset: vi.fn(),
      shutdown: vi.fn(), setListenerPosition: vi.fn(), setListenerOrientation: vi.fn(), syncAmbisonicRendererYaw: vi.fn(),
      diagnostics: { record: vi.fn() }, cacophony: { dispose: vi.fn(), context: { close: done() } },
    },
  };
});
vi.mock("../audio/MediaService", () => ({ createClientCacophony: vi.fn(), MediaService: vi.fn(function () { return media; }) }));
vi.mock("@react-aria/live-announcer", () => ({ announce }));

let recording: Recording;
let speaks: boolean;
const close = vi.fn();
const client = {
  setReplaying: vi.fn(), speak: vi.fn(), cancelSpeech: vi.fn(), willSpeakIncomingMessages: () => speaks,
  send: vi.fn(), sendCommand: vi.fn(),
};
const open = () => render(<ReplayDialog client={{ ...client, recording } as unknown as MudClient} close={close} />);
const button = (name: string) => screen.getByRole("button", { name });
const later = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });
const live = (text: string) => act(async () => { useOutputStore.getState().addMessage(text); await Promise.resolve(); });
const lines = () => [...screen.getByRole("log").children].map(({ textContent }) => textContent);

beforeEach(() => {
  vi.clearAllMocks();
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "clearInterval", "performance"] });
  speaks = false;
  recording = new Recording();
  recording.message("Client.Spatial.Scene", JSON.stringify({
    roomId: "a", listenerId: "#1", listenerPosition: [0, 0, 1.6], listenerOrientation: { forward: [0, 1, 0], up: [0, 0, 1] },
    entities: [{ id: "#1", name: "Me", position: [0, 0, 0] }, { id: "#3", name: "Adrick", kind: "player", position: [0, 4, 0] },
      { id: "#2", name: "Xavier", kind: "player", position: [-2, 0, 0] }, { id: "#4", name: "an armchair", kind: "object", position: [1, 0, 0] }], emitters: [],
  }));
  vi.advanceTimersByTime(20_000);
  recording.text("\u001b[1mXavier\u001b[0m walks past.");
  vi.advanceTimersByTime(20_000);
  recording.text("The door closes.");
  vi.advanceTimersByTime(5000);
});
afterEach(() => vi.useRealTimers());

it("offers how far back, up to everything there is", () => {
  open();
  expect(screen.getByRole("combobox", { name: "How far back" })).toHaveFocus();
  expect(screen.getAllByRole("option").map(({ textContent }) => textContent)).toEqual(["30 seconds", "Everything, 45 seconds"]);
  expect(client.setReplaying).not.toHaveBeenCalled();
});

it("says so when nothing is recorded", () => {
  recording.clear();
  open();
  expect(screen.getByText("Nothing is recorded yet.")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Start" })).toBeNull();
});

it("plays the text in time, pauses, skips and ends, with the live game silent until it stops", () => {
  open();
  fireEvent.click(button("Start"));
  expect(client.setReplaying).toHaveBeenLastCalledWith(true);
  expect(button("Pause")).toHaveFocus();
  expect(screen.getByRole("log")).toHaveAttribute("aria-live", "polite");
  later(20_000);
  expect(lines()).toEqual(["Xavier walks past."]);
  fireEvent.click(button("Pause"));
  later(60_000);
  expect(lines()).toHaveLength(1);
  expect(screen.getByText(/Paused, 0:20 of 0:45/)).toBeInTheDocument();
  fireEvent.click(button("Back 10 seconds"));
  expect(lines()).toEqual([]);
  fireEvent.click(button("Play"));
  for (let i = 0; i < 3; i++) fireEvent.click(button("Forward 10 seconds"));
  expect(lines()).toEqual(["Xavier walks past.", "The door closes."]);
  later(5000);
  expect(screen.getByText(/The end, 0:45 of 0:45/)).toBeInTheDocument();
  fireEvent.click(button("Play again"));
  expect(lines()).toEqual([]);
  fireEvent.click(button("Stop"));
  expect(close).toHaveBeenCalled();
});

it("tells who was where, nearest first, and leaves out things", () => {
  open();
  fireEvent.click(button("Start"));
  fireEvent.click(button("Who is where"));
  expect(screen.getByRole("status").textContent).toBe("Xavier, 2.0 m, left. Adrick, 4.0 m, ahead");
});

it("counts what comes in the live game and says so at the end, sending nothing", async () => {
  const { unmount } = open();
  fireEvent.click(button("Start"));
  await live("Someone waves.");
  await live("Someone leaves.");
  expect(screen.getByText(/2 new in the live game/)).toBeInTheDocument();
  expect(lines()).toEqual([]);
  fireEvent.keyDown(button("Pause"), { key: "Escape" });
  expect(announce).toHaveBeenCalledWith("Back in the live game. 2 new lines came meanwhile.", "polite");
  unmount();
  expect(client.setReplaying).toHaveBeenLastCalledWith(false);
  expect(media.shutdown).toHaveBeenCalled();
  expect(client.send).not.toHaveBeenCalled();
  expect(client.sendCommand).not.toHaveBeenCalled();
});

it("speaks the lines itself when the client reads text aloud", () => {
  speaks = true;
  open();
  fireEvent.click(button("Start"));
  expect(screen.getByRole("log")).toHaveAttribute("aria-live", "off");
  later(20_000);
  expect(client.speak).toHaveBeenCalledWith(expect.stringContaining("walks past."), "", true);
});

it("closes when the recording is thrown away", () => {
  open();
  fireEvent.click(button("Start"));
  act(() => recording.clear());
  expect(close).toHaveBeenCalled();
});
