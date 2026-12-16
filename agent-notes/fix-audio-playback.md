<!-- codex-stop: 01a280fa-74f6-77e0-830c-40100a80ab57 -->
- [ ] Observe the client playing audio in Chrome
- [ ] Fix verified cause of choppy audio while preserving behavior
- [ ] Compare playback before and after and check regressions

# Goal
Resolve the reported choppy Web Audio at launch.

# State
Investigating the deployed client and current master.

# Decisions and why
Use a private Windows desktop with real Chrome and its audio output counters to measure actual dropouts.

# Surprises
An earlier worklet disposal bug was fixed in 0.35.0. Check current behavior independently.

# Next step
Measure guest startup and identify the active audio graph.
