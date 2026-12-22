Plan: "turn this into issues and make it happen"

- [x] Actions go out as written, only the command box uses Autosay, drafts are set aside and a failed send keeps its text, with tests: `npx vitest run src/drafts.test.tsx src/clientBrowserSessions.test.ts src/components/input.test.tsx`. Done when they pass and `npx tsc --noEmit` is clean. | Evidence: 696 passed in those files, the other component tests and the key and walk tests; tsc exit 0.
- [x] Try it live: `node literal-live.mjs`. Done when, with Autosay on, an exit button moves the guest and a typed line is said. | Evidence: in George Street the typed line went as "say testing, one two", and the west exit button as "west"; the game answered "You walk west toward the west side". The script ended before the guest reached the next room. A two-line draft stayed, was set aside and came back from the palette.
- [x] Publish: `gh pr create --repo MongooseMoo/react-client`. Done when the PR's checks are green. | Evidence: PR 343 opened, its checks passed.
- [x] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged and issue 319 closed. | Evidence: PR 343 merged and issue 319 closed.

# Literal actions and unsent drafts (issue 319)

## Goal

With Autosay on, only what the player types is said. Exits, walks, item actions, Interact, server keys and menu answers go out as written. No action or failed send loses what was in the command box.

## State

Branch `fix/literal-actions`, worktree `C:\Users\Q\code\react-client-literal`. Built, tested and tried live.

## Decisions and why

- `sendCommand` is literal for every caller; `sendInput`, used only by the command box, applies Autosay. The other way round, every new caller has to remember to opt out.
- The input store keeps drafts set aside, newest last, with their selection. Interact already keeps and restores its own draft, so it is left as it is.
- A refused send leaves the text in the box. An away send is asynchronous, so the box empties at once; if it is refused, the text goes back, or is set aside when the player has started something else.
- An away request that got no clear answer (a timeout, no network, a server error) is reported as possibly delivered, and nothing is put back.

## Surprises

- Interact emptied the box with `clear()`, which now also drops drafts set aside (it is the sign-out clear). It uses `setText("")` instead.
- A server error (5xx) on an away command counted as a refusal; it is now reported as possibly delivered.

- The first live run took a repeated Room.Info for the move, so its test line was said in the Parlor. The script now checks the page title first.

## Next step

First open step above.
