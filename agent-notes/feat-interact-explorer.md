<!-- codex-stop: 01a292aa-5de9-7501-99aa-ba0c620abaf2 -->
- [x] Navigate groups and names, request position and details, retain Tab and Ctrl+I. | Evidence: Keystrokes tests cover group, name, direction and menu commands.
- [x] Explore parts and visible contents, use shared actions and preserve drafts and keys mode. | Evidence: Chrome sent the three expected commands under Autosay and restored the backward selection.
- [x] Synchronize selections and handle remote changes safely. | Evidence: Room row and picture matched in Chrome. Keystrokes and itemsStore tests cover remote closure, changed verbs and recycled ids.
- [x] Verify accessibility and issue scenarios. | Evidence: 74 focused tests passed. Chrome verified keyboard focus, assertive log and accessibility snapshots. NVDA speech remains unverified.
- [ ] Commit and push the branch, open the PR and follow checks.

# Goal
Implement issue #320 from the keyboard through taking the visible key.

# State
Implemented exploration and recovery. The three initial regressions failed on master and passed after implementation. Chrome 159 passed the new room-semantics journey with a local GMCP fixture.

# Decisions and why
Use the Room and Inventory command paths so the same objects get the same actions.

# Surprises
The client applies Autosay to ordinary sends, and a server menu can pause keys mode for text. Both need to preserve the draft.

# Next step
Push, open the PR and watch CI.
