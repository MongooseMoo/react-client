Plan: "turn this into issues and make it happen"

- [x] Tests: `npx vitest run src/failures.test.ts src/client.test.ts src/gmcp src/logging src/stores src/map src/components/preferences.test.tsx src/App.test.tsx` and `npx tsc --noEmit`. Done when all pass. | Evidence: 1,107 tests passed and tsc printed nothing.
- [x] Try it live: `node silent-live.mjs`. Done when lines the browser refuses to speak at sign-in reach the live region. | Evidence: at a guest's sign-in with every line read aloud and no key pressed, the browser refused all 74 lines. Master announced only "Connected"; this branch announced the lines too.
- [ ] Publish: `git push`, `gh pr create`. Done when the PR is open and its checks pass.
- [ ] Merge: `gh pr merge`. Done when GitHub shows it merged and issue 80 closed.

# Tell the player about failures that were silent (epic 80)

## Goal

Q: "turn this into issues and make it happen". Epic 80: nothing the player relies on fails without telling them.

## State

Built. Issues 60, 72 and 74, named in the epic, are closed. Its double-reading item is already fixed on master: a line the browser speaks is not announced (`browserSpeechOwned`).

## Decisions and why

- `tellFailure` writes to the output, which is announced. It says each thing once until that thing works again, because a broken log fails on every line.
- When the browser refuses to speak a line, the line goes to the screen reader. The line had been taken from it on the promise of speech.
- Not told: a sound that does not load (it is in Audio diagnostics), and malformed or unknown protocol messages. A player can do nothing with either.

## Surprises

- The voice preview said "Voice preview finished" when the voice had failed.
- Playwright's page queries count as a key press, so the live check must wait without touching the page.

## Next step

The first open box above.
