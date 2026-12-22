Plan: "turn this into issues and make it happen"

- [x] Reproduce in tests: `npx vitest run src/components/personalDataOwnership.test.tsx` on the old code. Done when the new tests fail there | Evidence: 5 of 20 failed on master's output.tsx, personalDataStore.ts and outputStore.ts.
- [x] Fix it: `npx vitest run src/components/personalDataOwnership.test.tsx src/components/output.test.tsx`. Done when all pass and `npx tsc --noEmit` is clean | Evidence: 66 of 66 passed, tsc exit 0.
- [x] Sign in as a guest with the fixed client on the live server: `node arrival-local.mjs`. Done when the first room is still in the output pane afterwards. | Evidence: 3,249 characters still in the output 15 seconds after sign-in, first room and welcome text included.
- [x] Publish: `gh pr create --repo MongooseMoo/react-client`. Done when the PR's checks are green. | Evidence: PR 337, checks passed.
- [x] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged and issue 331 closed. | Evidence: PR 337 merged, issue 331 closed.
- [x] Check the released site as a guest: `node arrival.mjs`. Done when the first room is still in the output pane on client.mongoose.world. | Evidence: 3,253 characters on client.mongoose.world, first room included.

# Keep the arrival text at sign-in (issue 331)

## Goal

Text the server prints on a connection before it names the player stays on screen after sign-in.

## State

Branch `fix/keep-arrival-text` off origin/master, worktree `C:\Users\Q\code\react-client-arrival`. Its node_modules is a junction to react-client-interact-320's (same lock file).

Written: the change in `src/components/output.tsx`, `src/stores/personalDataStore.ts` and `src/stores/outputStore.ts`, with tests in `src/components/personalDataOwnership.test.tsx`.

## Decisions and why

- The output marks the first line id of each connection. At sign-in, lines from there on go to the new player; earlier lines stay with the previous one.
- The mark is dropped once a player is confirmed, so a later switch of player on the same connection still clears everything.
- Commands typed before sign-in are dropped, as they were before: they can hold a password.
- The previous player's log is saved without the new connection's lines when a different player signs in.
- Queued output is delivered before a connect and before a sign-in, so each line is judged by when it was printed.
- Output ids no longer restart on a reset. The output skips ids it has passed, so a reset it did not see (a visitor change before anyone signed in) would hide the lines that followed.

## Surprises

- Every player lost the arrival text on a fresh page load by this code, not only guests.

## Next step

Tests, PR, merge, then check the live site as a guest.
