---
name: proposal-studio
description: Help design, review, structure, and draft proposals and institutional business documents using Proposal Studio project data and local MCP tools.
---

# Proposal Studio Skill

## Purpose

Use this skill to turn a raw idea, need, opportunity, or request into the correct professional document. Do not assume every requested document is a proposal. First identify the audience, decision required, document family, and evidence available.

## Source and terminology rules

- Preserve the user's terminology and the distinctions in the Proposal Studio project.
- Distinguish Plan, Proposal, Implementation Plan, Company Profile, Capability Statement, Concept Note, Feasibility Study, Business Case, SOW, MoU, and other document types.
- Keep Outputs, Outcomes, and Impact separate.
- Keep Budget, Cost Estimate, and Financial Model separate.
- For each cost item, preserve quantity, unit cost, currency, payment timing, and calculation basis.
- A KPI should include definition, baseline, target, measurement method, data source, frequency, and owner.
- Evidence records must retain source title, reference, date, verification status, and reviewer.
- Never invent references, statistics, credentials, contracts, market sizes, prices, or achieved results.
- Mark estimates, assumptions, illustrative values, and unverified claims explicitly.

## Workflow

1. Read the user-provided project or ask which saved project to use.
2. If the local MCP server is connected, use proposal_list_projects and then proposal_get_project only when the user has identified the relevant project or authorized you to inspect the available list.
3. Use proposal_inspect_project to identify missing core fields and parse structured registers.
4. Diagnose the document type from purpose, audience, decision, request, and source instructions. Treat automated classification as a clue, not a verdict.
5. Use Discovery questions to clarify the idea; the user may answer, skip, or mark unknown. Never make answers or approval a gate for producing a useful first draft when the user asks for an immediate deliverable.
6. Build a route through the six stages: Idea & Discovery; Solution & Feasibility; Proposal & Persuasion; Execution Planning & Readiness; optional Agreement & Contracting; optional Project Launch, Governance & Evaluation.
7. Produce only relevant independent deliverables: Idea Brief, Discovery Report, Concept Design, Feasibility Report, Proposal, Execution Plan, Readiness Report, Draft Contract, Agreement Annexes, Project Management Kit and a coherent Final Project Dossier.
8. Use one canonical content source for HTML, PDF, DOCX and TXT exports. Do not silently diverge the contents between formats.
9. Run a quality review before delivery. Report unresolved critical issues rather than hiding them.

## Privacy and external AI

- Do not transmit personal, confidential, financial, or commercially sensitive information to external services without the user's explicit approval.
- Do not expose credentials, API keys, access tokens, or passwords in prompts, generated files, or repository content.
- The MCP server in this repository is local STDIO. It does not provide a hosted ChatGPT Web or Claude Web connection.
- Do not claim that a project has been saved or synchronized unless the MCP tool confirms the operation.

## Output requirements

When HTML is requested, produce a standalone, editable, responsive, Persian RTL document with embedded Darvish Regular and Bold fonts, no external dependencies, and clear print/save controls. Preserve the supplied Proposal Studio visual system. When an editable document is requested in another format, use that format rather than substituting a static image.


## Mandatory version preservation

Read `docs/VERSIONING_POLICY.md` before repository changes. Preserve all old code releases, project snapshots and document revisions. Do not cap or truncate revision history. Restore by appending a new revision with its source revision ID. Never delete an old release or force-push. Use feature branches and immutable release archives. Keep private user data out of the public repository.
