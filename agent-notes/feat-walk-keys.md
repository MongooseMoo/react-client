Plan: "turn this into issues and make it happen"

- [x] Build the keys and sticks with tests: `npx vitest run src/walk.test.ts src/gmcp/Client/Keystrokes.test.ts`. Done when they pass and `npx tsc --noEmit` is clean | Evidence: 98 of 98 pass, tsc exit 0.
- [x] Walk a real room: `node walk-live.mjs`. Done when held steps, a sidestep and a doorway work as a guest on the live server | Evidence: three held steps down George Street, each sent after the last finished, none after letting go, a sidestep right and back, and out by the south doorway. The draft was untouched.
- [x] Publish: `gh pr create --repo MongooseMoo/react-client`. Done when the PR's checks are green. | Evidence: PR 339, checks passed.
- [x] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged and issue 335 closed. | Evidence: PR 339 is merged.

# Walk, sidestep and turn with keys or a controller (issue 335)

## Goal

Walk about inside a room without typing commands, from the keyboard in keys mode or a controller's sticks, and hear what is ahead.

## State

Branch `feat/walk-keys`, worktree `C:\Users\Q\code\react-client-walk`, on top of the merged pointing work.

## Decisions and why

- The keys are a client layer (`src/walk.ts`) put before the server's layers, so key help, Preferences > Keys, the palette and "a console's keys win" all come from what is already there.
- The layer exists only while the room's layout is known. A new room's layout follows its Room.Info, so it waits 3 s before going, and keys mode stays on through a doorway.
- A held key sends the next step only when the position shows the last one finished. That keeps to whatever rate the server manages.
- The sticks stand aside whenever any layer has axes.
- `src/lookAlong.ts` holds "what is that way" for both this and Interact.

## Surprises

- Steps finish in 0.3 to 2 s on the live server, but a turn starts 4 to 11 s after "You turn right". `#6:turn_to` forks its sweep, and the fork is what waits. So a turn gets 15 s before a hold gives up.

- The server puts a doorway's centre a little inside its wall, so one just come through was "ahead". The pointer now uses the wall.

## Next step

First open step above.
