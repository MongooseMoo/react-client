Plan: "turn this into issues and make it happen"

- [x] Materials, tap sounds, reach and vibration, with tests: `npx vitest run src/materials.test.ts src/walk.test.ts src/gmcp/Client/Keystrokes.test.ts`. Done when they pass and `npx tsc --noEmit` is clean. | Evidence: with src/map/pointing.test.ts, 119 passed; tsc exit 0.
- [x] Tap something within reach on the live server: `node tap-near.mjs`. Done when the material is said, one tap sounds and nothing is sent. | Evidence: in the square, from 0.2 m, three taps each said "a newspaper rack: steel, brushed", played one 2.1 s tap (the rack's own 0.02 s earcon came from pointing) and sent nothing. At 18.2 m it said how far and played nothing.
- [x] Publish: `gh pr create --repo MongooseMoo/react-client`. Done when the PR's checks are green. | Evidence: PR 341, checks passed.
- [x] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged and issue 333 closed. | Evidence: PR 341 is merged, issue 333 closed.

# Tap a thing to hear and feel what it is made of (issue 333)

## Goal

While pointing in Interact, or with walking keys, one key taps the thing found: its material in words, a sound from the point touched, and a pulse in a controller.

## State

Branch `feat/tap-things`, worktree `C:\Users\Q\code\react-client-tap`. Built and committed: `src/materials.ts`, `src/audio/tapSound.ts`, `tap` in `src/lookAlong.ts`, `playTap` in `src/gmcp/Client/Media.ts`, Shift+Space in `src/Interact.ts` and `src/walk.ts`.

## Decisions and why

- Reach is 1 m, surface to surface: the server's `#2200:interaction_span` gives 1.0, and it returned 1.0 for every connected player asked.
- The material is that of the form part the pointer met, else the thing's largest component.
- Tap sounds are made in code, by the server's material family, else its `response` and `surface`.
- Only controllers pulse (`deviceClass` "gaming"), through `Client.Haptics`, so its setting and limits hold.

## Surprises

- The first live run never tapped anything within reach: every answer was "out of reach" or "no known place".
- No real controller has been tried. The pulses are covered by unit tests only.
- Live, within reach in George Street, the pool and the west wall gave one tap sound each, sent nothing, and said "material unknown". That is right: the server sends an empty material for that pool and an empty wall finish there. The steel newspaper rack in the square was the first live tap of a known material.

## Next step

None: done.
