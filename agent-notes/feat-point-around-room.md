Plan: "turn this into issues and make it happen"

- [x] Write the geometry with tests: `npx vitest run src/map/pointing.test.ts`. Done when pointing finds things, people, doorways and walls at the right distance and side. | Evidence: 10 geometry tests, 86 keyboard tests and 3 earcon tests pass, tsc exit 0.
- [x] Add pointing, the sweep and nearest-first Tab to Interact: `npx vitest run src/gmcp/Client/Keystrokes.test.ts`. Done when the new Interact tests and the old ones pass and `npx tsc --noEmit` is clean. | Evidence: 10 geometry tests, 86 keyboard tests and 3 earcon tests pass, tsc exit 0.
- [x] Try it in a real room: `node point-live.mjs`. Done when the names and distances spoken on the live server match that room's layout. | Evidence: George Street (10 m square). Walls, four doorways and the pool were named at the distances the server's dimensions give, and "ahead" followed a turn right and a turn left.
- [x] Publish: `gh pr create --repo MongooseMoo/react-client`. Done when the PR's checks are green. | Evidence: PR 338, checks passed.
- [x] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged and issues 332 and 334 closed. | Evidence: PR 338 merged.

# Point around the room, and place in Interact (issues 332 and 334)

## Goal

From Interact mode, point in any direction and hear the nearest thing, person, doorway or wall there, from where it is, with its name, distance and direction. Give direction and distance on any target, and let Tab go nearest first.

## State

Branch `feat/point-around-room` off origin/master, worktree `C:\Users\Q\code\react-client-point`. Its node_modules is a junction to react-client-interact-320's (same lock file).

## Decisions and why

- Pointing lives in Interact mode. What it finds becomes the selection, so Enter, Space and Ctrl+I already work on it.
- Keys: Shift+Left and Shift+Right point in 15 degree steps, Shift+Up points ahead, Shift+Down sweeps all round, Shift+Home switches Tab between the room's order and nearest first. None of them did anything in Interact mode before.
- The pointer covers the whole 15 degrees between steps, so a small thing between two steps is not missed.
- The pointer is kept relative to the way the character faces, so it follows a turn.
- A thing the character stands on or in is not reported as being in the way.
- The character's own body is left out: the layout sends it with the rest, held things included.
- Pointing at a wall leaves nothing to act on: Enter asks for a check with Space first, as after a target disappears.

## Surprises

- `spatialStore` holds positions in Web Audio axes, `Room.Layout` in the MOO's. `webAudioToMongooseVector` converts.
- The live server says "You turn right" in under 0.3 s but the turn starts 4 to 11 s later. That is on the server, not in the client. It matters for walking keys (issue 335).

## Next step

First open step above.
