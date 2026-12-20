<!-- codex-stop: 01a292aa-5de9-7501-99aa-ba0c620abaf2 -->
- [x] Navigate groups and names, request position and details, retain Tab and Ctrl+I. | Evidence: Keystrokes tests cover group, name, direction and menu commands.
- [x] Explore parts and visible contents, use shared actions and preserve drafts and keys mode. | Evidence: Chrome sent the three expected commands under Autosay and restored the backward selection.
- [x] Synchronize selections and handle remote changes safely. | Evidence: Room row and picture matched in Chrome. Keystrokes and itemsStore tests cover remote closure, changed verbs and recycled ids.
- [x] Verify accessibility and issue scenarios. | Evidence: 75 focused tests passed. Chrome verified keyboard focus, assertive log and accessibility snapshots. NVDA on the private desktop logged only the desktop window, so speech remains unverified.
- [x] Commit and push the branch, open the PR and follow checks. | Evidence: PR #329 on feat/interact-explorer, Tests and production build passed in run 50605842698.

# Goal
Implement issue #320 from the keyboard through taking the visible key.

# State
PR #329 is open. The three initial regressions failed on master and passed after implementation. Chrome 159 passed both room-semantics journeys with local GMCP fixtures.

# Decisions and why
Use the Room and Inventory command paths so the same objects get the same actions. Apply selections in the command input layout effect before more typing can move the caret. Cancel an edit when its item or verb goes away.

# Surprises
The client applies Autosay to ordinary sends, and a server menu can pause keys mode for text. The browser test caught a caret race in src/inputFocus.ts where the deferred callback reordered Pat to atP.

# Next step
Follow the checks for the caret fix on PR #329. Stop at an open PR.
