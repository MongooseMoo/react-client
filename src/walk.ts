import { announce } from "@react-aria/live-announcer";
import type MudClient from "./client";
import { lookAlong, soundSeen, tap } from "./lookAlong";
import { standing, wrap } from "./map/pointing";
import type { KeystrokeLayer } from "./stores/keystrokesStore";
import { useRoomStore } from "./stores/roomStore";

const AHEAD = "What is ahead";
const TAP = "Tap what is ahead";
/** One `move` with no distance, in metres. */
const STEP = 1;
/** One turn, in degrees. */
const TURN = 45;

const step = (key: string, command: string, label: string, modifiers: string[] = []) =>
  ({ key, modifiers, command, label, autosend: true });

/**
 * The client's own keys for walking about a room, in keys mode. It stands before every layer the server
 * sends, so a vehicle's or console's keys win.
 */
export const WALK_LAYER: KeystrokeLayer = {
  id: "client:walk",
  label: "Walking",
  modal: true,
  bindings: [
    step("ArrowUp", "move forward", "Step forward"),
    step("ArrowDown", "move backward", "Step back"),
    step("ArrowLeft", `turn -${TURN}`, `Turn left ${TURN} degrees`),
    step("ArrowRight", `turn ${TURN}`, `Turn right ${TURN} degrees`),
    step("ArrowLeft", "move left", "Sidestep left", ["shift"]),
    step("ArrowRight", "move right", "Sidestep right", ["shift"]),
    step("ArrowUp", "forward", "Walk until something stops you", ["shift"]),
    step("ArrowDown", "turn around", "Turn around", ["shift"]),
    step(" ", AHEAD, AHEAD),
    step(" ", TAP, TAP, ["shift"]),
  ],
  pads: [AHEAD, TAP].map((command, i) => ({ pad: ["a", "x"][i], command, label: command, autosend: true })),
};

/** The commands a held key or stick repeats, and how long the server may take over one before the hold ends. */
const REPEATED: Record<string, number> = {
  "move forward": 4000, "move backward": 4000, "move left": 4000, "move right": 4000,
  [`turn -${TURN}`]: 15000, [`turn ${TURN}`]: 15000,
};
const POLL_MS = 100;

/** How far a stick is pushed before it counts. */
const PUSHED = 0.5;

/** What a standard pad's sticks ask for: the left one steps, the right one turns. The one pushed furthest wins. */
export function stickCommand(gamepads: readonly Gamepad[]): string | undefined {
  let best = PUSHED;
  let command: string | undefined;
  for (const { mapping, axes } of gamepads) {
    if (mapping !== "standard") continue;
    const moves: [number | undefined, string, string][] = [
      [axes[1], "move forward", "move backward"], [axes[0], "move left", "move right"], [axes[2], `turn -${TURN}`, `turn ${TURN}`],
    ];
    for (const [value = 0, negative, positive] of moves) {
      if (Math.abs(value) <= best) continue;
      best = Math.abs(value);
      command = value < 0 ? negative : positive;
    }
  }
  return command;
}

/** Sends the walking commands. A held one goes again only when the server has finished the last. */
export class Walker {
  private timer?: ReturnType<typeof setInterval>;
  private stuck?: string;

  constructor(private readonly client: MudClient) {}

  run(command: string, held = false): void {
    this.stop();
    if (command === AHEAD || command === TAP) return this.ahead(command === TAP);
    const send = () => this.client.sendCommand(command, { answer: true });
    send();
    const patience = REPEATED[command];
    if (!held || !patience) return;
    const room = useRoomStore.getState().roomInfo?.num;
    let from = standing();
    let sent = Date.now();
    this.timer = setInterval(() => {
      const now = standing();
      // Through a doorway, or nothing came of it: the player presses again if they want more.
      if (!from || !now || useRoomStore.getState().roomInfo?.num !== room || Date.now() - sent > patience) return this.stop();
      const done = command.startsWith("turn")
        ? Math.abs(wrap(now.heading - from.heading)) > TURN * 0.9
        : Math.hypot(now.at[0] - from.at[0], now.at[1] - from.at[1]) > STEP * 0.9;
      if (!done) return;
      from = now;
      sent = Date.now();
      send();
    }, POLL_MS);
  }

  stop(): void {
    clearInterval(this.timer);
    this.timer = undefined;
  }

  /** A key was let go, or another pressed. That ends a walk a key began, not one a stick holds. */
  keyChanged(): void {
    if (!this.stuck) this.stop();
  }

  /** Where the sticks are now. A stick held after its walk ended starts nothing until it moves. */
  stick(command: string | undefined): void {
    if (command === this.stuck) return;
    this.stuck = command;
    this.stop();
    if (command) this.run(command, true);
  }

  private ahead(tapping: boolean): void {
    const seen = lookAlong(0);
    if (typeof seen !== "string" && !tapping) soundSeen(this.client, seen);
    announce(typeof seen === "string" ? seen : tapping ? tap(this.client, seen) : seen.text, "assertive", 2000);
  }
}
