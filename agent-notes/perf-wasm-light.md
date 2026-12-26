<!-- codex-stop: 01a2b3df-f345-7423-a753-11ec1a4c998f -->
- [x] Plan the Rust WASM worker and first draw | Evidence: plan below, checked the production renderer, preview, lighting and browser tests and Three r187 atlas shader.
- [x] Implement the portable solver, worker, lighting and first draw | Evidence: room-light, roomLight.worker.ts, roomBounce.ts, roomPost.ts and RoomLayout3D.tsx run together in Edge.
- [x] Verify lighting, lifecycle, packaging and measure frame and lighting costs | Evidence: 98 client tests, 3 Rust tests, Chromium photometry, Vite build, offline production worker and Edge runs below.
- [x] Commit local implementation and evidence | Evidence: git log shows the lighting worker commit on perf/wasm-light. The worktree was clean and one commit ahead of origin/master.
# Goal
Q asked to plan and fully execute the WASM worker proposal. The earlier PR remains on hold.
## State
Local implementation complete. Rust fmt, strict clippy, three native tests, TypeScript and 98 Vitest tests pass. Production build, online/offline worker and browser photometry passed with the final module. No remote writes.
## Decisions and why
Keep direct light, shadows and interaction local. Replace the repeated cube captures, including the synchronous pair at entry. Keep the existing photometric test.
## Surprises
Use the locked paper-reader plugin scripts. The alternate installation has identical instructions but lacks script locks.
The first worker prototype took 3.87 seconds total on 25828, of which 1.87 seconds blocked the main thread in the final reflection capture. Replaced that capture with a Rust prefiltered room cube. Three native tests pass. Six diffuse-only passes measured 30.59 lux (8.8% low) and twelve 30.93. Including hemispherical metal and dielectric reflection gave 33.35 lux within the unchanged 6% limit in the intermediate browser build.
## Measurements
Files under C:/Users/Q/3d-research-1226. Read Ramamoorthi and Hanrahan (2001), pp. 1–4, notes in papers/. The browser test measures 33.48 lux against 33.54, with zero scene draws, no new shader programs during the update and no GL error. The service worker supplied the same production lighting results online and offline. The replacement fixes missing shadow disposal (the regression test originally got zero disposal calls). Surface-area partitioning cut Living Room worker compute from 1,453 to 311 ms in repeat.json and sah.json.

Edge, ANGLE D3D11, GTX 1050 Ti, 960 by 720. component.mjs mounted the actual Dollhouse with local layouts. The clock starts before decoding and placing, after imports. A one-pixel readback follows each measured draw. Separate browser launches for master and the local implementation, one sequence each, no network or sign-in time. These are observations, not latency bounds. See old-component.json and compiled-component.json.

| Room | First frame ms before / after | Fully lit ms before / after | Return first / full ms | Key-turn median / p95 ms after |
| --- | --- | --- | --- | --- |
| Living Room 25828 | 3631 / 1133 | 47679 / 1484 | 142 / 486 | 17.6 / 18.6 |
| Orchard 46964 | 800 / 265 | 82360 / 538 | 86 / 358 | 17.6 / 18.3 |
| Laundry 1770 | 154 / 106 | 7429 / 310 | 36 / 244 | 17.6 / 18.2 |

The key-turn measure is the interval between animation frames while dispatching ArrowRight, 60 samples after warmup. Before medians 17.2 to 17.5 ms. No 16 ms claim. The first room still costs the most. The Rust approximation changes reflections and indirect shading. Nine paired preview views had mean maximum RGB channel deltas of 3.7 to 6.6 levels in the initial worker cube comparison.
## Next step
Stopped at local delivery. Publication remains on hold. Precommit passed after fixing the existing return value in the Vite importer traversal. The four files reporting warnings had matching counts by rule and file on origin/master.
## Plan
1. Measure master with a first-frame draw and readback in the preview before the bake.
2. Rust library with a triangle bounding volume hierarchy, deterministic spherical rays at relocated probes, shadowed direct diffuse radiance and six iterations reusing ray hits and sampling the previous irradiance grid. Project incoming light into nine RGB harmonics as in equations 3 and 10. Check analytic cases natively.
3. Draw direct light immediately. Snapshot staged visible room geometry and lights after first draw, transfer owned arrays to a dedicated worker. Terminate it when replaced. Ship the compiled WASM alongside source so npm builds remain self-contained.
4. Load results into the seven padded half-float volumes consumed by Three, refresh reflections once and dispose owned GPU targets. Keep people out of static lighting. Preserve the direct view on worker failure.
5. Exercise real worker in browser photometry test, lifecycle in component and grid tests, preview measurements and production build. Compare time to first readback, completion, busy time, stalls and visual quality. Optimize remaining stalls.
