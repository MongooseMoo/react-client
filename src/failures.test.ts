import { beforeEach, describe, expect, it, vi } from "vitest";
import { announceIfUnspoken, clearFailure, tellFailure } from "./failures";
import { GMCPClientFile } from "./gmcp/Client/File";
import { AutoLogService } from "./logging/AutoLogService";
import type { AutoLogStore } from "./logging/AutoLogStore";
import { useMapStore } from "./stores/mapStore";
import { useOutputStore } from "./stores/outputStore";
import { usePreferences } from "./stores/preferencesStore";

const { announce } = vi.hoisted(() => ({ announce: vi.fn() }));
vi.mock("@react-aria/live-announcer", () => ({ announce }));

const errors = () => {
  useOutputStore.getState().flush();
  return useOutputStore.getState().entries.flatMap((entry) => (entry.type === "error" ? [entry.error.message] : []));
};

beforeEach(() => { useOutputStore.getState().reset(); announce.mockClear(); });

describe("failures the player is told about", () => {
  it("tells each once, until it has worked again", () => {
    tellFailure("No room"); tellFailure("No room");
    expect(errors()).toEqual(["No room"]);
    clearFailure("No room"); tellFailure("No room");
    expect(errors()).toHaveLength(2);
    clearFailure("No room");
  });

  it.each([["not-allowed", 1], ["synthesis-failed", 1], ["canceled", 0], ["interrupted", 0]])(
    "gives the words to the screen reader when speech ends with %s: %i", (error, times) => {
      const utterance = {} as SpeechSynthesisUtterance;
      announceIfUnspoken(utterance, "A wolf arrives.");
      utterance.onerror?.({ error } as SpeechSynthesisErrorEvent);
      expect(announce.mock.calls).toEqual(Array(times).fill(["A wolf arrives.", "polite"]));
    });

  it("says when preferences and the map are not being kept", () => {
    vi.useFakeTimers();
    const setItem = vi.spyOn(localStorage, "setItem").mockImplementation(() => { throw new DOMException("full", "QuotaExceededError"); });
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const { general, setGeneral } = usePreferences.getState();
      setGeneral({ ...general, localEcho: true });
      vi.advanceTimersByTime(300);
      useMapStore.getState().setOwner("ann");
      useMapStore.getState().recordVisit({ num: 1, name: "Hall", exits: {} });
      useMapStore.getState().recordVisit({ num: 2, name: "Yard", exits: {} });
      expect(errors().map((text) => text.split(" could")[0])).toEqual(["Your preferences", "Your map"]);
    } finally {
      setItem.mockRestore(); warn.mockRestore(); vi.useRealTimers(); useMapStore.getState().reset();
    }
  });

  it("says once that the automatic log is losing lines, though the message is itself a line", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const { autologging, setAutologging } = usePreferences.getState();
    setAutologging({ ...autologging, enabled: true });
    const service = new AutoLogService({ createSession: async () => { throw new Error("blocked"); }, pruneToMaxBytes: async () => {} } as unknown as AutoLogStore);
    service.configureSession({ title: "A", mode: "default", sanitizedUrl: "" });
    for (const sourceContent of ["one", "two"]) service.recordLine({ type: "serverMessage", sourceType: "ansi", sourceContent });
    await vi.waitFor(() => expect(error).toHaveBeenCalledTimes(2));
    expect(errors()).toEqual(["The automatic log could not be saved, so lines are missing from it."]);
    service.dispose(); setAutologging(autologging); error.mockRestore();
  });

  it("says that a download link was not opened", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    new GMCPClientFile({ gmcp: {} } as never).handleDownload({ url: "javascript:alert(1)" });
    expect(open).not.toHaveBeenCalled();
    expect(errors()).toEqual(["The game offered a download at an address this client does not open: javascript:alert(1)"]);
    warn.mockRestore(); open.mockRestore();
  });
});
