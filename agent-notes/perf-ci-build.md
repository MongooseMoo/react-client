# CI and build performance

## Goal

Reduce React Client CI and build times while preserving checks, build behavior, and deployment behavior. Work in the separate `perf/ci-build` worktree.

## State

Implemented in `C:/Users/Q/code/react-client-ci-build` on `perf/ci-build`, based on `origin/master`. CI overlaps Chromium provisioning with Vitest and the existing Living Room lighting test with the browser-session and recovery checks. Both groups wait for the background command and fail if either foreground or background work fails. The recovery journey advances the browser clock through the real 15-second timeout and still requires one reconnect, owner restoration and a successful follow-up ping. The normal minified build uses a token-boundary map for commit comments. Development, explicit sourcemaps and unminified builds use the original transform.

Local verification used the hosted Node and npm versions. Actionlint, zizmor, Bash failure-path checks, the recovery journey and the real Chromium lighting check passed. Recovery went from 29.2 to 12.9 seconds. Lighting and recovery passed together in 51.4 seconds. Two interleaved pairs comparing the final Vite transform against the original averaged 18.9 to 16.8 seconds wall time. All 96 files in `dist` matched byte for byte in all four builds and in the final `npm run build`. The two existing Rollup diagnostics retained their original line and column.

## Decisions and why

Preserve every check and its assertions, separate browser contexts, the Playwright version and Chromium modes, the production build and service worker behavior, workflow triggers, and deployment of the exact checked artifact. The manual Safari decode probe is a separate experiment from the PR and master build path.

The latest 30 runs contain 16 successful PR runs (177–373 seconds, median 245) and 11 successful master runs (224–307 seconds, median 242, including deploy). In 14 sampled job logs, step ranges were 52–102 seconds for Vitest, 17–40 for Chromium setup, 30–33 for session ownership and recovery, 18–25 for accessibility, 7–18 for npm install, 5–10 for typechecking, and 10–22 for workflow audits.

Baseline examples: [latest master run](https://github.com/MongooseMoo/react-client/actions/runs/46225083695/job/141228206105), [matching PR](https://github.com/MongooseMoo/react-client/actions/runs/46224645488/job/141226841658), and [earlier PR before the bounce regression joined CI](https://github.com/MongooseMoo/react-client/actions/runs/46190423710/job/141119703654).

The [current master baseline](https://github.com/MongooseMoo/react-client/actions/runs/46228999253) ran 230 Vitest files and 3,586 tests. The lighting regression occupied 52 seconds, the recovery journey 27 seconds, and the main Vite build 8.91 seconds. Keeping the existing runner and Chromium provisioning avoids adding an image download, another runner, or a cache. Both concurrent commands must succeed before the first browser check.

## Surprises

The latest master log shows 60 seconds between starting the Living Room light-bounce test and starting the next test. `src/map/roomBounce.ts` spreads the bake over animation frames for interactive use. The regression checks the final rendered illuminance. The latest master also spent 26 seconds installing Linux browser dependencies before the first browser download. The PR and master samples measured about 10.3 and 8.7 seconds respectively for the main Vite build, plus about 0.2 seconds each for the separate service worker build. Production builds already run once per workflow, and Pages publishes the checked artifact. In the latest master run, Vitest reported 229 files and 3,585 tests.

The Vite CPU profile showed that `vite-plugin-commit-hash` generates per-character maps for JS and CSS just to prepend a comment. Omitting the comment changed generated JavaScript filenames and the precache manifest. Keeping the comment without a map shifted diagnostic lines. The final transform keeps the plugin's exact prefix and maps token boundaries with the existing locked MagicString version. A faster test-only lighting scheduler saved under two seconds in one local comparison. The final workflow retains the existing lighting scheduler and overlaps the original check with independent browser work.

## Next step

Verify the pull request on GitHub Actions and compare individual stages to the master baseline before merging. Keep the full Vitest suite and current browser runtime settings unless hosted measurements justify tuning.
