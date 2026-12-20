import { act, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { beforeEach, expect, it, vi } from "vitest";
import type MudClient from "../client";
import type { Item } from "../gmcp/Char/Items";
import { useConnectionStore } from "../stores/connectionStore";
import { useHelpStore } from "../stores/helpStore";
import { useInputStore } from "../stores/inputStore";
import { useItemsStore } from "../stores/itemsStore";
import { usePersonalDataStore } from "../stores/personalDataStore";
import { useRoomStore } from "../stores/roomStore";
import CommandInput from "./input";

const chest: Item = { id: "#2201", name: "sea chest", verbs: [["p*ut/in*sert", "<anything>", "in", "#2201"]] };
const key = { id: "#2", name: "brass key" };
const sendGet = vi.fn();
const send = vi.fn();
const client = { gmcp: { require: () => ({ sendGet }) } } as unknown as MudClient;
let field: HTMLTextAreaElement;
const draft = (value: string, start = value.length, end = start) => {
  fireEvent.input(field, { target: { value } });
  field.setSelectionRange(start, end, "backward");
};
const press = (key: string, ctrlKey = false, target: HTMLElement = field) =>
  fireEvent.keyDown(target, { key, ctrlKey });

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  useInputStore.getState().clear();
  useInputStore.getState().setVisibleCommands(["look"]);
  useItemsStore.getState().reset();
  useItemsStore.getState().setLocationItems("inv", [key]);
  useItemsStore.getState().setLocationItems("room", [chest]);
  useRoomStore.getState().reset();
  useConnectionStore.getState().setSessionReady(true);
  useHelpStore.getState().reset();
  usePersonalDataStore.setState({ owner: { runtime: "game", playerUuid: "one", playerRef: "#1" }, visitor: false, policyReady: true });
  const ref = createRef<HTMLTextAreaElement>();
  render(<CommandInput onSend={send} inputRef={ref} client={client} />);
  field = ref.current!;
  field.focus();
});

it("fills the hole in an item action and restores a backwards selection on Escape", () => {
  draft("put  in #2201", 4);
  expect(press("Tab")).toBe(false);
  expect(field).toHaveValue('put "brass key" in #2201');
  expect(field.selectionStart).toBe(15);
  expect(screen.getByRole("status")).toHaveTextContent(/brass key.*carried.*1 of/i);
  press("Escape");
  expect(field).toHaveValue("put  in #2201");
  expect(field.selectionStart).toBe(4);
  draft('put "br k" in here', 7, 9);
  press("Tab");
  expect(field).toHaveValue('put "brass key" in here');
  press("Escape");
  expect(field).toHaveValue('put "br k" in here');
  expect([field.selectionStart, field.selectionEnd, field.selectionDirection]).toEqual([7, 9, "backward"]);
});

it("completes aliases, fixed words after unrestricted text and only matching destinations", () => {
  useItemsStore.getState().addItem("room", { id: "#3", name: "seat" });
  draft("-ins");
  press("Tab");
  expect(field).toHaveValue("-insert");
  draft("-insert a strange parcel ");
  press("Tab");
  expect(field).toHaveValue("-insert a strange parcel in");
  draft('put "brass key" in ');
  press("Tab");
  expect(field).toHaveValue('put "brass key" in "sea chest"');
  expect(screen.getByRole("status")).toHaveTextContent("1 of 1");
  useItemsStore.getState().removeItem("room", chest);
  expect(press("Tab")).toBe(true);
  expect(field).toHaveValue('put "brass key" in ');
  draft("put anything I please in there");
  press("Enter");
  expect(send).toHaveBeenCalledWith("put anything I please in there");
});

it("matches a partially typed multiword argument without eating preceding text", () => {
  draft("put brass k in #2201", 11);
  press("Tab");
  expect(field).toHaveValue('put "brass key" in #2201');
  draft("put a letter in sea ch");
  press("Tab");
  expect(field).toHaveValue('put a letter in "sea chest"');
  draft('put "brass k" in #2201', 12);
  press("Tab");
  expect(field).toHaveValue('put "brass key" in #2201');
});

it("cycles distinct targets by id and drops a removed candidate", () => {
  useItemsStore.getState().addItem("room", { id: "#9", name: key.name });
  draft("look br");
  press("Tab");
  expect(field).toHaveValue("look #2");
  expect(screen.getByRole("status")).toHaveTextContent(/carried.*#2.*1 of 2/i);
  press("Tab");
  expect(field).toHaveValue("look #9");
  expect(screen.getByRole("status")).toHaveTextContent(/room.*#9.*2 of 2/i);
  useItemsStore.getState().removeItem("room", { id: "#9", name: key.name });
  press("Tab");
  expect(field).toHaveValue('look "brass key"');
  press("Escape");
  expect(field).toHaveValue("look br");
});

it("keeps punctuation, quotes, player surname matching, exits and suffixes", () => {
  useRoomStore.setState({ roomInfo: { num: 1, exits: { north: 5 } }, roomPlayers: [{ name: "Ada", fullname: "Ada North" }] });
  draft('tell -"Nor" hello', 10);
  press("Tab");
  expect(field).toHaveValue('tell -"Ada" hello');
  draft("go no");
  press("Tab");
  expect(field).toHaveValue("go north");
  draft("zzzz");
  expect(press("Tab")).toBe(true);
});

it.each(["ambiguous", "none", "ok"] as const)("returns from %s verb help with selection intact", (status) => {
  draft("-put keys in box", 5, 9);
  press("F1", true);
  expect(sendGet).toHaveBeenCalledWith({ topic: "put" });
  const arrive = (query: string) => act(() => useHelpStore.getState().show({
    topic: "", query, status, db: "game", audience: "player", lines: ["Response for " + query],
    choices: status === "ambiguous" ? ["put away"] : [],
  }));
  arrive("unrelated");
  expect(screen.queryByText("Response for unrelated")).toBeNull();
  arrive("put");
  expect(screen.getByText("Response for put")).toBeVisible();
  if (status === "ambiguous") {
    fireEvent.click(screen.getByRole("button", { name: "put away" }));
    expect(sendGet).toHaveBeenLastCalledWith({ topic: "put away" });
    arrive("put away");
    expect(screen.getByText("Response for put away")).toBeVisible();
  }
  fireEvent.click(screen.getByRole("button", { name: /return to command/i }));
  expect(field).toHaveFocus();
  expect(field).toHaveValue("-put keys in box");
  expect([field.selectionStart, field.selectionEnd]).toEqual([5, 9]);
  expect(send).not.toHaveBeenCalled();
});

it("searches newest first, steps both ways, cancels and accepts only for editing", () => {
  for (const line of ["put coin in chest now", "open Chest lid", "look"]) {
    draft(line);
    press("Enter");
  }
  send.mockClear();
  draft("unfinished", 2, 6);
  press("r", true);
  const search = screen.getByRole("textbox", { name: "Search command history" });
  expect(search).toHaveFocus();
  fireEvent.input(search, { target: { value: "CHEST" } });
  expect(screen.getByText(/open Chest lid/)).toBeVisible();
  press("r", true, search);
  expect(screen.getByText(/put coin in chest now/)).toBeVisible();
  press("ArrowDown", false, search);
  expect(screen.getByText(/open Chest lid/)).toBeVisible();
  fireEvent.input(search, { target: { value: "xyz" } });
  press("Enter", false, search);
  expect(search).toHaveFocus();
  press("Escape", false, search);
  expect(field).toHaveFocus();
  expect(field).toHaveValue("unfinished");
  expect([field.selectionStart, field.selectionEnd]).toEqual([2, 6]);
  press("r", true);
  const again = screen.getByRole("textbox", { name: "Search command history" });
  fireEvent.input(again, { target: { value: "chest" } });
  press("ArrowUp", false, again);
  press("Enter", false, again);
  expect(field).toHaveFocus();
  expect(field).toHaveValue("put coin in chest now");
  expect(field.selectionStart).toBe(field.value.length);
  fireEvent.keyDown(field, { key: "Enter", repeat: true });
  expect(send).not.toHaveBeenCalled();
  draft("op");
  press("ArrowUp");
  expect(field).toHaveValue("open Chest lid");
  press("ArrowDown");
  expect(field).toHaveValue("op");
});

it("drops search and the old draft on a character change", () => {
  draft("private");
  press("Enter");
  draft("another draft");
  press("r", true);
  expect(screen.getByText(/private/)).toBeVisible();
  act(() => usePersonalDataStore.getState().confirm({ runtime: "game", playerUuid: "two", playerRef: "#2" }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(field).toHaveValue("");
  press("r", true);
  expect(screen.queryByText(/private/)).toBeNull();
});
