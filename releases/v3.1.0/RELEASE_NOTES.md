# Proposal Studio 3.1.0 — Six-stage workflow, immutable history and document exports

## Highlights
- Expanded the guided workflow from four to six stages: Idea & Discovery; Solution & Feasibility; Proposal & Persuasion; Execution Planning & Readiness; optional Agreement & Contracting; optional Project Launch, Governance & Evaluation.
- Added optional document-route selection so the user can request idea/discovery, feasibility, proposal, execution, contract, launch or a complete dossier.
- Added an optional interactive Discovery interview prompt: the AI asks up to seven concise questions one at a time; the user may answer, skip or say unknown. This interview never blocks generation of the first proposal.
- Added contract and post-launch governance fields and included them in the AI handoff prompt.
- Updated the prompt to describe the flexible six-stage route, independent deliverables and a coherent final project dossier.
- Added an independent draft selector for eleven document types; switching between Idea Brief, Discovery Report, Concept Design, Feasibility Report, Proposal, Execution Plan, Readiness Report, Draft Contract, Agreement Annexes, Project Management Kit and Final Dossier keeps each draft separate.
- Added document editing and exports to standalone HTML, PDF through the browser print dialog, editable DOCX and TXT from the same selected draft.
- DOCX is generated offline using a small built-in ZIP/Office Open XML writer; Persian right-to-left paragraph properties are included. Basic paragraph and Markdown heading support is provided.
- Removed the former 40-snapshot cap. Saving changed project data now appends a snapshot; manual versioning remains available.
- Restoring a historical version first records the current state in its own project (including when switching between projects), then adds a new restored revision linked to the source version.
- Replaced destructive project deletion in the library UI with soft archive/unarchive controls.
- Added mandatory append-only version-preservation instructions for AI agents, Claude Code and GitHub workflows.
- Added product workflow, versioning policy and provider-neutral AI integration architecture documentation.
- Updated browser regression tests for six stages, optional contract/launch fields, DOCX ZIP signature and history beyond 40 snapshots.
- Updated CI to run on feature branches and pull requests.

## Files
- Main application: `Proposal-Studio-Offline.html`
- Product workflow: `docs/PRODUCT_WORKFLOW.md`
- Version preservation policy: `docs/VERSIONING_POLICY.md`
- AI instructions: `AI_WORKING_INSTRUCTIONS.md`
- Agent entry points: `AGENTS.md`, `CLAUDE.md`
- Skills: `.claude/skills/proposal-studio/SKILL.md`, `integrations/claude-skill/SKILL.md`
- Browser regression tests: `tests/ui-regression.mjs`

## Data and privacy limitations
- The application remains a single-file offline browser application.
- Direct API/OAuth connections are not implemented; only external account handoff is available. The AI integration document defines the safe future BYOK/OAuth boundaries.
- Project data, all independent document drafts and their snapshots remain in localStorage in the same browser profile. There is no account, cloud sync, central database, encryption-at-rest or cross-device history.
- Browser storage quotas still apply. Export JSON backups regularly. If storage is full, the app reports the failure; it does not prune old versions.
- The document editor accepts pasted/generated text. This release does not call an AI model directly and does not automatically create eleven separate files. The AI handoff specifies the appropriate independent deliverables; the user can edit the selected document in the editor and export it in four formats.
- DOCX export currently preserves paragraphs and simple Markdown heading levels; advanced tables, charts, images and complex page layouts are not yet preserved. PDF depends on the browser print dialog and user selecting Save as PDF.

## Verification
- Automated UI regression tests were updated but must be run by GitHub Actions on this feature branch / pull request before merge.
- DOCX regression verifies the Office Open XML ZIP container signature and export MIME type. This is not a substitute for opening the file in Microsoft Word or LibreOffice.
- Browser-based PDF print behavior and cross-browser rendering require manual verification.
