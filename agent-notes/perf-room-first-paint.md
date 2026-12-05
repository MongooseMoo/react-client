# Goal

Give the live room a paint opportunity before its first bounce-light probe. Open a PR.

## State

The live component schedules the bake after its first WebGL and label draw. Preview and lighting verification start the bake immediately. Regression tests cover draw order, repeated requests, room replacement and cancellation.

## Decisions and why

The initial environment capture still lights the first frame. The room already tracks the last scene drawn, which identifies when to start the new room's bake. A room replaced before it draws never schedules a probe.

## Measurements

Eight-person fixture, 1920 × 1080, headless Edge on a GTX 1050 Ti. Three fresh browser launches per version and a second page in each browser. Times start immediately before mounting the component. First contentful paint uses the browser's Paint Timing entry. Keyboard delay runs from a timestamped DevTools key event to its document capture handler. Bake completion includes the initial environment capture, first draw and all six lighting passes.

| Median across trials (ms) | Master fresh | Change fresh | Master repeat | Change repeat |
| --- | ---: | ---: | ---: | ---: |
| First contentful paint | 1564 | 1197 | 359 | 346 |
| Worst keyboard delay per trial | 892 | 572 | 165 | 164 |
| 95th percentile keyboard delay per trial | 711 | 461 | 100 | 53 |
| Full lighting complete | 4344 | 4384 | 2940 | 3291 |

## Surprises

Fresh-entry gains were larger than repeat-entry gains. The first probe began after the first draw on all six changed entries. Browser composition can overlap the next frame's callback. Full lighting completed later in the median trial for both entry types.

## Merge resolution

The room test mock exposes both the deferred bake from PR #292 and the environment and call tracking used by PR #295. The live render starts the bake after drawing a new scene. Occupant-only updates that reuse the scene also reuse its lighting.
