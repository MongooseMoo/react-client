import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import MudClient from "../client";
import { mongooseToWebAudioVector } from "../audio/mongooseCoordinates";
import { useOutputStore } from "../stores/outputStore";
import { usePersonalDataStore } from "../stores/personalDataStore";
import { useRoomStore } from "../stores/roomStore";
import { useSessionStore } from "../stores/sessionStore";
import { useSpatialStore } from "../stores/spatialStore";
import { KEPT_MS, Recording } from "./Recording";
import { Replay } from "./Replay";

vi.mock("cacophony", () => ({
  Cacophony: class {
    muted = false;
    setGlobalVolume = vi.fn();
  },
  OCTAVE_BAND_COUNT: 8,
}));

function fakeMedia() {
  const done = () => vi.fn(() => Promise.resolve());
  return {
    play: done(), load: done(), setChain: done(), pauseAllSounds: done(), resumeAllSounds: done(),
    update: vi.fn(), stop: vi.fn(), stopAllSounds: vi.fn(), sceneChanged: vi.fn(), reset: vi.fn(), shutdown: vi.fn(),
    setListenerPosition: vi.fn(), setListenerOrientation: vi.fn(), syncAmbisonicRendererYaw: vi.fn(),
    diagnostics: { record: vi.fn() },
    cacophony: { dispose: vi.fn(), context: { close: done() } },
  };
}

const scene = (roomId: string) => JSON.stringify({
  roomId, listenerId: "#1", listenerPosition: [0, 0, 1.6], listenerOrientation: { forward: [0, 1, 0], up: [0, 0, 1] },
  entities: [{ id: "#1", position: [0, 0, 0] }, { id: "#2", name: "Xavier", position: [-3, 2, 0] }], emitters: [],
});

describe("Replay", () => {
  let recording: Recording;
  let media: ReturnType<typeof fakeMedia>;
  let heard: string[];
  let changed: ReturnType<typeof vi.fn>;
  let replay: Replay;

  const start = (ms = KEPT_MS) => {
    replay = new Replay(recording.last(ms), line => heard.push(`${Math.round(replay.position)} ${line}`), changed, media as never);
    return replay;
  };
  const played = () => (media.play.mock.calls as unknown[][]).map(([{ name }]: any) => name);

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance"] });
    recording = new Recording();
    media = fakeMedia();
    heard = [];
    changed = vi.fn();
    recording.message("Client.Spatial.Scene", scene("room-a"));
    recording.message("Client.Media.Play", '{"name":"rain.ogg","key":"rain","loops":-1}');
    vi.advanceTimersByTime(1000);
    recording.text("Xavier walks past.");
    recording.message("Client.Media.Play", '{"name":"step.ogg","key":"step","is3d":true,"position":[-3,2,0]}');
    vi.advanceTimersByTime(2000);
    recording.message("Client.Spatial.EntityEnter", '{"entity":{"id":"#3","name":"Adrick","position":[1,1,0]}}');
    recording.text("The door closes.");
    recording.message("Client.Media.Play", '{"name":"door.ogg","key":"door"}');
    vi.advanceTimersByTime(1000);
  });
  afterEach(() => {
    replay?.stop();
    vi.useRealTimers();
  });

  it("gives text, placed sounds and movement in their own order and time", () => {
    start().play();
    expect(played()).toEqual(["rain.ogg"]);
    vi.advanceTimersByTime(1000);
    expect(heard).toEqual(["1000 Xavier walks past."]);
    expect(media.play).toHaveBeenLastCalledWith(expect.objectContaining({ name: "step.ogg", position: mongooseToWebAudioVector([-3, 2, 0]) }));
    expect(Object.keys(replay.scene.getState().spatialEntities)).toEqual(["#1", "#2"]);
    vi.advanceTimersByTime(2000);
    expect(heard).toEqual(["1000 Xavier walks past.", "3000 The door closes."]);
    expect(replay.scene.getState().spatialEntities["#3"].name).toBe("Adrick");
    expect(replay.ended).toBe(false);
    vi.advanceTimersByTime(1000);
    expect([replay.ended, replay.playing]).toEqual([true, false]);
  });

  it("starts part-way with the scene and the rain already there, without the text before it", () => {
    start(2000).play();
    expect(played()).toEqual(["rain.ogg"]);
    expect(replay.scene.getState().spatialEntities["#2"].name).toBe("Xavier");
    vi.advanceTimersByTime(2000);
    expect(heard).toEqual(["1000 The door closes."]);
  });

  it("holds still while paused, and goes on from there", () => {
    start().play();
    vi.advanceTimersByTime(500);
    replay.pause();
    expect(media.pauseAllSounds).toHaveBeenCalled();
    vi.advanceTimersByTime(60_000);
    expect([replay.position, heard]).toEqual([500, []]);
    replay.play();
    vi.advanceTimersByTime(500);
    expect(heard).toEqual(["1000 Xavier walks past."]);
  });

  it("skips forward and back, with everything where it was at that moment", () => {
    start().play();
    replay.skip(3500);
    expect(heard).toEqual([]);
    expect(replay.lines).toEqual(["Xavier walks past.", "The door closes."]);
    expect(replay.scene.getState().spatialEntities["#3"]).toBeDefined();
    replay.skip(-3000);
    expect([replay.position, replay.lines]).toEqual([500, []]);
    expect(replay.scene.getState().spatialEntities["#3"]).toBeUndefined();
    vi.advanceTimersByTime(500);
    expect(heard).toEqual(["1000 Xavier walks past."]);
    replay.skip(60_000);
    expect([replay.position, replay.ended]).toEqual([4000, true]);
    replay.skip(-60_000);
    expect([replay.position, replay.ended]).toEqual([0, false]);
  });

  it("changes nothing the live game shows, and lets its sound engine go", () => {
    const stores = [useSpatialStore, useSessionStore, useRoomStore, useOutputStore];
    const before = stores.map(store => store.getState());
    start().play();
    vi.advanceTimersByTime(4000);
    replay.stop();
    expect(stores.map((store, i) => store.getState() === before[i])).toEqual([true, true, true, true]);
    expect(media.shutdown).toHaveBeenCalled();
    expect(media.cacophony.context.close).toHaveBeenCalled();
    replay.play();
    expect(replay.playing).toBe(false);
  });

  it("goes past a message the live game refused too", () => {
    recording.message("Client.Media.Play", '{"type":"sound"}');
    recording.message("Client.Spatial.Scene", "not json");
    recording.text("after");
    vi.advanceTimersByTime(10);
    start().play();
    vi.advanceTimersByTime(5000);
    expect(heard.at(-1)).toBe("4000 after");
  });
});

describe("what the client records", () => {
  const owner = { runtime: "live", playerUuid: "one", playerRef: "#1" };
  const personal = () => usePersonalDataStore.getState();
  let client: MudClient;
  const line = (text: string) => (client as unknown as { emitMessage(text: string): void }).emitMessage(text);
  const kept = () => client.recording.last(KEPT_MS).frames.map(({ data }) => data);

  beforeEach(() => {
    usePersonalDataStore.setState({ owner: undefined, reconnectingOwner: undefined, visitor: false, policyReady: true });
    client = new MudClient("localhost", 1);
  });
  afterEach(() => {
    client.shutdown();
    usePersonalDataStore.setState({ owner: undefined, reconnectingOwner: undefined, visitor: false, policyReady: false });
  });

  it("is nothing before a player signs in, and never what is typed", () => {
    line("Welcome. Type connect name password.");
    personal().confirm(owner);
    vi.spyOn(client, "send").mockImplementation(() => {});
    client.sendCommand("look");
    line("The Parlor");
    expect(kept()).toEqual(["The Parlor"]);
  });

  it("goes when they sign out, when someone else signs in and when the visitor changes, but not on a reconnect", () => {
    const fill = () => { line("mine"); expect(kept()).toContain("mine"); };
    personal().confirm(owner);
    fill();
    personal().clearForConnect();
    expect(kept()).toEqual(["mine"]);
    personal().confirm(owner);
    expect(kept()).toEqual(["mine"]);
    personal().clearForConnect();
    personal().confirm({ ...owner, playerUuid: "two" });
    expect(kept()).toEqual([]);
    fill();
    personal().clear();
    expect(kept()).toEqual([]);
    personal().confirm(owner);
    fill();
    personal().setVisitor(true);
    expect(kept()).toEqual([]);
  });
});
