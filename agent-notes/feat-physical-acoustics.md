# Physical acoustics in the client

## Goal
Present the MOO's physical-acoustics wire with Cacophony 0.38: per-voice `bandGains` (air absorption times door and wall transmission) replacing `occlusion`, FDN reverb `decayTimes` (eight bands), a gliding `pitchSemitones`, and first-order early reflections from `Client.Spatial.Scene.acoustics`. The hub plan is `agent-notes/physical-sound.md` in the Mongoose hub.

## State
Built and tested locally: `npx tsc --noEmit` clean, the changed test files pass. `package.json` asks for `cacophony ^0.38.0`; the lockfile still pins 0.35.0 until 0.38.0 is published, so `npm ci` fails until then.

## Decisions and why
- Band gains: `src/audio/bandGains.ts`; glide 150 ms on a playing voice, set before the first sample on a new one; a Play without the field is all ones. EffectsSupport advertises `bandGains` when the engine's Playback has `setBandGains`.
- Pitch: Cacophony's `Sound.playbackRate` setter is immediate, so the rate lives on the client's sound (`pitchRate`) and goes to each Playback with `setPlaybackRate` (150 ms glide while playing, at once otherwise).
- Reverb presets: eight T60s computed from the old engine's (decayTime, damping) so each keeps its sound; the method is in the comment in `effects/presets.ts`. The plate reverb uses the 1 kHz band when it has no `decayTime` of its own.
- Effect params may be lists of numbers (needed for `decayTimes`); `send` may exceed 1 (the MOO sends a calibrated room send).
- Early reflections (`src/audio/earlyReflections.ts`): image gain = distance law at the image path divided by the law at the direct path, because the engine's image tap feeds the voice's gain node, which already carries the direct distance gain. Image band gains = surface reflection times the voice's band gains (the tap is before the voice's band stage). Limited to the 8 nearest HRTF voices (Cacophony's CPU measurement). Outline rooms: wall images need their reflection point on the edge; floor and ceiling images need it inside the outline.

## Surprises
- The decoder had capped `send` at 1 and rejected list params; either would have rejected the MOO's live packets.
- Four tests mock `cacophony` wholesale; their mocks now export `OCTAVE_BAND_COUNT`.
- `npm ci` in a fresh worktree fails on this machine: the git dependency `@xrnavigation/webaudio-tinysynth` is prepared by a nested install that rejects the user npmrc `allow-scripts`.

## Next step
Publish Cacophony 0.38.0, regenerate the lockfile, open the PR. Not done: Automate cannot ramp `decayTimes`; image band gains reuse the direct path's air loss.
