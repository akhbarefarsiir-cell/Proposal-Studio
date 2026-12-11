# Proposal Studio V4 — Product & Technical Architecture

**Status:** implementation baseline on `feat/modular-project-workflow-v4`  
**Compatibility:** V4 is introduced as a new offline entry point. The existing V3.1 file and its data flow remain untouched.  
**Primary decision:** independent modules over a shared project record; no mandatory stage sequence.

## 1. Product contract

Proposal Studio is a project-document workspace, not a linear wizard. A user may:
- capture only an idea;
- conduct feasibility work without drafting a proposal;
- draft a proposal directly from supplied information;
- select any combination of modules;
- continue after proposal approval into planning, contracting, execution and evaluation;
- generate an independent module output or a combined project dossier.

Selection is not completion. Approval is not a gate. A module may be skipped, resumed, revised, archived or used independently. A later module may refer to upstream data, but must disclose missing prerequisites instead of silently requiring the user to complete them.

## 2. Module catalogue

| ID | Module | Main responsibility | Typical independent outputs |
|---|---|---|---|
| `idea` | Idea Development | Need, opportunity, audience, value and maturity | Idea Brief, Problem Statement, Concept Note, Opportunity Brief |
| `feasibility` | Feasibility | Market, technical, operational, financial, legal and risk assessment | Feasibility Study, Market/Technical/Financial Assessment, Risk Assessment |
| `proposal` | Proposal Design | Audience-specific argument, scope, value, evidence and request | Project/Business/Technical/Grant/Partnership Proposal, Executive Summary, One-pager |
| `planning` | Execution Planning | Work packages, schedule, budget, roles, KPI and acceptance | Implementation Plan, WBS, Schedule, Budget Plan, RACI, Readiness Report |
| `contract` | Agreement & Contracting | Confirmed parties, obligations, deliverables, commercial/legal terms | Draft Contract, MoU, SOW, Agreement Annexes |
| `execution` | Project Execution | Kick-off, governance, progress, issues, change and handover | Project Management Kit, Progress Report, Issue/Change Log, Handover |
| `evaluation` | Monitoring & Evaluation | Outputs, outcomes, impact, variance, evidence and learning | Monitoring Report, Evaluation Report, Impact Assessment, Closure Report |

The user-facing module names and their form fields are defined in `Proposal-Studio-V4.html`. The current first iteration provides a general-purpose structured field set; domain-specific conditional question libraries and specialized tables are a subsequent enhancement, not implied to exist yet.

## 3. Shared Project Core

The shared core is captured once and referenced by all modules:
- identity: project ID, title, owner/organization, domain;
- context: summary, central problem, audience/decision-maker, stakeholders;
- boundaries: geography, time horizon, confidentiality;
- output preferences: language;
- references: source documents and attachments (metadata/description in this offline release).

A module must not duplicate shared identity/context as an authoritative competing value. Where a module needs a context-specific variation, store it as module data with an explicit label.

## 4. Canonical data contract

The V4 export envelope is JSON and is versioned independently from the V3 backup format.

```json
{
  "schemaVersion": 4,
  "projectId": "PS-<unique>",
  "core": {},
  "modules": {
    "idea": { "status": "not_started", "data": {}, "updatedAt": null },
    "feasibility": { "status": "not_started", "data": {}, "updatedAt": null },
    "proposal": { "status": "not_started", "data": {}, "updatedAt": null },
    "planning": { "status": "not_started", "data": {}, "updatedAt": null },
    "contract": { "status": "not_started", "data": {}, "updatedAt": null },
    "execution": { "status": "not_started", "data": {}, "updatedAt": null },
    "evaluation": { "status": "not_started", "data": {}, "updatedAt": null }
  },
  "documents": {},
  "meta": { "createdAt": "<ISO-8601>", "updatedAt": "<ISO-8601>" }
}
```

### Data rules
1. `projectId` remains stable for the life of a project.
2. `core` is the canonical shared context.
3. Each module owns only its own `data`, status and update timestamp.
4. `documents` stores generated/editable document drafts and their metadata in the full target model; the first V4 UI reserves this namespace.
5. Every document should record its module/source revision, generation timestamp, language, status and provenance.
6. Missing values remain missing. Never turn blank fields into asserted facts.
7. Imports must validate the envelope before replacing the current in-memory project.
8. V3 import compatibility must be implemented as an explicit migration adapter; do not silently relabel a V3 object as schema 4.

## 5. Independent lifecycle and approvals

Allowed module statuses:
- `not_started`
- `in_progress`
- `draft`
- `review`
- `approved`
- `on_hold`
- `archived`

A module status does not automatically change another module or the overall project status. Approval means the user marked that module's current content as approved; it is not legal validation, factual verification or a technical certification.

When upstream data changes, dependent documents should eventually be marked `review` / stale with an explanation. The system must not silently overwrite an approved document. Dependency tracking is part of the target model; the current offline first iteration does not yet implement automated impact propagation.

## 6. Document generation

### Independent generation
Each module can produce its own text output and AI prompt from:
- shared Project Core;
- only the selected module's data;
- explicit status;
- clear missing-data markers.

### Combined generation
The combined dossier includes only user-selected modules. It is coherent and sectioned, not a blind concatenation. It should:
- include project identity and a table of contents;
- preserve module boundaries and status;
- identify cross-module dependencies and conflicts;
- avoid repeating the same shared context in every section;
- identify absent prerequisite information;
- include source/revision metadata once implemented.

The V4 initial output generator provides a structured combined text draft. Advanced cross-reference resolution, rich HTML/DOCX/PDF layouts and per-document editing/version history remain follow-up engineering work.

## 7. AI prompt contract

Prompt generation is a manual handoff only. The offline tool does not send data to a model or provider.

Each prompt should contain:
1. Role and expertise expected.
2. Objective and requested artifact.
3. Scope: exact selected module IDs and excluded modules.
4. Project Core context.
5. Module-specific inputs.
6. Evidence and source provenance, where supplied.
7. Explicit assumptions, estimates and unknowns.
8. Method and quality criteria.
9. Output structure and language.
10. Constraints: no invented facts, statistics, citations, costs, credentials, legal terms or commitments; mark uncertainty; expose contradictions and validation needs.

A module prompt must not request completion of unselected modules. A combined prompt must name exactly the selected modules. Provider-specific syntax belongs in adapters, not the canonical project data.

## 8. Persistence, privacy and portability

The V4 first iteration remains a single-file, offline browser application:
- localStorage is local to the current browser profile and device;
- JSON export/import is the portability and backup mechanism;
- there is no cloud synchronization, central database, multi-user access, encryption guarantee or direct model API connection;
- no secrets, tokens, API keys or credentials belong in project exports or Git;
- users should back up JSON before clearing browser storage or replacing a project.

## 9. User experience requirements

- Module navigation is direct and non-linear.
- The module selector/status is visible without implying a required order.
- Project Core is a separate shared-data workspace.
- Each module has its own form and status.
- A user can generate a module prompt/output without visiting other modules.
- Combined output is controlled by an explicit multi-select.
- No approval lock blocks downstream work.
- The interface communicates that generated documents are drafts and that unverified data remain unverified.
- Empty or partial projects remain valid.

## 10. Quality, security and acceptance criteria

### Functional acceptance
- [ ] Start a blank project and save it locally.
- [ ] Fill only Idea; generate Idea output and prompt.
- [ ] Fill only Proposal; generate Proposal output and prompt.
- [ ] Select Feasibility + Proposal without Idea and generate a combined output.
- [ ] Approve a module without forcing any other module status.
- [ ] Select a subset of modules and verify excluded modules do not appear in combined output/prompt.
- [ ] Export JSON, import it into a fresh browser session and compare core/module values.
- [ ] Reject malformed JSON without destroying the current project.
- [ ] Verify missing data are labelled rather than fabricated.
- [ ] Verify no network request is made by the offline application.
- [ ] Test right-to-left layout on desktop and narrow mobile widths.

### Current implementation boundary
This branch adds a new V4 entry point and architecture specification while preserving V3.1. It is an initial working vertical slice, not a claim that every target capability is finished. In particular, automated dependency invalidation, rich document editing/history, specialized financial and schedule grids, full DOCX/PDF parity, V3 migration and browser-automated test coverage require additional implementation and validation before production sign-off.

## 11. Roadmap after review

1. **Data integrity:** schema validator, V3 migration, revision IDs, document provenance and dependency invalidation.
2. **Form depth:** conditional question trees, repeatable structured tables for budget/WBS/RACI/risk/KPI/evidence.
3. **Document lifecycle:** independent drafts, editor, revisions, approvals and stale-document warnings.
4. **Export quality:** standalone HTML, DOCX, PDF and TXT parity with right-to-left typography and tables.
5. **AI adapters:** provider-neutral handoff package and optional, consent-based API integrations with explicit privacy boundaries.
6. **Verification:** automated browser tests, import/export fixtures, regression checks against V3 and offline/network audit.
