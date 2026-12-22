import { beforeEach, describe, expect, it } from "vitest";
import { type Frame, KEPT_CHARACTERS, KEPT_MS, Recording, stateAfter } from "./Recording";

const frame = (name: string, payload: unknown): Frame => ({ at: 0, name, data: JSON.stringify(payload) });
const names = (frames: Frame[]) => frames.map(({ name, data }) => [name.split(".").pop(), JSON.parse(data)]);

describe("the state some frames lead to", () => {
  it("is the last scene with everyone as they last stood", () => {
    expect(names(stateAfter([
      frame("Client.Spatial.Scene", { roomId: "old" }),
      frame("Client.Spatial.EntityMove", { entityId: "#1", position: [9, 9, 0] }),
      frame("Client.Spatial.Scene", { roomId: "new" }),
      frame("Client.Spatial.EntityEnter", { entity: { id: "#2" } }),
      frame("Client.Spatial.EntityMove", { entityId: "#2", position: [1, 0, 0] }),
      frame("Client.Spatial.EntityMove", { entityId: "#2", position: [2, 0, 0] }),
      frame("Client.Spatial.EntityEnter", { entity: { id: "#3" } }),
      frame("Client.Spatial.EntityLeave", { entityId: "#3" }),
      frame("Client.Spatial.ListenerPosition", { position: [0, 1, 0] }),
      frame("Client.Spatial.ListenerPosition", { position: [0, 2, 0] }),
    ]))).toEqual([
      ["Scene", { roomId: "new" }],
      ["EntityEnter", { entity: { id: "#2" } }],
      ["EntityMove", { entityId: "#2", position: [2, 0, 0] }],
      ["EntityLeave", { entityId: "#3" }],
      ["ListenerPosition", { position: [0, 2, 0] }],
    ]);
  });

  it("keeps looping sounds with their latest changes until something stops them", () => {
    const rain = frame("Client.Media.Play", { key: "rain", name: "rain.ogg", loops: -1, tag: "weather" });
    const frames = [
      { ...rain, name: "", data: "It rains." },
      rain,
      frame("Client.Media.Play", { key: "step", name: "step.ogg" }),
      frame("Client.Media.Update", { key: "rain", volume: 20 }),
      frame("Client.Media.Update", { key: "rain", position: [1, 0, 0] }),
      frame("Client.Media.Update", { key: "rain", position: [2, 0, 0] }),
    ];
    expect(names(stateAfter(frames)).map(([, payload]) => payload)).toEqual([
      { key: "rain", name: "rain.ogg", loops: -1, tag: "weather" }, { key: "rain", volume: 20 }, { key: "rain", position: [2, 0, 0] },
    ]);
    for (const stop of [{ key: "rain" }, { name: "rain.ogg" }, { tag: "weather" }, { type: "sound" }, {}]) {
      expect(stateAfter([...frames, frame("Client.Media.Stop", stop)])).toEqual([]);
    }
    expect(stateAfter([...frames, frame("Client.Media.Stop", { type: "music" })])).toHaveLength(3);
  });
});

describe("Recording", () => {
  let now = 0;
  let recording: Recording;
  beforeEach(() => {
    now = 1000;
    recording = new Recording(() => now);
  });

  it("keeps text, sounds and movement in order, and no other message", () => {
    recording.text("Xavier arrives.");
    now += 500;
    recording.message("Client.Media.Play", '{"name":"door.ogg"}');
    recording.message("Client.Spatial.EntityMove", '{"entityId":"#2"}');
    recording.message("Char.Vitals", '{"hp":1}');
    recording.message("Auth.Autologin.Token", '"secret"');
    expect(recording.last(60_000).frames).toEqual([
      { at: 1000, name: "", data: "Xavier arrives." },
      { at: 1500, name: "Client.Media.Play", data: '{"name":"door.ogg"}' },
      { at: 1500, name: "Client.Spatial.EntityMove", data: '{"entityId":"#2"}' },
    ]);
  });

  it("starts part-way with the state that moment had", () => {
    recording.message("Client.Spatial.Scene", '{"roomId":"a"}');
    recording.text("early");
    now += 30_000;
    recording.text("late");
    now += 5000;
    const { from, to, before, frames } = recording.last(10_000);
    expect([from, to]).toEqual([26_000, 36_000]);
    expect(before.map(({ name }) => name)).toEqual(["Client.Spatial.Scene"]);
    expect(frames.map(({ data }) => data)).toEqual(["late"]);
  });

  it("drops what is older than it keeps, but not the scene that is still on", () => {
    recording.message("Client.Spatial.Scene", '{"roomId":"a"}');
    recording.text("old");
    now += KEPT_MS * 1.1;
    recording.text("new");
    expect(recording.length).toBe(0);
    const { before, frames } = recording.last(KEPT_MS);
    expect(before.map(({ name }) => name)).toEqual(["Client.Spatial.Scene"]);
    expect(frames.map(({ data }) => data)).toEqual(["new"]);
  });

  it("stays within its size however fast things come", () => {
    const line = "x".repeat(10_000);
    for (let i = 0; i < KEPT_CHARACTERS / 5000; i++) recording.text(line);
    const kept = recording.last(KEPT_MS).frames.length * line.length;
    expect(kept).toBeLessThanOrEqual(KEPT_CHARACTERS);
    expect(kept).toBeGreaterThan(KEPT_CHARACTERS * 0.9);
  });

  it("is empty after clearing", () => {
    recording.message("Client.Spatial.Scene", '{"roomId":"a"}');
    recording.text("mine");
    recording.clear();
    expect(recording.last(KEPT_MS)).toMatchObject({ before: [], frames: [] });
    expect(recording.length).toBe(0);
  });
});
