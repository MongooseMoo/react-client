# fix/media-fade-out-before-end

## Goal
A `Client.Media.Play` with `fadeout` fades streamed music out before it ends. Q heard a hard stop instead (2026-12-22).

## State
Done, with unit tests. Not heard in a real browser yet.

## Decisions and why
- Cacophony 0.45 already fades decoded voices into their end, so those still use its `fadeOut` option.
- It fades a media element only after `ended`, in silence. `MediaService.scheduleFadeOut` times those from the playhead.
- The wait is measured again when it runs out, so a stream that loads late fades late too. The segment-end timer now waits for the playhead in the same way; it used to cut a late stream short.
- A volume change during the fade continues it at the new level, because setting the volume cancels an engine fade.

## Surprises
- The MOO had its own fault: `$sound:update()` without field names sends nothing, so audio-play fades never left the server. Fixed there the same day.

## Next step
Merge (this deploys), then play a track cue with `end` and `fadeout` in the MOO and listen.
