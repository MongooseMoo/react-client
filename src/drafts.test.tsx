import { act, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import MudClient, { type SendOutcome } from "./client";
import CommandInput from "./components/input";
import { finishInInput, returnToDraft, setDraftAside } from "./inputFocus";
import { performItemAction } from "./itemActions";
import { emptyMap, recordRoom } from "./map/mapGraph";
import { startWalk, walkArrived } from "./map/walker";
import { useInputStore } from "./stores/inputStore";
import { useKeystrokesStore } from "./stores/keystrokesStore";
import { useMapStore } from "./stores/mapStore";
import { usePersonalDataStore } from "./stores/personalDataStore";

const { announce } = vi.hoisted(() => ({ announce: vi.fn() }));
vi.mock("@react-aria/live-announcer", () => ({ announce }));
vi.mock("cacophony", () => ({
  Cacophony: class {
    muted = false;
    setGlobalVolume = vi.fn();
  },
  OCTAVE_BAND_COUNT: 8,
}));

const owner = { runtime: "game", playerUuid: "one", playerRef: "#1" };
const input = () => useInputStore.getState();

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  input().clear();
  useKeystrokesStore.setState({ resumeOnSend: false, keysMode: false, interacting: false });
  usePersonalDataStore.setState({ owner, visitor: false, policyReady: true });
});

describe("Autosay", () => {
  const sent: string[] = [];
  let client: MudClient;
  beforeEach(() => {
    sent.length = 0;
    client = new MudClient("localhost", 1);
    vi.spyOn(client, "send").mockImplementation(data => { sent.push(data.trim()); });
    client.autosay = true;
    return () => client.shutdown();
  });

  it("says what is typed, but not after an escape prefix or before signing in", () => {
    for (const text of ["hello", "-Xavier hi", "'quoted"]) client.sendInput(text);
    usePersonalDataStore.setState({ owner: undefined });
    client.sendInput("connect me secret");
    expect(sent).toEqual(["say hello", "-Xavier hi", "'quoted", "connect me secret"]);
  });

  it("leaves both steps of a walk and an item action as they are", () => {
    let map = recordRoom(emptyMap(), { num: 1, name: "One", area: "A", exits: { s: 2 } });
    map = recordRoom(map, { num: 2, name: "Two", area: "A", exits: { s: 3 } });
    map = recordRoom(map, { num: 3, name: "Three", area: "A", exits: {} });
    useMapStore.setState({ map, currentRoomId: 1, walk: null });
    startWalk(client, 3);
    expect(sent).toEqual(["s"]);
    walkArrived(client, 2);
    expect(sent).toEqual(["s", "s"]);
    performItemAction(client, { verb: "take", label: "Take", description: "Take lamp", command: "take #5" });
    expect(sent.at(-1)).toBe("take #5");
  });
});

describe("the command box", () => {
  const onSend = vi.fn<(text: string) => SendOutcome | Promise<SendOutcome>>();
  let field: HTMLTextAreaElement;
  const type = (value: string, start = value.length, end = start) => {
    fireEvent.input(field, { target: { value } });
    field.setSelectionRange(start, end, "backward");
  };
  const press = (key: string, init = {}) => fireEvent.keyDown(field, { key, ...init });
  const begin = () => act(() => finishInInput("put  in #5", 4));

  beforeEach(() => {
    onSend.mockReset().mockReturnValue("sent");
    const ref = createRef<HTMLTextAreaElement>();
    render(<CommandInput onSend={onSend} inputRef={ref} />);
    field = ref.current!;
    field.focus();
  });

  it.each(["Escape", "Enter"])("brings a multiline draft and its selection back after an action ends with %s", key => {
    type("first line\nsecond", 3, 8);
    begin();
    expect([field.value, field.selectionStart]).toEqual(["put  in #5", 4]);
    press(key);
    expect([field.value, field.selectionStart, field.selectionEnd]).toEqual(["first line\nsecond", 3, 8]);
    expect(onSend.mock.calls).toEqual(key === "Enter" ? [["put  in #5"]] : []);
  });

  it("keeps the draft when one action replaces another", () => {
    type("mine");
    begin();
    act(() => finishInInput("page Xavier "));
    press("Escape");
    expect(field.value).toBe("mine");
    expect(input().aside).toEqual([]);
  });

  it("sets a draft aside and swaps back to it", () => {
    type("one", 1);
    act(() => { expect(setDraftAside()).toBe(true); });
    expect(field.value).toBe("");
    type("two");
    act(() => { returnToDraft(); });
    expect([field.value, field.selectionStart]).toEqual(["one", 1]);
    act(() => { returnToDraft(); });
    expect(field.value).toBe("two");
    expect(input().aside.map(({ text }) => text)).toEqual(["one"]);
    type("");
    act(() => { returnToDraft(); expect(returnToDraft()).toBe(false); });
    expect(field.value).toBe("one");
  });

  it("keeps a refused command, and does not send it again for a held Enter", () => {
    onSend.mockReturnValue("refused");
    type("look");
    press("Enter");
    press("Enter", { repeat: true });
    expect(field.value).toBe("look");
    expect(onSend).toHaveBeenCalledTimes(1);
    fireEvent.keyUp(field, { key: "Enter" });
    onSend.mockReturnValue("sent");
    press("Enter");
    expect([onSend.mock.calls.length, field.value]).toEqual([2, ""]);
  });

  describe("when the answer comes late", () => {
    let answer: (outcome: SendOutcome) => Promise<void>;
    beforeEach(() => {
      onSend.mockImplementation(() => new Promise(resolve => {
        answer = outcome => act(async () => { resolve(outcome); await Promise.resolve(); });
      }));
      type("look");
      press("Enter");
      expect(field.value).toBe("");
    });

    it("gives a refused command back", async () => {
      await answer("refused");
      expect(field.value).toBe("look");
    });

    it("sets it aside when something else is being typed", async () => {
      type("newer");
      await answer("refused");
      expect(field.value).toBe("newer");
      expect(announce).toHaveBeenCalledWith("Not sent, and set aside: look", "polite");
      act(() => { returnToDraft(); });
      expect(field.value).toBe("look");
      expect(onSend).toHaveBeenCalledTimes(1);
    });

    it.each(["sent", "uncertain"] as const)("puts nothing back when it was %s, and has it in the history", async outcome => {
      await answer(outcome);
      expect([field.value, input().aside]).toEqual(["", []]);
      press("ArrowUp");
      expect(field.value).toBe("look");
    });

    it("gives nothing to another player", async () => {
      act(() => usePersonalDataStore.setState({ owner: { ...owner, playerUuid: "two" } }));
      await answer("refused");
      expect([field.value, input().aside]).toEqual(["", []]);
    });
  });

  it("drops drafts set aside when the player signs out", () => {
    type("private");
    act(() => { setDraftAside(); });
    act(() => usePersonalDataStore.getState().clear());
    expect(input().aside).toEqual([]);
    expect(screen.getByRole("textbox")).toHaveValue("");
  });
});
