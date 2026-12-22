Plan: "turn this into issues and make it happen"

- [x] Repeat presses copy the line first heard, reading can be paused, missed lines are counted, history is searchable and bookmarkable, and channel history belongs to one player, with tests: `npx vitest run src/components/history.test.tsx src/components/output.test.tsx src/hooks src/App.test.tsx`. Done when they pass and `npx tsc --noEmit` is clean. | Evidence: 1,343 passed in those files and the other component, client, GMCP, replay and store tests, with master merged; tsc exit 0.
- [x] Try it live: `node review-live.mjs`. Done when pausing silences game lines but not the answer to a command, First unread lands on the first missed line, and a search lands on its match. | Evidence: with two guests in George Street, two lines came in silence while paused and `look` was read; First unread read "Apple one"; a search for apple read the same line; Return to live put focus back in the command box with the draft kept. Answers to four commands came in 0.3 to 0.8 seconds.
- [x] Publish: `gh pr create --repo MongooseMoo/react-client`. Done when the PR's checks are green. | Evidence: PR 344 opened, its checks passed.
- [x] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged and issue 321 closed. | Evidence: PR 344 merged and issue 321 closed.

# Pause reading, search history, copy what was heard (issue 321)

## Goal

What the player reviews, copies or opens is the line they chose, however much arrives meanwhile. They can stop the automatic reading, find the first thing they missed, and search what is kept.

## State

Branch `feat/review-reading`, worktree `C:\Users\Q\code\react-client-review`. Built, tested and tried live, with master (including 319) merged.

## Decisions and why

- A second Ctrl+N or Alt+N copies the line the first press read. It does not look up "newest" again.
- Pausing (Alt+Shift+M) stops game lines and channel speech. Errors, connection changes, the client's own messages and requested review still speak. Lines that come within 1.5 seconds of the player's own command are read, because nothing in the protocol says which lines answer a command.
- Unread starts at the first game line that arrives while reading is paused, or while an earlier line is under review in the output. Channel messages count while reading is paused.
- A bookmark is a flag on the line or message, so it is saved and dropped with it.
- Channel history was saved under one key for the whole browser, so the next player to sign in saw the last one's messages. It is now kept per player, as output is. History saved under the old key belongs to nobody known, so it is not loaded, as was done for output.

## Surprises

The shared test setup replaces the browser's storage with one that keeps nothing, so a test that saves and reloads needs its own.

The first live run counted the answer to `look`, which had just been read, as seven new lines. Lines read during a pause are no longer counted.

## Next step

First open step above.
