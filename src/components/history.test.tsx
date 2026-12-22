import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { createRef } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import MudClient from "../client";
import { useChannelHistory } from "../hooks/useChannelHistory";
import { toggleReading } from "../review";
import { useChannelHistoryStore } from "../stores/channelHistoryStore";
import { useOutputStore } from "../stores/outputStore";
import { personalStorageKey, usePersonalDataStore } from "../stores/personalDataStore";
import { AutoreadMode, usePreferences } from "../stores/preferencesStore";
import { useReviewStore } from "../stores/reviewStore";
import HistoryDialog from "./HistoryDialog";
import Output from "./output";

const { announce, writeText } = vi.hoisted(() => ({ announce: vi.fn(), writeText: vi.fn() }));
vi.mock("@react-aria/live-announcer", () => ({ announce }));
vi.mock("cacophony", () => ({
  Cacophony: class {
    muted = false;
    setGlobalVolume = vi.fn();
  },
  OCTAVE_BAND_COUNT: 8,
}));

const owner = { runtime: "game", playerUuid: "a", playerRef: "#1" };
const said = () => announce.mock.calls.map(([text]) => text as string);
const flush = () => act(async () => { await Promise.resolve(); await Promise.resolve(); });
const lines = async (...texts: string[]) => {
  for (const text of texts) useOutputStore.getState().addMessage(text);
  await flush();
};
const channel = async (name: string, talker: string, ...texts: string[]) => {
  for (const text of texts) useChannelHistoryStore.getState().addChannelText({ channel: name, talker, text });
  await flush();
};
const alt = (key: string, init = {}) => act(async () => { fireEvent.keyDown(document, { key, altKey: true, ...init }); });
const nextFrame = () => act(() => new Promise<void>(resolve => { requestAnimationFrame(() => resolve()); }));

let channels: ReturnType<typeof useChannelHistory>;
const output = createRef<Output>();
function Page({ searching = false, close = () => {} }) {
  channels = useChannelHistory();
  return (
    <>
      <textarea id="command-input" defaultValue="draft" />
      <Output ref={output} client={{} as MudClient} focusInput={() => document.getElementById("command-input")?.focus()} />
      {searching && <HistoryDialog output={output.current} channels={channels} close={close} />}
    </>
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  writeText.mockReset().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.open = true; };
  HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.open = false; };
  const kept = new Map<string, string>();
  Object.defineProperty(window, "localStorage", {
    configurable: true,
    value: {
      getItem: (key: string) => kept.get(key) ?? null,
      setItem: (key: string, value: string) => { kept.set(key, value); },
      removeItem: (key: string) => { kept.delete(key); },
    },
  });
  useOutputStore.getState().reset();
  useChannelHistoryStore.getState().reset();
  useReviewStore.getState().reset();
  usePersonalDataStore.setState({ policyReady: true, visitor: false, owner, reconnectingOwner: undefined });
});

describe("copying what was read", () => {
  it("copies the channel message the first Alt+1 read when another comes before the second", async () => {
    render(<Page />);
    await channel("gossip", "Ann", "A");
    await alt("1", { code: "Digit1" });
    await channel("gossip", "Bob", "B");
    await alt("1", { code: "Digit1" });
    expect(writeText.mock.calls).toEqual([["A"]]);
    expect(said().at(-1)).toBe("Copied");
  });

  it("says so when the clipboard refuses", async () => {
    writeText.mockRejectedValue(new Error("no"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    render(<Page />);
    await channel("gossip", "Ann", "A");
    await alt("1", { code: "Digit1" });
    await alt("1", { code: "Digit1" });
    await lines("line");
    await act(() => output.current!.copyOutputLine(output.current!.reviewRecentOutputLine(1)!));
    expect(said().filter(text => text === "Could not copy")).toHaveLength(2);
  });

  it("does not copy or open another message once the selected one has been dropped", async () => {
    render(<Page />);
    await channel("gossip", "Ann", "first http://a.com");
    await alt("ArrowUp");
    await channel("gossip", "Bob", ...Array.from({ length: 1000 }, (_, i) => `later ${i}`));
    await alt(" ", { shiftKey: true });
    await alt("Enter");
    expect(writeText).not.toHaveBeenCalled();
    expect(said().slice(-2)).toEqual(["That line is no longer kept.", "That line is no longer kept."]);
    await alt("ArrowDown");
    expect(said().at(-1)).toMatch(/^That line is no longer kept\. Oldest kept: Bob\. later 0/);
  });
});

describe("pausing the automatic reading", () => {
  const speak = vi.fn();
  let client: MudClient;
  const receive = async (text: string) => {
    (client as unknown as { emitMessage(text: string): void }).emitMessage(text);
    await flush();
  };
  beforeEach(() => {
    vi.stubGlobal("SpeechSynthesisUtterance", class { constructor(public text: string) {} });
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: { speak, cancel: vi.fn(), getVoices: () => [] } });
    client = new MudClient("localhost", 1);
    vi.spyOn(client, "send").mockImplementation(() => {});
    return () => { client.shutdown(); vi.unstubAllGlobals(); };
  });

  it("keeps game lines quiet and counted, by either voice, and reads errors and the answer to a command", async () => {
    render(<Page />);
    toggleReading(client);
    await receive("a bird sings");
    expect(said()).toEqual(["Automatic reading paused"]);
    act(() => useOutputStore.getState().addError(new Error("trouble")));
    await flush();
    expect(said().at(-1)).toBe("Error: trouble");
    client.sendCommand("look");
    await receive("You see a lamp");
    expect(said().at(-1)).toBe("You see a lamp");

    const { speech } = usePreferences.getState();
    usePreferences.setState({ speech: { ...speech, autoreadMode: AutoreadMode.All } });
    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 5000);
    await receive("a bird sings again");
    expect(speak).not.toHaveBeenCalled();
    act(() => toggleReading(client));
    expect(said().at(-1)).toBe("Automatic reading resumed. 3 new lines.");
    await receive("and again");
    expect(speak).toHaveBeenCalledOnce();
    usePreferences.setState({ speech });
    vi.mocked(Date.now).mockRestore();
  });

  it("goes to the first unread line, then back to live, and leaves the draft", async () => {
    render(<Page />);
    await lines("heard");
    act(() => toggleReading(client));
    await lines("missed 1", "missed 2");
    await channel("gossip", "Ann", "psst");
    fireEvent.click(screen.getByRole("button", { name: "First unread, 2 new" }));
    expect(said().at(-1)).toBe("missed 1");
    expect(document.activeElement).toBe(output.current!.outputRef.current);
    fireEvent.click(screen.getByRole("button", { name: "Return to live" }));
    expect(said().at(-1)).toBe("Live. 2 new lines, 1 new channel message.");
    expect(document.activeElement).toHaveValue("draft");
    expect(screen.queryByRole("button", { name: /unread|live/ })).toBeNull();
    await lines("now");
    expect(said().at(-1)).toBe("now");
  });

  it("counts lines that come while an earlier one is under review", async () => {
    render(<Page />);
    await lines("one", "two");
    act(() => output.current!.goToLine(0));
    await lines("three");
    screen.getByRole("button", { name: "First unread, 1 new" });
    // Read normally again, so the next review starts a new count.
    act(() => document.getElementById("command-input")!.focus());
    await lines("four");
    act(() => output.current!.goToLine(0));
    await lines("five");
    fireEvent.click(screen.getByRole("button", { name: "First unread, 1 new" }));
    expect(said().at(-1)).toBe("five");
  });

  it("says how much was dropped, and offers the oldest kept", async () => {
    render(<Page />);
    act(() => toggleReading(client));
    await lines(...Array.from({ length: Output.MAX_OUTPUT_LENGTH + 5 }, (_, i) => `line ${i}`));
    await channel("gossip", "Ann", ...Array.from({ length: 1002 }, (_, i) => `message ${i}`));
    fireEvent.click(screen.getByRole("button", { name: /^First unread/ }));
    expect(said().at(-1)).toBe("5 earlier unread lines are no longer kept. Oldest kept: line 5");
    act(() => channels.goToFirstUnread());
    expect(said().at(-1)).toMatch(/^2 earlier unread messages are no longer kept\. Oldest kept: Ann\. message 2/);
    act(() => { output.current!.clearLog(); channels.clearAllBuffers(); });
    expect(screen.queryByRole("button", { name: /^First unread/ })).toBeNull();
    expect(useReviewStore.getState().messages).toBeUndefined();
  }, 30_000);
});

describe("searching history", () => {
  const open = async () => {
    const close = vi.fn();
    const view = render(<Page />);
    await lines("The lamp is lit", "A bird sings", "The lamp goes out");
    await channel("gossip", "Ann", "lamp for sale");
    await channel("ooc", "Bob", "what lamp");
    document.getElementById("command-input")!.focus();
    view.rerender(<Page searching close={close} />);
    const find = screen.getByRole("combobox", { name: "Find" });
    return { close, find, view };
  };
  const type = (find: HTMLElement, value: string) => fireEvent.input(find, { target: { value } });
  const matches = () => within(screen.getByRole("listbox", { name: "Matches" }));
  const selected = () => matches().getByRole("option", { selected: true }).textContent;

  it("moves between matches, newest first, and goes to one", async () => {
    const { close, find } = await open();
    type(find, "LAMP");
    screen.getByText("2 matches");
    expect(selected()).toBe("The lamp goes out");
    fireEvent.keyDown(find, { key: "ArrowUp" });
    expect(selected()).toBe("The lamp is lit");
    // More arriving does not move the match.
    await lines("Another lamp");
    expect(selected()).toBe("The lamp is lit");
    fireEvent.keyDown(find, { key: "Enter" });
    expect(close).toHaveBeenCalledOnce();
    await nextFrame();
    expect(said().at(-1)).toBe("The lamp is lit");
    expect(document.getElementById("command-input")).toHaveValue("draft");
  });

  it("filters channels by speaker, and selects the message it goes to", async () => {
    const { find } = await open();
    fireEvent.change(screen.getByLabelText("Where"), { target: { value: "all" } });
    type(find, "lamp");
    screen.getByText("2 matches");
    fireEvent.change(screen.getByLabelText("Speaker"), { target: { value: "Ann" } });
    expect(selected()).toBe("Ann. lamp for sale");
    fireEvent.keyDown(find, { key: "Enter" });
    await nextFrame();
    expect(said().at(-1)).toMatch(/^Ann\. lamp for sale/);
    await alt(" ", { shiftKey: true });
    expect(writeText).toHaveBeenCalledWith("lamp for sale");
  });

  it("bookmarks lines and messages, and keeps the bookmark when saved", async () => {
    const { find, view } = await open();
    type(find, "bird");
    fireEvent.click(screen.getByRole("button", { name: "Bookmark" }));
    screen.getByRole("button", { name: "Remove bookmark" });
    type(find, "");
    fireEvent.click(screen.getByLabelText("Bookmarks only"));
    expect(matches().getAllByRole("option").map(option => option.textContent)).toEqual(["Bookmarked. A bird sings"]);
    fireEvent.change(screen.getByLabelText("Where"), { target: { value: "gossip" } });
    screen.getByText("No matches");
    fireEvent.click(screen.getByLabelText("Bookmarks only"));
    fireEvent.click(screen.getByRole("button", { name: "Bookmark" }));
    expect(channels.buffers.get("all")!.messages.map(message => !!message.bookmarked)).toEqual([true, false]);
    view.unmount();
    render(<Page searching />);
    expect(output.current!.history().filter(line => line.bookmarked).map(line => line.text)).toEqual(["A bird sings"]);
    expect(channels.buffers.get("gossip")!.messages[0].bookmarked).toBe(true);
  });
});

it("keeps each player's channel history, and their pause, to themselves", async () => {
  const other = { ...owner, playerUuid: "b", playerRef: "#2" };
  const all = () => channels.buffers.get("all")!.messages.map(message => message.message);
  localStorage.setItem("channelHistory", JSON.stringify({ version: 1, data: { buffers: { all: { messages: [{ id: 1, message: "whose?", timestamp: 1 }] } }, timestampsEnabled: false } }));
  render(<Page />);
  expect(all()).toEqual([]);
  await channel("gossip", "Ann", "for a");
  act(() => toggleReading({ cancelSpeech: () => {} }));
  act(() => usePersonalDataStore.getState().clearForConnect());
  expect(all()).toEqual(["for a"]);
  act(() => usePersonalDataStore.getState().confirm(other));
  expect(all()).toEqual([]);
  expect(channels.bufferOrder).toEqual(["all"]);
  expect(useReviewStore.getState().paused).toBe(false);
  await channel("gossip", "Bob", "for b");
  act(() => usePersonalDataStore.getState().confirm(owner));
  expect(all()).toEqual(["for a"]);
  expect(localStorage.getItem(personalStorageKey("channels", other)!)).toContain("for b");
  act(() => usePersonalDataStore.getState().clear());
  expect(all()).toEqual([]);
  // What comes before the sign-in is the new player's. The old timestamps setting still holds.
  await channel("gossip", "Cy", "early");
  act(() => usePersonalDataStore.getState().confirm(other));
  expect(all()).toEqual(["for b", "early"]);
  act(() => channels.goToMessage("all", channels.buffers.get("all")!.messages[1]));
  expect(said().at(-1)).toBe("Cy. early");
});
