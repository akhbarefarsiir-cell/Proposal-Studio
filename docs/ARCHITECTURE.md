# Proposal Studio — Architecture & Product Contract

**Current HTML application:** 3.4.0  
**Reference template branch:** `feature/master-template-editable-final`  
**Development branch:** `feature/proposal-studio-agent-platform`  
**Primary application:** `Proposal-Studio-Offline.html`

## Product definition

Proposal Studio is a local-first, offline-capable project lifecycle workspace. The HTML application is the canonical user-facing project editor and data store. The AI Skill is an orchestration and reasoning layer that guides discovery, research, feasibility, proposal writing, execution planning, and document production. The Skill must not replace the offline application or pretend that a chat transcript is the application's persistent project database.

The system has three cooperating layers:

1. **Offline application:** project form, six stages, structured registers, diagnostics, stage gates, local project library, version history, JSON backup/restore, AI Handoff, document editing and export.
2. **Portable AI Skill:** a platform-neutral process contract with explicit evidence handling, decision tracking, project-state handoff, and document quality checks.
3. **Platform adapters:** concise setup and invocation guidance for ChatGPT, Claude and Google AI Studio/Gemini. Platform adapters may differ, but the workflow and project semantics must remain the same.

## Canonical six-stage lifecycle

| Index | Stage | Purpose | Stage gate |
|---|---|---|---|
| 0 | Idea & Diagnosis — ایده و تشخیص | Idea brief, need, audience, document family, decision request | Is the problem, audience, goal and ask sufficiently clear to design a concept? |
| 1 | Plan & Feasibility — طرح و امکان‌سنجی | Concept, scope, feasibility, alternatives, budget estimate and risks | Is the solution and its feasibility defensible? |
| 2 | Proposal & Persuasion — پروپوزال و اقناع | Persuasive proposal, value, outputs/outcomes/impact, KPIs and evidence | Is the case ready for a decision by the intended recipient? |
| 3 | Execution Plan — برنامه اجرایی | WBS, timeline, RACI, governance, quality and acceptance | Are responsibilities, milestones and acceptance criteria clear? |
| 4 | Agreement & Contract — توافق و قرارداد | Draft agreement, parties, scope, price, term, IP, confidentiality and dispute placeholders | Have the key agreement terms been reviewed and flagged for legal review? |
| 5 | Launch & Governance — شروع و مدیریت | Kick-off, launch criteria, reporting, change control, handover and post-evaluation | Are formal launch prerequisites and governance ready? |

The application also supports routes: automatic/full, idea, feasibility, proposal, execution, contract, launch. A selected route changes emphasis and readiness calculations; it does not delete the other stages.

## Core application behavior

- The first launch is intentionally **blank**. Demo/sample data is available only when the user explicitly selects a starter template.
- The HTML file is self-contained for offline use. Its Darvish font and visual assets are embedded. Preserve `dir="rtl"`, Persian typography, the Darvish-first font stack, and the navy/teal/cream visual language.
- The app stores project library and autosave data in the current browser's local storage. This is local to that browser/profile/device; it is not cloud sync or a server backup.
- Project versions are retained in the local library. Importing a library merges records and versions rather than silently deleting existing records.
- JSON project backup is separate from full-library backup and from AI Handoff. Do not conflate these formats.
- Stage outputs can be drafted independently; the final dossier consolidates the lifecycle outputs.
- The embedded master design source is a design reference, not project content. Never copy the reference sample's subject matter into a user's proposal.

## State model

The top-level form state is collected from elements marked `data-k`. Multi-select goals are represented as `goals: string[]`; the quality checklist is `quality: string[]`; dynamic domain-specific fields are held in `specialAnswers: Record<string,string>`.

The structured registers are serialized in the form field `structuredData` as a JSON **string** containing an object whose values are arrays of row objects. Current register keys and row fields are defined in [JSON-CONTRACT.md](./JSON-CONTRACT.md).

Additional state includes:
- `documentDrafts`: independent document drafts keyed by document type.
- `activeDocumentType` and `documentDraft`: active editor selection/content.
- `stageGates`: six stage states, each with `status` and `note`.
- `branding`: sanitized organization, author, document code, color, logo and chart settings.
- `isDemo`: whether the current content came from a sample template.

## Browser storage

- `proposal-studio-library-v1`: local project library and version history.
- `proposal-studio-autosave-v1`: recoverable draft for real projects.
- `proposal-studio-ui-mode-v1`: quick/full form preference.

Users should export a JSON backup before clearing browser data, changing browser profiles, or moving devices. Do not claim that localStorage provides encrypted or cross-device backup.

## AI integration contract

The AI may:
- reason over the user-provided project brief and app-exported JSON/Handoff;
- propose edits and structured register rows;
- produce stage-specific documents and a consolidated dossier;
- identify missing evidence, contradictions, assumptions and decision dependencies;
- return a structured change proposal for the user to apply/import.

The AI must not:
- claim it has directly modified browser localStorage;
- claim it has imported JSON into the offline app unless the user performs the import;
- silently overwrite the user's project state;
- invent facts, sources, prices, legal terms, market data, credentials or approvals;
- write to GitHub unless the user explicitly authorizes a specific repository change.

## Compatibility and release rules

- Preserve the existing HTML application and its embedded assets; prefer additive changes.
- Maintain backward import compatibility with project backup schema versions 2, 3, 4 and 5 unless a migration is explicitly implemented and tested.
- Current project backup export uses `schema: "proposal-studio-project"` and `schema_version: 5`.
- Current AI Handoff uses `schema: "proposal-studio-ai-handoff"` and `schema_version: 1`.
- Do not change the schema version merely because the HTML application version changes.
- Never silently drop unknown user data during migration. Report unsupported fields and preserve the original backup file.
- Every release must record application version, source branch, source blob SHA, and a concise change log.
