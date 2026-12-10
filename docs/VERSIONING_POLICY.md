# Version Preservation & Release Policy

**Applies to:** Proposal Studio source code, project data, document drafts and exported deliverables.  
**Effective version:** 3.1.0

## 1. Three separate histories

1. **Software history:** Git commits, branches, tags and GitHub Releases.
2. **Project-data history:** immutable snapshots of each user's project data.
3. **Document history:** immutable revisions of each generated/edited document.

Never confuse a Git commit with a user's project revision. Private project content must not be committed to this public repository.

## 2. Append-only rules

- Never overwrite or truncate an existing release archive.
- Never delete older project snapshots as part of normal save, update or restore.
- A restore operation creates a new revision that records the source revision; it does not erase the intervening history.
- Prefer archive/soft-delete for project records instead of destructive deletion.
- If a user explicitly requests deletion, explain that local browser copies and downloaded backups are separate and may also need deletion.
- If storage quota prevents saving, report the failure and instruct the user to export a JSON backup; do not silently discard old revisions.

## 3. Git workflow for every AI agent

1. Read `AI_WORKING_INSTRUCTIONS.md`, `AGENTS.md` and the relevant project documentation.
2. Inspect the repository, current branch, working tree (where available), current release and tests before editing.
3. Never commit directly to `main` for a substantial change. Create a named feature/fix branch from the current main head.
4. Preserve all prior commits and release folders. Do not force-push, reset, rebase destructively or rewrite public history.
5. Update the main working files and create a new immutable `releases/vX.Y.Z/` archive plus release notes.
6. Update version metadata, README, AI instructions, skill docs, tests and relevant architecture documents together.
7. Run tests and report exact commands, outcomes and limitations. Do not claim a test passed unless its result is observed.
8. Open a Pull Request for review. Do not merge or publish a release unless the user explicitly authorizes that action.

## 4. Version numbering

Use Semantic Versioning:
- PATCH: compatible bug fixes.
- MINOR: backward-compatible capabilities.
- MAJOR: breaking changes or major product redesign.

Each release must include:
- version in application metadata;
- immutable archive of the exact release artifact;
- release notes;
- tests and test result evidence;
- migration/compatibility notes when schemas change.

## 5. Browser data and portability

The current offline version uses localStorage. Its history is local to the same browser profile and device. It is not a safe long-term archive by itself. Users should periodically export JSON and keep it in a separate secure location. Future multi-device history requires an authenticated backend, database, authorization model, encryption and backup/restore procedures.

## 6. Export revisions

Each document revision should record its project ID, revision ID, creation time, source data revision and export format. Exporting HTML/PDF/DOCX/TXT must not overwrite previously downloaded files; use a versioned filename or let the user choose a new filename.
