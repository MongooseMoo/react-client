# fix/media-fade-out-before-end

## Goal
A `Client.Media.Play` with `fadeout` fades streamed music out before it ends. Q heard a hard stop instead (2026-12-22).

## State
Waits for a Cacophony release with `Playback.setMediaRegion` (ctoth/cacophony#314). Until `package.json` and the lockfile name that release, CI fails here: the installed 0.45.0 has no such method.

## Decisions and why
- Q (2026-12-22): fix it in Cacophony, not with timers here. The first version of this branch did the timing in `MediaService`.
- The client's own segment timers are gone. A streamed voice gets its window with `setMediaRegion`, and Cacophony ends, repeats and fades it from its playhead. Pause, stalls and slow loads need no code here.
- Decoded sounds still use sprite regions.

## Surprises
- The old timer counted from the Play, not from when the stream began, so a slow load cut a clip short.
- The MOO had its own fault: `$sound:update()` without field names sends nothing, so audio-play fades never left the server. Fixed there the same day.

## Next step
Q releases Cacophony. Then `npm i cacophony@<version>`, run CI, merge (this deploys), and listen to a clip with `fadeout` in the MOO.
