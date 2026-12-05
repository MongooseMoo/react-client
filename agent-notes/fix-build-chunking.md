<!-- codex-stop: 01a235cc-fe29-7d90-abe7-c32e4f50d508 -->
- [x] Isolate the work in a dedicated worktree | Evidence: `git worktree list` shows `react-client-build-chunking` on `fix/build-chunking`.
- [x] Improve the oversized production chunks and measure their sizes | Evidence: Vite output has only the generated haptics module above 500 kB.
- [ ] Open the pull request.
- [ ] Verify the pull request's production build and checks.

# Production build chunking

## Goal

Improve the chunking flagged by the Vite production build in a separate worktree and open a pull request.

## State

The `fix/build-chunking` worktree starts from current `origin/master`. No open pull request overlaps the build configuration. The [baseline production run](https://github.com/MongooseMoo/react-client/actions/runs/46248975540) lists four chunks above 500 kB: the app entry (808.23 kB), the 3D room (829.21 kB), voice chat (593.35 kB), and the haptics dependency (5,046.22 kB).

The local production artifact has a 488.30 kB entry, a 320.07 kB startup vendor chunk, separate 221.24 and 358.70 kB Three.js chunks, a 252.68 kB 3D room, a 98.62 kB voice interface, and a 494.65 kB LiveKit SDK. Startup JavaScript, including Workbox registration, measured 813.54 kB before and 814.14 kB after on the same machine. The haptics artifact measured 5,046.22 kB in both builds.

`node scripts/check-audio-cache.mjs` passed against the production artifact on a private Windows desktop. The check confirmed 17 optional features and 18 audio chunks stayed out of startup and installation and loaded on demand and offline.

## Decisions and why

- Group vendor modules that have a static import path to the app entry. Include the Vite preload and CommonJS helpers in that group so its consumers never import the app entry through the helpers.
- Split Three.js core and WebGL and the LiveKit SDK at existing module boundaries. The production cache check imports the 3D room after service worker installation and again offline. Its manifest walk includes the room's Three.js dependencies in the startup and precache assertions.

## Surprises

The haptics dependency ships a 5 MB generated JavaScript module. The client already imports it on demand when haptics is enabled and excludes it from service worker precache. Rollup splits at module boundaries, so that file requires an upstream package format change to split safely. Retain Vite's 500 kB warning threshold and report any remaining warning.

The workstation's npm 11.19.1 failed to prepare the Git dependency with `EALLOWSCRIPTS`. Running the fixed npm 11.21.3 directly installed the locked dependencies in the worktree with `npm ci --ignore-scripts --no-audit --no-fund`. [npm issue](https://github.com/npm/cli/issues/9783)

## Next step

Open the PR and verify the hosted build log and CI.
