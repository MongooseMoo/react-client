# vehicle-axes: game controller axes and pad buttons for key layers

Goal: Q's vehicle-controls build (Mongoose hub `agent-notes/vehicle-controls-design.md`, steps 3 and 4): a key layer can carry axes and pad-button bindings, and the client reads a standard game controller into them.

Plan: C:/Users/Q/projects/mongoose/agent-notes/vehicle-controls-design.md (Q: "Make it so!", 2026-12-19)

- [x] Spec: axes and pad buttons in `docs/keystrokes.md` (`git diff origin/master -- docs/keystrokes.md`). Done when the Layer section documents `axes` and `pad` with the standard-mapping table. Evidence: section "Axes and pad buttons", standard mapping checked against https://w3c.github.io/gamepad/#remapping on 2026-12-19.
- [ ] MOO sends axes and pad bindings (`$keys:layer`, console `.axismap`; `run_tests $keys`). Done when a manned Cessna console's layer carries its axes and $keys tests pass.
- [ ] Client reads the layer's axes and pad bindings into the keystrokes store (`npx vitest run src/stores/keystrokesStore.test.ts`). Done when the store keeps axes per layer and tests pass.
- [ ] Gamepad input service: polling, shaping, sending, pad buttons, assignment in Preferences > Keys (`npx vitest run src/gamepad`). Done when vitest passes with a stubbed `navigator.getGamepads`.
- [ ] PR to MongooseMoo/react-client (`gh pr create`, `gh pr checks --watch`). Done when CI is green.

## State
- 2026-12-19: spec written.

## Decisions
- Pad buttons are named by position in the W3C standard mapping (a = buttons[0] ... home = buttons[16]), not by a vendor's letters.
