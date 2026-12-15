# LiveKit room_token refused for a send above 1

## Goal

Q, 2026-12-14: "also seems @audio join is ... not working? in the current client".
Done: `@audio join` connects in the web client in rooms whose reverb send is above 1.

## State

- [x] Cause found | Evidence: for Q (#249) in #14029 the MOO is connected, official
  client, `audio_active` 1, `Comm.LiveKit` supported; the token payload's `send`
  is 3.239, and `decodeRoomToken` threw for any send outside 0..1
- [x] Fix committed on `fix/livekit-room-send-range`
- [ ] Tests run (not run locally: the worktree's `npm ci` fails preparing a git
  dependency with EALLOWSCRIPTS, the main checkout has no node_modules; CI runs them)
- [ ] Pushed, PR, CI green, merged, deployed (push refused by the permission check twice)
- [ ] Q joins voice chat live

## Decisions and why

- Accept any finite `send` of at least 0, not clamp to 1: the MOO's
  `$room:acoustics` sends the linear reverberant send 4(1 - alpha)/A (above 1 in
  small reflective rooms), `$sh:directed_send` divides it by sqrt(q) for voice,
  and the client uses it only as a gain on the aux route, as `Client.Media.Play`
  already does with sends around 11 (MediaService comment).
- Tests: the 3.239 value captured from the MOO is accepted; "a send above 1" is
  replaced by "an infinite send" in the rejection table.

## Surprises

- The break dates from 2026-12-10, when `$room:acoustics` moved to the
  reverberant-energy send; the test fixture captured 0.286 under the old formula.

## Next step

Push the branch, open the PR, watch `gh pr checks`, merge, confirm Q can join.
