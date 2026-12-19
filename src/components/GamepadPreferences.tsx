import type React from "react";
import { useEffect, useRef, useState } from "react";
import { announce } from "@react-aria/live-announcer";
import { type AxisAssignment, assignmentFor } from "../gamepad/axes";
import { activeAxes, type KeystrokeAxis, useKeystrokesStore } from "../stores/keystrokesStore";
import { usePreferences } from "../stores/preferencesStore";

function say(message: string): void {
  announce(message, "assertive", 2000);
}

/** How far a control must move from where it rested to be the one taken. */
const MOVED = 0.5;
/** Listening for a control gives up after this. */
const LISTEN_MS = 10000;

const STANDARD_AXES = ["left stick, side to side", "left stick, forward and back", "right stick, side to side", "right stick, forward and back"];

function connectedPads(): Gamepad[] {
  if (typeof navigator === "undefined" || typeof navigator.getGamepads !== "function") return [];
  return navigator.getGamepads().filter((gamepad): gamepad is Gamepad => Boolean(gamepad?.connected));
}

function controlText(gamepad: Pick<Gamepad, "mapping">, assigned: AxisAssignment | undefined): string {
  if (!assigned) return "not assigned";
  const name = gamepad.mapping === "standard" && assigned.index < STANDARD_AXES.length
    ? STANDARD_AXES[assigned.index]
    : `axis ${assigned.index + 1}`;
  return [name, assigned.invert ? "reversed" : "", assigned.lever ? "lever" : ""].filter(Boolean).join(", ");
}

/** Focus it and press Enter, then move the control toward the axis's maximum; Escape cancels. */
function AssignButton({ gamepad, axis }: { gamepad: Gamepad; axis: KeystrokeAxis }) {
  const saved = usePreferences((state) => state.gamepads);
  const [listening, setListening] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval>>();
  const started = useRef(0);
  const current = controlText(gamepad, assignmentFor(gamepad, saved)[axis.name]);
  const prompt = `Move the control for ${axis.label} toward ${axis.max}${axis.unit ? ` ${axis.unit}` : ""}, or press Escape to cancel`;

  const stop = () => {
    if (timer.current !== undefined) clearInterval(timer.current);
    timer.current = undefined;
    setListening(false);
  };

  // Listening ends with the button.
  useEffect(
    () => () => {
      if (timer.current !== undefined) clearInterval(timer.current);
    },
    [],
  );

  const start = () => {
    const rest = connectedPads().find((pad) => pad.id === gamepad.id)?.axes.slice() ?? [];
    started.current = performance.now();
    setListening(true);
    say(prompt);
    timer.current = setInterval(() => {
      const pad = connectedPads().find((candidate) => candidate.id === gamepad.id);
      if (!pad || performance.now() - started.current > LISTEN_MS) {
        stop();
        say(pad ? "No control moved. Assign cancelled" : "Controller gone. Assign cancelled");
        return;
      }
      let best = -1;
      let moved = 0;
      pad.axes.forEach((value, index) => {
        const by = value - (rest[index] ?? 0);
        if (Math.abs(by) > MOVED && Math.abs(by) > Math.abs(moved)) {
          best = index;
          moved = by;
        }
      });
      if (best < 0) return;
      stop();
      const { gamepads, setGamepadAssignment } = usePreferences.getState();
      const assigned: AxisAssignment = { index: best };
      if (moved < 0) assigned.invert = true;
      // A hold axis on anything but a pad's sprung sticks is a lever: where it is left is the value.
      if (axis.centre === "hold" && pad.mapping !== "standard") assigned.lever = true;
      setGamepadAssignment(pad.id, { ...assignmentFor(pad, gamepads), [axis.name]: assigned });
      say(`${axis.label}: ${controlText(pad, assigned)}`);
    }, 50);
  };

  return (
    <button
      type="button"
      aria-label={listening ? prompt : `Assign ${axis.label}, now ${current}`}
      onClick={() => {
        if (!listening) start();
      }}
      onKeyDown={(event) => {
        if (!listening || event.key !== "Escape") return;
        event.preventDefault();
        event.stopPropagation();
        stop();
        say("Assign cancelled");
      }}
      onBlur={stop}
    >
      {listening ? "Move the control" : current}
    </button>
  );
}

/** Preferences > Keys, "Game controllers": which control of each connected controller moves each axis on offer. */
const GamepadPreferences: React.FC = () => {
  const layers = useKeystrokesStore((state) => state.layers);
  const setGamepadAssignment = usePreferences((state) => state.setGamepadAssignment);
  const [pads, setPads] = useState<Gamepad[]>(connectedPads);
  const axes = activeAxes(layers);

  useEffect(() => {
    const refresh = () => setPads(connectedPads());
    window.addEventListener("gamepadconnected", refresh);
    window.addEventListener("gamepaddisconnected", refresh);
    return () => {
      window.removeEventListener("gamepadconnected", refresh);
      window.removeEventListener("gamepaddisconnected", refresh);
    };
  }, []);

  return (
    <section aria-labelledby="gamepad-preferences-heading">
      <h3 id="gamepad-preferences-heading">Game controllers</h3>
      <p id="gamepad-preferences-help">
        A standard pad flies with the left stick (pull back to climb) and opens the throttle with the right stick pushed
        forward. To use another control, choose an axis, press Enter, then move the control toward the value said; Escape
        cancels.
      </p>
      {pads.length === 0 && <p>No controller connected. Connect one and press any of its buttons.</p>}
      {pads.length > 0 && axes.length === 0 && <p>No axes yet. A vehicle's controls add them here.</p>}
      {axes.length > 0 &&
        pads.map((pad) => (
          <table key={pad.id} className="keystroke-preferences" aria-describedby="gamepad-preferences-help">
            <caption>{pad.id}</caption>
            <thead>
              <tr>
                <th scope="col">Axis</th>
                <th scope="col">Control</th>
                <th scope="col">Command</th>
              </tr>
            </thead>
            <tbody>
              {axes.map((axis) => (
                <tr key={axis.name}>
                  <th scope="row">{axis.label}</th>
                  <td>
                    <AssignButton gamepad={pad} axis={axis} />
                  </td>
                  <td>{axis.command}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={3}>
                  <button
                    type="button"
                    onClick={() => {
                      setGamepadAssignment(pad.id, undefined);
                      say(`${pad.id}: default controls`);
                    }}
                  >
                    Use the default controls for this controller
                  </button>
                </td>
              </tr>
            </tfoot>
          </table>
        ))}
    </section>
  );
};

export default GamepadPreferences;
