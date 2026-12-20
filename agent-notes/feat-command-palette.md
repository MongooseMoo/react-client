<!-- codex-stop: 01a29273-c824-7fd1-ad65-fd0f51e82a4c -->
- [x] Search client actions and settings from a control and the keyboard | Evidence: Chromium opened both ways and focused Volume and Head tracking.
- [x] Resolve active shortcuts for help, sidebar and server layers | Evidence: Chromium compared Files numbering, Tasks past ten, mode, remap and removal. Preferences and Keystrokes passed 70 tests.
- [x] Verify navigation, activation, announcements and Escape | Evidence: Chromium preserved selection and playback. Guidepup reported counts, the active option and No results.
- [x] Push and open the PR for #324 | Evidence: PR #328 links #324 for closure.
- [ ] Check CI, merge and verify closure

# Goal
Deliver issue #324 in react-client.

# State
All three Chromium scenarios passed, including task confirmation and physical input after remapping. PR #328 is open. Follow-up work in G:/react-client-324-deps/work uses the pushed branch after C: filled up again.

# Decisions and why
Use the dispatcher's active bindings and the sidebar's visible tabs to prevent stale help.

# Surprises
Key help forced keys mode on. Preferences listed a fixed subset of sidebar tabs. Restored the toolbar from master after disk space ran out and verified its diff. Private desktop NVDA only announced Desktop. Guidepup virtual screen reader exercised counts and selection in Chromium.

# Next step
All 81 focused tests passed, including the Keys table check for shadowed bindings. Follow CI to merge and verify closure.
