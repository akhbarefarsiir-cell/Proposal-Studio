# Proposal Studio JSON Contract

This document describes the formats implemented by the offline HTML application. It is the compatibility reference for AI Skills and external assistants.

## 1. Project backup

Current export envelope:

```json
{
  "schema": "proposal-studio-project",
  "schema_version": 5,
  "app": "Proposal Studio",
  "app_version": "3.4.0",
  "exported_at": "ISO-8601 timestamp",
  "project_title": "Project title",
  "project": {
    "title": "Project title",
    "goals": [],
    "quality": [],
    "specialAnswers": {},
    "structuredData": "{\"stakeholders\":[],\"budget\":[],\"risks\":[],\"alternatives\":[],\"kpis\":[],\"evidence\":[],\"timeline\":[],\"raci\":[],\"payments\":[],\"decisions\":[]}",
    "documentDrafts": {},
    "activeDocumentType": "final-dossier",
    "documentDraft": "",
    "stageGates": {
      "0": {"status": "draft", "note": ""}
    },
    "branding": {},
    "isDemo": false
  }
}
```

The example is illustrative, not a preloaded project. A fresh installation must not prefill the form with this or any other sample project.

The importer currently accepts project envelope schema versions **2, 3, 4 and 5**. The exporter currently writes version **5**. Keep the application version and JSON schema version separate.

## 2. Project fields

The main form field keys currently present in the application include:

`title`, `idea`, `workflowRoute`, `maturity`, `current`, `domain`, `nature`, `docFamily`, `dataStatus`, `outputLanguage`, `problem`, `consequence`, `urgency`, `location`, `audience`, `audienceType`, `decisionMaker`, `solicitation`, `ask`, `selfDoc`, `solution`, `outputDescription`, `generalObjective`, `specificObjectives`, `targetGroups`, `stakeholders`, `inScope`, `outScope`, `method`, `phases`, `humanResources`, `technicalResources`, `resources`, `sustainability`, `duration`, `dependencies`, `risks`, `feasibility`, `proposer`, `contact`, `capability`, `trackRecord`, `audienceNeeds`, `value`, `benefits`, `evidence`, `sources`, `deliverables`, `outcomes`, `impact`, `kpis`, `budget`, `fundingModel`, `budgetDetails`, `commitments`, `conditions`, `guidelines`, `appendices`, `implementation`, `governance`, `responsibilities`, `milestones`, `monitoring`, `acceptance`, `training`, `changeManagement`, `openIssues`, `contractPartyA`, `contractPartyB`, `contractScope`, `contractPrice`, `contractTerm`, `contractIP`, `contractConfidentiality`, `contractChangeExit`, `contractDispute`, `contractSpecial`, `launchCriteria`, `launchGovernance`, `reportingCycle`, `launchChangeControl`, `handoverAcceptance`, `postEvaluation`.

Additional domain-specific fields are stored in `specialAnswers`. Do not reject an otherwise valid project merely because it contains additional string fields.

Other project-level fields:
- `goals`: array of selected goal strings.
- `quality`: array of selected quality-check identifiers.
- `specialAnswers`: object mapping dynamic field keys to strings.
- `structuredData`: JSON string (not an object) containing structured table arrays.
- `documentDrafts`: object mapping document type keys to draft strings.
- `activeDocumentType`, `documentDraft`, `stageGates`, `branding`, `isDemo`.

## 3. Structured registers

Each key must map to an array of row objects. Preserve row keys and values exactly; missing optional values may be empty strings.

| Register | Row fields |
|---|---|
| `stakeholders` | `name, role, influence, interest, strategy, owner` |
| `budget` | `category, description, quantity, unitCost, currency, paymentTime, basis` |
| `risks` | `description, probability, impact, response, owner, status` |
| `alternatives` | `name, pros, cons, costTime, fit, verdict` |
| `kpis` | `name, definition, baseline, target, method, source, frequency, owner` |
| `evidence` | `claim, sourceTitle, reference, date, verification, owner` |
| `timeline` | `activity, start, duration, dependency, milestone, deliverable` |
| `raci` | `activity, responsible, accountable, consulted, informed` |
| `payments` | `milestone, percent, amount, currency, trigger, timing` |
| `decisions` | `date, kind, summary, impact, approver, status` |

**Important:** `structuredData` is a string in the project object. When parsing it, JSON.parse the string and validate that the result is a non-array object; validate each known register as an array of non-array objects. Never call array methods on the top-level parsed object.

## 4. Stage gates

There are exactly six gate slots, indexed from `0` to `5`. Each gate is:

```json
{"status":"draft","note":""}
```

Allowed statuses:
- `draft`: در حال تکمیل
- `go`: تأیید و آماده عبور
- `revise`: نیازمند اصلاح / بررسی
- `hold`: معلق / توقف

The gate is a human decision record, not an AI approval. The AI may recommend a status and explain why, but must not mark a gate approved without the user's decision.

## 5. Workflow routes

Current route keys:
- empty / automatic: full intelligent workflow
- `idea`
- `feasibility`
- `proposal`
- `execution`
- `contract`
- `launch`
- `full`

A route is a focus/coverage selection, not permission to erase excluded stages.

## 6. AI Handoff

Current handoff envelope:

```json
{
  "schema": "proposal-studio-ai-handoff",
  "schema_version": 1,
  "app_version": "3.4.0",
  "created_at": "ISO-8601 timestamp",
  "notice": "Review confidential information before sharing.",
  "prompt": "Generated task prompt",
  "project": {}
}
```

Handoff is designed to carry both the generated instruction and the current project snapshot. It may contain sensitive project details. Warn the user to review and redact confidential information before uploading it to any AI service.

## 7. Full-library backup

Full-library backup uses:
- `schema: "proposal-studio-library"`
- `schema_version: 1`
- `items: []`

Each item can contain project metadata, a current project snapshot and a `versions` array. Import is a merge operation; preserve existing IDs and versions and do not silently replace an existing project.

## 8. Safe import algorithm for external AI tools

1. Parse the outer JSON. Reject malformed JSON with a clear error.
2. Check `schema` and `schema_version`; do not infer format from a filename.
3. For project backups, select `project`; for Handoff, select `project`; for library backups, process `items`.
4. Validate the selected project is a non-null object and not an array.
5. Validate `goals` and `quality` as string arrays.
6. Validate `specialAnswers` and `documentDrafts` as objects with string values.
7. Parse `structuredData` only if it is a non-empty string; validate object → register arrays → row objects.
8. Validate stage gate statuses against the allowed set.
9. Preserve unknown keys where possible and report unsupported values instead of dropping them.
10. Never modify the source backup in place. Generate a new backup and keep the original.

## 9. Known migration note

Older project versions may contain the legacy `changeControl` key. The current importer maps it to `launchChangeControl` only when the latter is absent. Preserve both when they represent distinct user-entered values. Never collapse them without inspecting the data.
