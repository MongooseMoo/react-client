# Remove sign-in from the page address

## Goal
Q, 2026-12-11 (Mongoose account work, item 2 "close the security holes"): remove the web client's `?username=&password=` sign-in, which put passwords in the address bar, history, bookmarks and server logs. Push and PR not ordered.

## State
- `src/App.tsx`: the effect that typed `username` then `password` from the URL once connected, and its `autoLoginAttempted` ref, are deleted.
- Consumers moved to typing `guest` at the login prompt once `window.mudClient.connected`: `tests/browser/property-browser-live.spec.ts`, `scripts/take-screenshot.mjs`, `CLAUDE.md`.
- `AutoLogService.sanitizeLogUrl` still redacts `username`/`password` in logged URLs: old bookmarks can still carry them.
- New test `App.test.tsx` "never signs in from username and password in the page address": fails on the old App.tsx, passes now; App tests 10/10; typecheck clean.

- Q, 2026-12-11 ("I reckon so"): `?guest` signs in as a guest. `src/App.tsx` sends `guest` once per page load when connected and the address has `guest`; never reads a username or password. Test "signs in as a guest once from ?guest" (once, not again on reconnect). Screenshot script, live property-browser spec and CLAUDE.md use `/?guest`. App tests 11/11, typecheck clean. Live: headless Chromium on the dev server (port 5179) against mongoose.world sent `guest\r\n` once, sessionReady true; the MOO shows Anadolu_Guest #2272 disconnected at the check's @quit (22:37:30 UTC).

## Surprises
- `npm ci` fails with EALLOWSCRIPTS: `allow-scripts=@anthropic-ai/claude-code` in the user `.npmrc` leaks into the inner install npm runs to prepare the git dependency `@xrnavigation/webaudio-tinysynth` (npm/cli bug, fix #9937 pending). Worked around for one run with `npm_config_userconfig` pointing at a copy of `.npmrc` without that line.

## Next step
Push and PR when Q orders it.
