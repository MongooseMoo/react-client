# Do not reconnect while the server lags

**Goal.** Q, 2026-12-31: web clients reconnect whenever the server lags; wait "up to 60".

Plan: "maybe do it up to 60? makke it better this is obnoxious"

- [x] Test the 60-second reconnect timer: `npx vitest run src/ConnectionLatency.test.ts`. Done when every case passes, including a server that answers after 27 seconds. Evidence: 8 passed.
- [x] Test the client around it: `npx vitest run src/client.test.ts`. Done when every case passes. Evidence: 59 passed.
- [x] Check types: `npx tsc --noEmit`. Done when it exits clean. Evidence: clean.
- [x] Publish the branch: `gh pr create --repo MongooseMoo/react-client`. Done when the pull request is open. Evidence: pull request 364.
- [x] Update the browser recovery check to 60 seconds: `node scripts/check-client-recovery.mjs`. Done when it passes on a production build. Evidence: passed.
- [ ] Pass CI: `gh pr checks --repo MongooseMoo/react-client --watch`. Done when every check is green.
- [ ] Merge: `gh pr merge --repo MongooseMoo/react-client --merge`. Done when GitHub shows it merged.
- [ ] Check the live site: `curl https://client.mongoose.world/`. Done when the served script has the 60-second timer.

**State.** `ConnectionLatency` closed the connection after 15 s without a `Core.Ping` reply. The game answers pings, so a 27 s freeze on 2026-12-29 dropped three players whose connections were fine. The reconnect now has its own 60 s timer; the status bar still says "no reply" at 15 s.

**Decisions.** A reply before 60 s cancels the reconnect. The 4 s check when a tab or network comes back (`probeLiveness`) is unchanged.
