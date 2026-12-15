# LiveKit room_token refused for a send above 1

## Goal

Q, 2026-12-14: "also seems @audio join is ... not working? in the current client".

## Cause

`decodeRoomToken` (`src/gmcp/Comm/LiveKit.ts`) threw for a `send` outside 0..1,
so the token never reached `useLiveKitStore` and the client never joined. Since
2026-12-10 the MOO's `$room:acoustics` sends the linear reverberant send
4(1 - alpha)/A, which is above 1 in small reflective rooms: Q's room #14029 sends
4.148, and the voice token carries 4.148 / sqrt(1.64) = 3.239.
`Client.Media.Play` already takes such sends (MediaService notes about 11 in a
small room); the send is only a gain on the aux route.

## Change

Accept any finite `send` of at least 0. Tests: the 3.239 value captured from the
MOO is accepted; an infinite send is refused.

## State

Committed. Tests not run locally (the worktree's `npm ci` fails preparing a git
dependency with EALLOWSCRIPTS, and the main checkout has no node_modules); CI on
the PR runs them. Push was refused by the permission check: it waits for Q's order.

- [ ] CI green on the PR, merged, deployed
- [ ] Q joins voice chat live
