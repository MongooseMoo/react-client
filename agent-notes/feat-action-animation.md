# People glide, turn and act in the 3D room

## Goal

Q, 2026-12-24: show people gliding and turning between the positions the MOO sends, and show what they are doing: gestures, abilities, cooking, farming and mining.

## Checklist

Plan: "2 fine, but what about abilities? cooking? farming? mining?" (Q, 2026-12-24, choosing gliding plus gestures)

- [x] Glide and turn bodies: `npx vitest run src/map/roomGlide.test.ts src/components/RoomLayout3D.test.tsx`. Done when both files pass and `npx tsc --noEmit` is clean. | Evidence: 8 tests in the two files passed and tsc was clean, 2026-12-24.
- [x] Decode `Room.Action` from the MOO: `npx vitest run src/gmcp`. Done when a captured live packet decodes and a malformed one is dropped. | Evidence: src/gmcp/Room.test.ts, 22 tests passed, one with a packet captured from the live game and one with nine malformed or misdirected ones dropped, 2026-12-24.
- [x] Draw a pose for each kind of action, and a neutral one for an unknown kind: `npx vitest run src/map src/components/RoomLayout3D.test.tsx`. Done when each kind moves the figure and returns it to rest, and reduced motion moves nothing. | Evidence: src/map/figureAction.test.ts 6 passed; RoomLayout3D.test.tsx 5 passed, one of them reduced motion, 2026-12-24.
- [x] Look at it against the live MOO: `npm run build`. Done when a guest in the browser sees another person walk, turn, wave, cast, cook, harvest and dig. | Evidence: two live guests in a headless browser running this build: a typed wave, walk and turn; a cast, hammer step, harvest and dig announced by hand with their owners' payloads. Each moved the figure and returned it to rest, at 58 frames a second, 2026-12-24.

## State

Everything on the checklist is done and committed. The branch is not pushed: a push or PR needs Q's order. The game's side is live and is described in the hub's `agent-notes/action-animation.md`.

## Decisions and why

- The scene is always put at the game's positions first, and the glide only draws the way there. Comparing, picking and lighting keep using real positions.
- A glide takes as long as the sound of the same step (`vectorTween`): 2 m/s, between 80 and 600 ms, and 150 ms for a turn.
- More than 3 m in one update is drawn at once, as are a new lifetime, a new room and reduced motion.
- When the room is rebuilt only people glide, because its light is baked with the furniture where it stands.
- Selecting something lands every glide first, so the mark is drawn in the right place.

## Next step

Push, PR and merge when Q orders it, then the changelog.
