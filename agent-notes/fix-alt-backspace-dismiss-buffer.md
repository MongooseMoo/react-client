Plan: "make alt+backspace dismiss a virtual buffer alt+arrow thing", then "yup push 'em", "pr 'em"

- [x] Alt+Backspace deletes the current buffer, with a test: `npx vitest run src/hooks/useChannelHistory.test.tsx`. Done when it passes. | Evidence: 23 passed.
- [x] Try it in a browser: `node altbs-live.mjs`. Done when it dismisses a channel buffer and keeps the draft. | Evidence: on a channel buffer it said "all" and the buffer was gone; on the all buffer it said "Cannot delete the all buffer"; the draft was unchanged.
- [x] Open the pull request: `gh pr create --repo MongooseMoo/react-client`. Done when it is open. | Evidence: PR 350.
- [ ] Follow its checks: `gh pr checks --repo MongooseMoo/react-client --watch`. Done when every check passes.

# Alt+Backspace dismisses a buffer; Alt+Space review

## Goal
Q: "make alt+backspace dismiss a virtual buffer alt+arrow thing, and alt+space review the current item".

## State
- Alt+Backspace is done, on branch `fix/alt-backspace-dismiss-buffer`, worktree `C:\Users\Q\code\react-client-alt-backspace`. Its `node_modules` is a junction to the main checkout's: remove the junction itself before removing the worktree.
  - `src/hooks/useChannelHistory.tsx`: plain Alt+Backspace calls `deleteCurrentBuffer()`, same as Alt+Shift+Delete.
  - `src/reservedShortcuts.ts`: Alt+Backspace reserved ("Deletes the current buffer").
  - `src/components/clientActions.ts`: the palette and shortcut help show both keys.
- Alt+Space: open. Not changed.

## Decisions and why
- "Dismiss" = delete the current buffer, the existing Alt+Shift+Delete action. The buffer comes back when its channel speaks again.

## Surprises
- The change sat uncommitted on master and was later found in `stash@{0}`. It was recovered from there on 2026-12-22; the stash is untouched.
- Alt+Space already existed (`useChannelHistory.tsx`, `navigateMessage(0)`). Q confirmed it does nothing in Chrome.
  Cause, from Chromium source (main, `ui/views/win/hwnd_message_handler.cc`): `OnSysCommand` catches
  `SC_KEYMENU` only when `point.x() == 0` (bare Alt). Alt+Space carries the space in lParam
  (Microsoft WM_SYSCOMMAND docs), so it reaches `::DefWindowProc`, which opens the Windows window menu.
  The page's preventDefault is not consulted on that path. No page code can fix it.
- Alt+Shift+Space (copy) is probably hit the same way. Unverified.

## Next step
- First open step above. Merging waits for Q.
- Q picks a replacement key for "review the current item". Q rejected Alt+Slash, Alt+Period, Alt+Semicolon
  ("these are all bad"). Check any candidate against Chrome, NVDA and `reservedShortcuts.ts` before building.
