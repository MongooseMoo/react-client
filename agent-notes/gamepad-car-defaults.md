# Game controller defaults for every vehicle axis (MOO issue 1665)

Plan: "issue 1665 resolve!"

- [x] Failing tests for a car layer, a gunner layer under a saved assignment, and every axis name: `npx vitest run src/gamepad` | Done when the new tests fail on master | Evidence: 4 failed, 11 passed before the change
- [x] Fix `standardAssignment` and `assignmentFor` in src/gamepad/axes.ts: `npx vitest run src/gamepad` | Done when all pass | Evidence: 15 passed; biome lint clean
- [ ] Commit, push, open the PR, CI green: `gh pr checks <n> --watch` | Done when every check passes
- [ ] Merge and deploy: `gh pr merge`, then the deploy run | Done when the live bundle at client.mongoose.world has the steer default
- [ ] Close MOO issue 1665 with the evidence | Done when it reads done

## Goal

Q, 2026-12-20: "issue 1665 resolve!". Issue 1665: a game controller does nothing in a car, because standardAssignment had no steer or speed.

## State

The MOO's console axismaps (read live): #64761 sends pitch, bank, turn, climb, trim, throttle, steer, speed, xy, z and a ship's speed; the gunner's controls #12459 send traverse and elevation. Only the first five, plus throttle, had defaults.

## Decisions and why

- Fixing the class, not only the car: ship helm xy/z and gunner traverse/elevation had no default either.
- Left stick side to side for steer/xy/traverse, pulled back for z/elevation (as pitch: pull back raises), right stick forward for speed (as throttle).
- Trim stays unassigned: no spare standard axis that does not collide with pitch on the same layer.
- A standard pad's saved assignment is laid over the standard one; before, one hand assignment dropped every default. Preferences has no unassign, so nothing is lost.

## Surprises

- `biome format` reports all four gamepad files on master as well; CI runs only `biome lint`.
