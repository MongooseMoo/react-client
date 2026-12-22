Plan: "turn this into issues and make it happen"

- [x] Keep the last minutes of play in memory, within a fixed size, for the signed-in player only: `npx vitest run src/replay/Recording.test.ts`. Done when the tests pass. | Evidence: 7 passed, for the recorder itself. It is not connected to the client yet; "signed-in player only" is to be shown by the client's test in the next step.
- [x] Play them back on a sound engine of their own, with pause, skip and stop: `npx vitest run src/replay/Replay.test.ts`. Done when the tests pass, one showing that nothing is sent and no store changes. | Evidence: src/replay, 15 passed, with the client's signed-in-only and discard tests; one checks that no live store changes. Sending is checked in the window's test.
- [x] The Replay window, opened from the command palette: `npx vitest run src/components/ReplayDialog.test.tsx`. Done when the tests pass. | Evidence: 7 passed.
- [x] Remove `src/SessionRecorder.ts` and `src/SessionReplayer.ts`: `npx tsc --noEmit`. Done when both are gone and it is clean. | Evidence: both removed, tsc exit 0.
- [ ] Try it on the live server: `node replay-live.mjs`. Done when a walk is replayed with its text and sounds, live lines still arrive, and nothing is sent.
- [ ] Publish: `gh pr create --repo MongooseMoo/react-client`. Done when the PR's checks are green.
- [ ] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged and issue 336 closed.

# Replay the last few minutes (issue 336)

## Goal

Go back over the last few minutes and hear them as they were: the text, the sounds in their places, and who moved where. Live play carries on meanwhile.

## State

Branch `feat/replay`, worktree `C:\Users\Q\code\react-client-replay`. Built: `src/replay/Recording.ts`, `src/replay/Replay.ts`, `src/components/ReplayDialog.tsx`, palette entry Replay. 22 tests pass and it is all committed, nothing pushed. A second live run is under way: a second guest walks in during the replay, to show that live lines still arrive, that Stop returns to the live game and that nothing is sent.

## Decisions and why

- The recording holds what the server sent: text lines, and the raw `Client.Media` and `Client.Spatial` messages, each with its time. Typed commands are not recorded.
- Replay runs a second `MediaService`, so the live one, the stores, the map and the output are never touched. The live one is only muted.
- Replayed text goes in the Replay window's own log, not the output.
- While a replay plays, the client speaks only the replayed lines; live lines still go to the output, and the window counts them.
- What falls off the old end is folded into a starting state (the scene, where everyone is, looping sounds still on), so a replay from any point starts in the right place.

## Surprises

- `GMCPClientSpatial` wrote to the global spatial and session stores. It now takes the store as an argument, and a replay gives it one of its own.
- First live run (George Street, 15 s recorded): text and sounds came back in time on their own sound engine and pausing suspended it. The rest of that run was cut short by an error in the test script, so stopping, live lines and "nothing sent" are not yet shown live.
- "Who is where" listed furniture as well as people. Which entity kinds the server sends is being checked.

## Next step

1. Read the second live run (`replay-live.mjs`), and tick the live step only with what it shows.
2. Limit "Who is where" to people, once that run gives the entity kinds.
3. Add the palette entry to `docs/keystrokes.md`, run the touched tests, then push and open the PR ("Fixes #336").
