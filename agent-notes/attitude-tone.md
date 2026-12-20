# Attitude tone B (Client.Vehicle)

Goal: step 9 tone B of the Mongoose vehicle-controls plan (hub note agent-notes/vehicle-controls-design.md): the
MOO sends the pilot's attitude on a new Client.Vehicle package (Q, 2026-12-20: "New Client.Vehicle package") and
the client makes the tone. The MOO side (#64761 tone a|b|off, sync_tone, $client_vehicle #38001) is live.

Plan: C:/Users/Q/projects/mongoose/agent-notes/vehicle-controls-design.md (step 9; Q: "Make it so!")
- [x] Package, tone and registration: `npx vitest run src/gmcp/Client/Vehicle.test.ts` and `npx tsc --noEmit -p .`. Done when 4/4 pass and tsc is clean. Evidence: 4 passed, tsc exit 0.
- [x] Protocol doc: `docs/GMCP/packages/client-vehicle.md`, inventory and README rows. Done when the files list Client.Vehicle.
- [x] Commit: `git commit`. Done when `git status --short` is empty. | Evidence: commits "Attitude tone from Client.Vehicle.Attitude" and "Use ** for the tone's semitone step"; git status --short printed nothing.
- [x] Push and PR: `git push -u origin attitude-tone`, `gh pr create --repo MongooseMoo/react-client`. Done when the PR exists (pushes need Q's order; the plan Q ordered includes the client tone). | Evidence: https://github.com/MongooseMoo/react-client/pull/317
- [x] CI: `gh pr checks <n> --repo MongooseMoo/react-client --watch`. Done when green. | Evidence: PR 317 "Tests and production build" pass (4m48s); Deploy skipped on PR.

State: code and doc written, tests pass.
