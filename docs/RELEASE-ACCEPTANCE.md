# Release Acceptance Checklist

Use this checklist for every change to Proposal Studio. A release is not complete merely because files were committed.

## Offline application
- [ ] First launch is blank; no sample project is auto-loaded.
- [ ] Sample templates remain available only by explicit user selection.
- [ ] Darvish font is embedded and remains first in the font stack.
- [ ] RTL layout and existing theme remain intact.
- [ ] All six stages and their stage gates remain available.
- [ ] Quick/full modes and workflow routes remain functional.
- [ ] Structured registers add/edit/delete rows and calculate totals correctly.
- [ ] Project JSON export and import work for supported schema versions 2–5.
- [ ] Full-library backup/restore preserves existing projects and versions.
- [ ] Autosave recovery works for real projects.
- [ ] AI Handoff includes the correct project snapshot and privacy notice.
- [ ] Independent document drafts remain separate and the final dossier consolidates them.
- [ ] HTML, TXT, PDF/print and DOCX exports are checked where supported.
- [ ] No mandatory network request is introduced into offline operation.

## AI Skill
- [ ] Discovery is optional, adaptive and one question at a time.
- [ ] All six stages are defined and stage outputs are independently named.
- [ ] Facts, user input, assumptions, estimates and open items are distinguishable.
- [ ] The Skill uses exact register keys and JSON contract.
- [ ] It never claims access to localStorage or imports it cannot perform.
- [ ] It does not invent sources, prices, market figures, approvals or legal terms.
- [ ] It preserves user decisions and previous versions.
- [ ] Platform setup notes distinguish ChatGPT, Claude and Google AI Studio.

## Repository and release controls
- [ ] All changes are on the authorized feature branch.
- [ ] `main` is unchanged.
- [ ] Existing reference HTML and embedded assets are preserved except for intentional, documented changes.
- [ ] Application version and change log are updated.
- [ ] JSON schema version changes only with an implemented migration.
- [ ] Plugin version and package manifests are synchronized if the ChatGPT plugin is updated.
- [ ] Read-back from GitHub confirms the saved files.
- [ ] Browser-level tests are reported separately from static checks.
