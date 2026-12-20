# Browser-session CI hang: second tab never controlled by the service worker

Plan: "issue 1665 resolve!"

- [x] Find where the hang stops: `gh api repos/MongooseMoo/react-client/actions/jobs/156108583156/logs` | Done when the last progress line is known | Evidence: "Tab 2 waiting for a service worker controller" at 06:41:59, cancel at 06:59:50 (PR 318's first run)
- [x] Reproduce it: `node scripts/race-old.tmp.mjs` (temporary copy, precache requests +2 s, second tab's page +5 s) | Done when the old order hangs there | Evidence: exit 124, last line "Tab 2 waiting for a service worker controller"
- [x] Fix the order: `node scripts/race-new.tmp.mjs` and `node scripts/check-browser-sessions.mjs` x3 | Done when both pass | Evidence: forced race passes; plain check 3/3
- [ ] Commit, push, PR, CI green, merge: `gh pr checks <n> --watch` | Done when merged

## Goal

Found while resolving MOO issue 1665 (react-client PR 318): the "Verify production browser sessions" CI step hung until the 20-minute job limit; it also stopped run 46232557133 (2026-11-29).

## Cause

The first tab's app registers the service worker after load (src/index.tsx registerSW). If the worker activates while the second tab is still loading, clients.claim() skips that tab (Service Worker spec, claim() steps: "If client's execution ready flag is unset ... continue"), and a page whose load started before a worker was active stays uncontrolled. scripts/check-browser-sessions.mjs then waited forever for that tab's controllerchange.

## Fix

The script waits for the worker to control the first tab before opening the second, so the second tab's load goes through the active worker. Assertions and later waits unchanged.
