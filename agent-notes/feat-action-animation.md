# People glide, turn and act in the 3D room

## Goal

Q, 2026-12-24: show people gliding and turning between the positions the MOO sends, and show what they are doing: gestures, abilities, cooking, farming and mining.

## Checklist

Plan: "2 fine, but what about abilities? cooking? farming? mining?" (Q, 2026-12-24, choosing gliding plus gestures)

- [x] Glide and turn bodies: `npx vitest run src/map/roomGlide.test.ts src/components/RoomLayout3D.test.tsx`. Done when both files pass and `npx tsc --noEmit` is clean. | Evidence: 8 tests in the two files passed and tsc was clean, 2026-12-24.
- [x] Decode `Room.Action` from the MOO: `npx vitest run src/gmcp`. Done when a captured live packet decodes and a malformed one is dropped. | Evidence: src/gmcp/Room.test.ts, 21 tests passed, with nine malformed or misdirected packets dropped, 2026-12-24. The good packet has the fields $gmcp_room:test_action checks, not a capture.
- [ ] Draw a pose for each kind of action, and a neutral one for an unknown kind: `npx vitest run src/map src/components/RoomLayout3D.test.tsx`. Done when each kind moves the figure and returns it to rest, and reduced motion moves nothing.
- [ ] Look at it against the live MOO: `npm run build`. Done when a guest in the browser sees another person walk, turn, wave, cast, cook, harvest and dig.

## State

- Gliding and turning are written (`src/map/roomGlide.ts`, used by `RoomLayout3D`).
- Actions are not started. They need a new message from the MOO; the plan is in the hub's `agent-notes/action-animation.md`.

## Decisions and why

- The scene is always put at the game's positions first, and the glide only draws the way there. Comparing, picking and lighting keep using real positions.
- A glide takes as long as the sound of the same step (`vectorTween`): 2 m/s, between 80 and 600 ms, and 150 ms for a turn.
- More than 3 m in one update is drawn at once, as are a new lifetime, a new room and reduced motion.
- When the room is rebuilt only people glide, because its light is baked with the furniture where it stands.
- Selecting something lands every glide first, so the mark is drawn in the right place.

## Next step

The first open box above.
