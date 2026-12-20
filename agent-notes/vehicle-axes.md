# vehicle-axes: game controller axes and pad buttons for key layers

Goal: Q's vehicle-controls build (Mongoose hub `agent-notes/vehicle-controls-design.md`, steps 3 and 4): a key layer can carry axes and pad-button bindings, and the client reads a standard game controller into them.

Plan: C:/Users/Q/projects/mongoose/agent-notes/vehicle-controls-design.md (Q: "Make it so!", 2026-12-19)

- [x] Spec: axes and pad buttons in `docs/keystrokes.md` (`git diff origin/master -- docs/keystrokes.md`). Done when the Layer section documents `axes` and `pad` with the standard-mapping table. Evidence: section "Axes and pad buttons", standard mapping checked against https://w3c.github.io/gamepad/#remapping on 2026-12-19.
- [x] MOO sends axes and pad bindings (`$keys:layer`, console `.axismap`; `run_tests $keys`). Done when a manned Cessna console's layer carries its axes and $keys tests pass. | Evidence: 2026-12-19 02:00, $keys 3/3 (new test_layer_axes); a guest announcing Client.Keystrokes got the Cessna #51062 layer with turn, climb, trim, throttle axes after `controls point` and pitch, bank, trim, throttle after `controls attitude`. MOO: `$keys:layer` (pad:<button> keys, axes), `$keys:send_layer` (owner:axis_rows), `#64761.axismap`, `#64761:axis_rows`, `#4158:offered_commands` (shared by key_rows and axis_rows).
- [x] Client reads the layer's axes and pad bindings into the keystrokes store (`npx vitest run src/stores/keystrokesStore.test.ts`). Done when the store keeps axes per layer and tests pass. | Evidence: 2026-12-19 02:09, keystrokesStore.test.ts and Keystrokes.test.ts 78/78 (new: findPadBinding, activeAxes, Layer splits pad buttons and axes from keys); `tsc --noEmit` clean.
- [x] Gamepad input service: polling, shaping, sending, pad buttons, assignment in Preferences > Keys (`npx vitest run src/gamepad`). Done when vitest passes with a stubbed `navigator.getGamepads`. | Evidence: 2026-12-19 02:15, with stubbed `navigator.getGamepads`: src/gamepad 12/12, Keystrokes.test.ts 60/60 (pad press sends once, key help says the label, typed throttle carries over, nothing while a dialog is open), GamepadPreferences.test.tsx 4/4, KeystrokePreferences 10/10; `tsc --noEmit` clean.
- [x] PR to MongooseMoo/react-client (`gh pr create`, `gh pr checks --watch`). Done when CI is green. | Evidence: PR 316 opened 2026-12-19; "Tests and production build" passed in 8m37s (run 50431890842).

## State
- 2026-12-19: spec written.
- 2026-12-19 03:36: plan step 5 (haptics) needed a client change, carried on this branch: `Client.Haptics` version 2 adds `delay` (ms after arrival) to Actuate commands, and Stop cancels pending ones, so the MOO can send a whole pattern in one message. Haptics.test.ts 39/39 (new: delayed commands grouped by delay run at 110 ms; Stop for one actuator and for all cancels pending ones); `tsc --noEmit` clean; biome clean.

## Surprises
- 2026-12-19: live, the MOO's `$haptics_registry:play` timed a pattern's pulses with server suspends; on the loaded server a stall buffet's 70 ms pulses reached a guest 2 to 6 s apart (wire at 57.1 s and 62.6 s, touchdown's two at 60.5 s and 68.3 s). Timing moved to the client (`delay`).
- 2026-12-19: `npm ci` failed in this worktree on the git dependency @xrnavigation/webaudio-tinysynth: npm 11.19.1 exported `allow-scripts` from ~/.npmrc into the git-dep child install, which refuses it (npm/cli #9913, backport #9937, first in 11.20.0). Fixed by `npm install -g npm@11.21.3` for Node 22.18; ~/.npmrc unchanged.

## Decisions
- Pad bindings and axes are kept on the layer as `pads` and `axes`, beside the key `bindings`, so the key code paths (resolve, find, overrides) are unchanged.
- Pad buttons are named by position in the W3C standard mapping (a = buttons[0] ... home = buttons[16]), not by a vendor's letters.
