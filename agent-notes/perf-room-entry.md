<!-- codex-stop: 01a2b3df-f345-7423-a753-11ec1a4c998f -->
- [x] Publish and merge the Rust WASM worker | Evidence: PR #361 passed CI and merged with two parents. The merged tree equals the tested branch.
- [x] Measure and improve remaining entry latency | Evidence: All 15 paired fully lit frame times improved over the first merge.
- [x] Test changes in the component and browser | Evidence: 6 component tests passed and RGB matched for every pair.
- [ ] Publish the follow-up and pass CI
- [ ] Verify follow-up merge and automatic deployment
# Goal
Q requested the worker PR and merge, then further performance work.
## State
The first merge is in master. Started here from that merge. Q lifted the prior hold for the WASM branch. The deployed client contains the merge revision and serves the tested WASM binary.
## Decisions and why
On the first merge, RoomLayout3D.tsx:280 skipped all work during shader compilation and line 313 started lighting only after the first draw. The component test reproduced zero lighting jobs while compilation was pending. Start the existing job once on a drawable frame while compilation is pending. Keep direct drawing first when shaders are ready. The worker still takes its snapshot on the following frame, with the same cancellation and unchanged solver.
## Surprises
The first and fully lit image can now be the same frame. The six component tests include either completion order, synchronous fallback, replacement, unmount and input coalescing. The harness marks readiness before the readback, including when both coincide.
## Measurements
Edge with D3D11, Dollhouse at 960 by 720. Five alternating pairs of fresh browsers, in each browser the same three local layouts in order. Median milliseconds per room from layout decoding after imports through a pixel readback. Excludes network and login. The final frames matched on every RGB channel in all 15 comparisons. Machine load varied. Some individual first frames took longer. See schedule.mjs and baseR1 through baseR5 and fasterR1 through fasterR5 in C:/Users/Q/3d-research-1226.

| Room | Worker sent before / after | First frame before / after | Fully lit before / after |
| --- | --- | --- | --- |
| Living Room 25828 | 1797 / 636 | 1775 / 1613 | 2252 / 1660 |
| Orchard 46964 | 382 / 74 | 359 / 343 | 759 / 417 |
| Laundry 1770 | 157 / 35 | 147 / 147 | 416 / 289 |

## Next step
Publish the follow-up, watch checks, merge, and verify the automatic deployment.
