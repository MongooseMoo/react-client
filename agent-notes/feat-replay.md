Plan: "turn this into issues and make it happen"

- [x] Keep the last minutes of play in memory, within a fixed size, for the signed-in player only: `npx vitest run src/replay/Recording.test.ts`. Done when the tests pass. | Evidence: 7 passed, for the recorder itself. It is not connected to the client yet; "signed-in player only" is to be shown by the client's test in the next step.
- [x] Play them back on a sound engine of their own, with pause, skip and stop: `npx vitest run src/replay/Replay.test.ts`. Done when the tests pass, one showing that nothing is sent and no store changes. | Evidence: src/replay, 15 passed, with the client's signed-in-only and discard tests; one checks that no live store changes. Sending is checked in the window's test.
- [x] The Replay window, opened from the command palette: `npx vitest run src/components/ReplayDialog.test.tsx`. Done when the tests pass. | Evidence: 7 passed.
- [x] Remove `src/SessionRecorder.ts` and `src/SessionReplayer.ts`: `npx tsc --noEmit`. Done when both are gone and it is clean. | Evidence: both removed, tsc exit 0.
- [x] Try it on the live server: `node replay-live.mjs`. Done when a walk is replayed with its text and sounds, live lines still arrive, and nothing is sent. | Evidence: 15 s of going south and walking on came back in time, text and sounds, on a second audio context. Pause suspended it, back 10 s cleared the lines, Stop closed it. A second guest walking in was counted ("1 new in the live game") and is in the output. The draft was kept. Only the client's own pings were sent.
- [x] Publish: `gh pr create --repo MongooseMoo/react-client`. Done when the PR's checks are green. | Evidence: PR 342, checks passed.
- [x] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged and issue 336 closed. | Evidence: PR 342 is merged, issue 336 closed.

# Replay the last few minutes (issue 336)

## Goal

Go back over the last few minutes and hear them as they were: the text, the sounds in their places, and who moved where. Live play carries on meanwhile.

## State

Branch `feat/replay`, worktree `C:\Users\Q\code\react-client-replay`. Built: `src/replay/Recording.ts`, `src/replay/Replay.ts`, `src/components/ReplayDialog.tsx`, palette entry Replay. 22 tests pass and it is all committed, nothing pushed.

## Decisions and why

- The recording holds what the server sent: text lines, and the raw `Client.Media` and `Client.Spatial` messages, each with its time. Typed commands are not recorded.
- Replay runs a second `MediaService`, so the live one, the stores, the map and the output are never touched. The live one is only muted.
- Replayed text goes in the Replay window's own log, not the output.
- While a replay plays, the client speaks only the replayed lines; live lines still go to the output, and the window counts them.
- What falls off the old end is folded into a starting state (the scene, where everyone is, looping sounds still on), so a replay from any point starts in the right place.

## Surprises

- `GMCPClientSpatial` wrote to the global spatial and session stores. It now takes the store as an argument, and a replay gives it one of its own.
- First live run (George Street, 15 s recorded): text and sounds came back in time on their own sound engine and pausing suspended it. The rest of that run was cut short by an error in the test script, so stopping, live lines and "nothing sent" are not yet shown live.
- The server places things (`kind` "object") in the scene as well as people ("player"). "Who is where" now gives only people; that change is covered by its test, not by a live run.

## Next step

None: done.
