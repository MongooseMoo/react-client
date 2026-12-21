# feat/keystrokes-devices

Plan: "Build exactly this, inside the existing Client.Keystrokes package: Devices message, BindingsList additions, unprompted sends, docs, tests."

- [x] Implement Devices, BindingsList additions, unprompted sends | `npx tsc --noEmit -p .` | Done when: no type errors (passed)
- [x] Document in docs/keystrokes.md | `git diff docs/keystrokes.md` | Done when: a "Messages from the client" section exists (written)
- [x] Tests | `npx vitest run src/gmcp/Client/Keystrokes.test.ts src/gmcp/session.test.ts src/components/GamepadPreferences.test.tsx src/gamepad` | Done when: all pass (passed)
- [ ] Commit on feat/keystrokes-devices | `git log --oneline -1` | Done when: the commit shows

## Goal
Client.Keystrokes.Devices message; BindingsList gains effective keys and axis controls; unprompted sends.

## State
Implemented, documented, tests pass.

## Decisions and why
- Activation point: GmcpSession.start() (per connection, like Client.Media.publishEffectsSupport). Package gets publishDevices(); session calls it optionally.
- BindingsList stays one array: binding entries (key or pad) plus axis entries {id, axis, control?} (no key/pad field).
- controlText/connectedPads moved from GamepadPreferences.tsx to src/gamepad/axes.ts so the wire uses the Preferences wording (code exists once).
- overrideFor exported from keystrokesStore to read the player's effective key.
- Unprompted sends: store/prefs subscriptions + connect/disconnect, debounced with setTimeout 0, skipped when identical to last sent; gated on publishDevices having run (cleared on reset) so no sends after disconnect.
- startGamepadInput gets a `changed` dep fired by gamepadconnected/gamepaddisconnected (no new polling loop).

## Surprises
- Worktree had no node_modules; ran npm ci.
- `control` wording is the Preferences wording ("right stick, forward and back, reversed"), not "right stick forward"; docs explain reversed.

## Next step
Team lead review; not pushed.
