<!-- codex-stop: 01a280fa-74f6-77e0-830c-40100a80ab57 -->
- [x] Observe the client playing audio in Chrome | Evidence: the signed-in client recorded 1,525 new underruns in 21 s with all 14 voices active.
- [x] Fix verified cause of choppy audio while preserving behavior | Evidence: the client reschedules only changed or newly selected voices. The paired Cacophony change removes 88 unity filters. Chrome retained all 14 voices and 35 reflections.
- [x] Compare playback before and after and check regressions | Evidence: 168 Media.test.ts cases passed and 23 engine tests passed. The extended Chrome replay finished with 63.45 s of audio time, zero underruns and zero voices after stop.

# Goal
Resolve the reported choppy Web Audio at launch.

# State
Captured Play payloads, listener and room from the signed-in client, plus the three room chain definitions from the MOO. A private Chrome replay at 48 kHz had 291 underruns over 4.29 s. Turning off the 35 images for diagnosis reduced this to 2, restoring them gave 249. Even doubling the callback buffer left 66. A detailed trace shows biquad and panner work but adds significant overhead.

# Decisions and why
Host contention also affected playback. The signed-in session showed zero underruns over 22 s with a background process limited to one logical processor, then 237 in 10 s after restoring all processors.

Both versions played without underruns in the short controlled replay with background load limited. The original client wrote AudioParams 9,169 times at sequential startup versus 579 after both changes. Forty changes of one voice's band gains took 40.4 vs 10 ms in the page, 18,560 vs 2,440 scheduled values. These are measurements of scheduling work. The client uses the same positioning, selection, glides, effects and media. The initial comparison used a local build of the paired Cacophony change.

# Surprises
The sign-in and guest scenes had zero underruns. The affected scene has 10 voices at one doorway and 2 at another.

# Next step
The lockfile now uses the published Cacophony 0.45.0 from ctoth/cacophony #311. The tarball SHA-512 matched registry integrity. Verify playback in the deployed client.
