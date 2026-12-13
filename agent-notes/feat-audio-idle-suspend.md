# Audio idle suspend

## Goal

Issue #99: a client tab left open keeps its AudioContext running for days, holding the OS audio stream open and (on Windows) a 1 ms machine-wide timer. Suspend it after 5 minutes with nothing to render, and wake it before the next sound, without touching Pause all sounds.

## State

Client side of a two-repo change. The suspend/wake logic lives in cacophony (ctoth/cacophony PR, `RuntimeOptions.idleSuspendMs`, `holdAwake`, `noteActivity`). This branch:

- builds the shared Cacophony with `idleSuspendMs: AUDIO_IDLE_SUSPEND_MS` (5 min) via `createClientCacophony()`;
- holds the context awake for the lifetime of each mounted voice-chat room (`SpatialLiveKitAudio` → `MediaService.holdAwake('voice chat')`);
- reports every virtual-MIDI message (`SynthAudioOutput.noteActivity`, from `MidiAudioRoute`), because TinySynth renders into the shared context with its own nodes, which cacophony cannot count as playing.

Needs a cacophony release containing the change; until then `npm run typecheck` fails against 0.42.1. Draft until then.

## Decisions and why

- Logic in cacophony, not the client: the earlier client-only attempt (PR #106) suspended through `cacophony.pause()`, which cacophony treats as a user pause (blocks session recovery) and which collides with Pause all sounds. cacophony also already knows every voice and ramp.
- Pause all sounds is unchanged: it still calls `cacophony.pause()`/`resume()`, and cacophony never wakes over that pause.
- Voice chat holds for the room's lifetime, not just while someone talks, so a participant joining does not start in a suspended graph.

## Surprises

- MIDI is not on a private context in the normal path: Client.Midi attaches TinySynth to cacophony's context (`MidiAudioRoute.getOutput`). Only before that attachment does TinySynth own a private AudioContext, which this change does not suspend.
- TinySynth resumes a suspended context itself on each dispatch; cacophony now treats an observed external resume as the end of the idle suspension.

## Next step

After the cacophony release: bump `cacophony` in package.json/lock, run typecheck and tests, mark the PR ready. Then a browser check: leave the client idle for 5 minutes, confirm `context.state === 'suspended'`, play a sound, confirm it is heard from the start.
