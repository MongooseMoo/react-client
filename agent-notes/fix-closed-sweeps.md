<!-- codex-stop: 01a27695-c34c-7742-a2f3-ddc66317e1cf -->
- [x] Remove the seam on the two new closed rings and check the client rendering. | Evidence: The actual ring fixture failed the closed-surface check before the change. All 19 shape tests passed after it. The private Chromium preview shows continuous inner and outer curves for both rings.

## Goal
Give smooth tubes that loop back to their starting section a continuous surface.

## State
The live inflatable ring #23252 showed a split in its outer curve in the stock preview.

## Decisions and why
Join matching ends of smooth sweeps. Open paths keep their ends. Keep the MOO's shape and physical measurements.

## Surprises
The client capped both ends of the same loop, crossing the inside of a hollow ring.

## Next step
Follow CI, merge and production verification in the hub visual-world-plan note.
