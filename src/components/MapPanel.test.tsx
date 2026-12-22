import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const announce = vi.hoisted(() => vi.fn());
vi.mock("@react-aria/live-announcer", () => ({ announce }));

import type MudClient from "../client";
import { emptyMap, recordRoom } from "../map/mapGraph";
import { sampleLayout } from "../map/roomLayout.fixture";
import { useMapStore } from "../stores/mapStore";
import { useRoomStore } from "../stores/roomStore";
import MapPanel from "./MapPanel";

function knownMap() {
  let map = emptyMap();
  map = recordRoom(map, { num: 1, name: "Square", area: "Town", environment: "outdoors", exits: { n: 2, e: 7 } });
  map = recordRoom(map, { num: 2, name: "Lane", area: "Town", exits: { s: 1, u: 3 } });
  map = recordRoom(map, { num: 3, name: "Loft", area: "Mill", exits: { d: 2 } });
  return map;
}

describe("MapPanel", () => {
  let client: { sendCommand: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    announce.mockClear();
    client = { sendCommand: vi.fn() };
    useMapStore.setState({ owner: "", map: knownMap(), currentRoomId: 1, walk: null, trail: [3, 2, 1] });
  });

  const renderPanel = () => render(<MapPanel client={client as unknown as MudClient} />);

  it("says where you are and where each exit leads, in words", () => {
    renderPanel();
    expect(screen.getByText("Square, Town (outdoors)")).toBeTruthy();
    const exits = within(screen.getByRole("list", { name: "Exits" })).getAllByRole("listitem");
    expect(exits.map((item) => item.textContent)).toEqual(["north to Lane", "east not visited"]);
    fireEvent.click(screen.getByRole("button", { name: "north" }));
    expect(client.sendCommand).toHaveBeenCalledWith("n");
  });

  it("walks to a chosen visited room", () => {
    renderPanel();
    const select = screen.getByLabelText("Visited room") as HTMLSelectElement;
    const options = [...select.options].map((option) => option.textContent);
    expect(options).toEqual(["Choose a room (3 visited)", "Lane", "Square", "Loft"]);
    fireEvent.change(select, { target: { value: "3" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(client.sendCommand).toHaveBeenCalledWith("n");
    expect(announce).toHaveBeenCalledWith("Walking to Loft, 2 steps.", "polite");
    expect(screen.getByText("Walking to Loft, 2 steps left.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Go" })).toHaveProperty("disabled", true);
    fireEvent.click(screen.getByRole("button", { name: "Stop" }));
    expect(useMapStore.getState().walk).toBeNull();
  });

  const steps = () => within(screen.getByRole("list", { name: "Steps" })).getAllByRole("listitem").map((item) => item.textContent);
  const press = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  const type = (label: string | RegExp, value: string) => fireEvent.input(screen.getByLabelText(label), { target: { value } });

  it("finds a room by area, previews the way without sending anything, then guides", () => {
    renderPanel();
    type("Find a room or area", "mill");
    screen.getByText("1 room matches, Loft first.");
    press("Preview route");
    expect(steps()).toEqual(["north to Lane", "up to Loft"]);
    expect(announce).toHaveBeenLastCalledWith("2 steps to Loft: north to Lane, up to Loft", "polite");
    press("Guide me");
    screen.getByText("Guiding you to Loft, 2 steps left. Go north to Lane.");
    expect(client.sendCommand).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: "Guide me" })).toBeNull();
    press("Stop");
    press("Walk this route");
    expect(client.sendCommand.mock.calls).toEqual([["n"]]);
  });

  it("tells rooms with one name apart", () => {
    useMapStore.setState({ map: recordRoom(knownMap(), { num: 8, name: "Loft", area: "Barn", exits: {} }) });
    renderPanel();
    type("Find a room or area", "loft");
    const select = screen.getByLabelText("Visited room") as HTMLSelectElement;
    expect([...select.querySelectorAll("optgroup")].map((group) => [group.label, group.textContent])).toEqual([
      ["Barn", "Loft (8)"], ["Mill", "Loft (3)"]]);
    press("Preview route");
    expect(announce).toHaveBeenLastCalledWith("No known way to Loft.", "polite");
  });

  it("saves, finds, renames and removes landmarks", () => {
    renderPanel();
    type("Name for Square", "home");
    press("Save landmark");
    const list = () => within(screen.getByRole("list", { name: "Your landmarks" })).getAllByRole("listitem").map((item) => item.textContent);
    expect(list()[0]).toContain("home: Square, Town");
    type("Find a room or area", "home");
    screen.getByText("1 room matches, Square, your home first.");
    press("Rename home");
    expect(document.activeElement).toBe(screen.getByLabelText("Name for Square"));
    type("Name for Square", "base");
    press("Save landmark");
    expect(useMapStore.getState().map.landmarks).toEqual({ 1: "base" });
    press("Remove base");
    expect(screen.queryByRole("list", { name: "Your landmarks" })).toBeNull();
  });

  it("previews the way back, and says where it stops and that another route is known", () => {
    // From Loft the player came down to Lane, then by a one-way exit to the Yard, which leads out to the Square.
    let map = recordRoom(knownMap(), { num: 4, name: "Yard", area: "Town", exits: { out: 1 } });
    map = recordRoom(map, { num: 2, name: "Lane", area: "Town", exits: { s: 1, u: 3, w: 4 } });
    useMapStore.setState({ map, currentRoomId: 4, trail: [3, 2, 4] });
    renderPanel();
    const back = screen.getByLabelText("Back to") as HTMLSelectElement;
    expect([...back.options].map((option) => option.textContent)).toEqual(["Lane, 1 room back", "Loft, 2 rooms back"]);
    fireEvent.change(back, { target: { value: "2" } });
    press("Preview way back");
    screen.getByRole("heading", { name: "No known way back from here" });
    screen.getByText("Going back stops at Yard: no known exit from there leads to Lane. There is another known route to Loft.");
    expect(screen.queryByRole("button", { name: "Guide me" })).toBeNull();
    press("Preview the other route");
    expect(steps()).toEqual(["out to Square", "north to Lane", "up to Loft"]);
    expect(client.sendCommand).not.toHaveBeenCalled();
  });

  it("leads to the last known room before an exit not tried, and leaves the exit to the player", () => {
    useMapStore.setState({ currentRoomId: 3 });
    renderPanel();
    const list = within(screen.getByRole("list", { name: "Nearest unexplored exits" }));
    expect(list.getAllByRole("listitem").map((item) => item.textContent)).toEqual(["Square, 2 steps: east Preview"]);
    press("Preview route to Square");
    expect(steps()).toEqual(["down to Lane", "south to Square"]);
    screen.getByText("Square is the last room you know. Not visited from there: east.");
  });

  it("draws the area as one labelled image", () => {
    renderPanel();
    const picture = screen.getByRole("img");
    expect(picture.getAttribute("aria-label")).toBe(
      "Map of Town: 2 known rooms on this level. You are in Square.");
    expect(picture.querySelectorAll("rect")).toHaveLength(2);
    expect(picture.querySelector(".map-room-current title")?.textContent).toBe("Square (exits: north, east)");
  });

  it("holds no picture but the area's, even in a spatial room: the room's inside is the Room tab's", () => {
    useRoomStore.getState().reset();
    useRoomStore.getState().setRoomLayout({ ...sampleLayout(), num: 1 });
    renderPanel();
    expect(screen.getAllByRole("heading").map((heading) => heading.textContent)).toEqual([
      "Map", "Here", "Go to", "Go back", "Landmarks", "Nearest unexplored exits", "Picture"]);
    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(screen.queryByRole("radio")).toBeNull();
    useRoomStore.getState().reset();
  });

  it("asks you to walk when no room is known yet", () => {
    useMapStore.setState({ map: emptyMap(), currentRoomId: null });
    renderPanel();
    expect(screen.getByText("No room yet. The map fills in as you walk.")).toBeTruthy();
  });
});
