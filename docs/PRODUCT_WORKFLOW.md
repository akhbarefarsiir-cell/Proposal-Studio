# Proposal Studio — Product Workflow & Document Architecture

**Version:** 3.1.0  
**Status:** Product workflow specification for the offline application.

## 1. Product principle

Proposal Studio accepts an incomplete idea and helps transform it into a structured project dossier. It is not limited to one proposal template. The selected document family, audience, decision, evidence, project maturity and recipient requirements determine the workflow and deliverables.

The user is never forced to complete every field or every stage. Unknown information stays explicitly unknown. The system may suggest assumptions, but it must label them and must never invent facts, sources, prices, credentials, legal identities or results.

## 2. Six-stage workflow

### Stage 1 — Idea & Discovery
- Capture the user's idea in natural language, including incomplete notes.
- Identify the problem/opportunity, intended audience, decision-maker, purpose and requested action.
- Classify the likely document family and project type as a recommendation, not an unquestionable verdict.
- Run lightweight Discovery: ask short, relevant questions; allow answers, skip, "I don't know", or a proposed assumption.
- Separate user-confirmed facts, supplied evidence, assumptions, estimates and missing information.
- Output: Idea Brief and Discovery Report when useful.

### Stage 2 — Solution & Feasibility
- Define objectives, scope, options, recommended solution and rationale.
- Assess technical, operational, financial, market, legal, organizational and environmental feasibility as relevant.
- Identify dependencies, evidence gaps, risks and constraints.
- Output: Concept Design and Feasibility Report when useful.

### Stage 3 — Proposal & Persuasion
- Build the argument for the target audience: need, evidence, value, solution, outcomes, resources and explicit request.
- Match the recipient's RFP, call, tender or prescribed format where supplied.
- Output: Proposal Document and, when useful, Executive Summary, One Pager or Pitch Deck source content.

### Stage 4 — Execution Planning & Readiness
- Define work packages, activities, schedule, milestones, resources, budget basis, roles, RACI, KPIs, risks, acceptance criteria and dependencies.
- Check whether the project is ready to start and identify outstanding approvals.
- Output: Execution Plan and Project Readiness Report.

### Stage 5 — Agreement & Contracting (optional)
- Define the parties, scope, deliverables, exclusions, payment basis, term, intellectual property, confidentiality, data handling, change control, termination, dispute handling and annexes.
- Draft only from confirmed terms. Unknown terms remain explicit placeholders.
- Output: Draft Contract and Agreement Annexes / Statement of Work.
- A draft is not legal advice and must be reviewed by qualified counsel before signature.

### Stage 6 — Project Launch, Governance & Evaluation (optional)
- Define launch conditions, authority, governance, reporting, change control, issue escalation, handover, acceptance and post-project evaluation.
- Output: Project Management Kit and close-out/evaluation records.

## 3. Document routing

The workflow is flexible:
- Idea capture: Stage 1.
- Concept or feasibility: Stages 1–2.
- Investor, grant or partnership proposal: Stages 1–3, plus relevant specialist analysis.
- Execution-ready project: Stages 1–4.
- Contract draft: confirmed outputs from Stages 1–4, then Stage 5.
- Project launch: approved execution plan and agreement, then Stage 6.

Do not force unrelated sections into a document. Mark each section as required, conditional, optional or not applicable.

## 4. Independent document outputs

Generate only documents relevant to the chosen route:
1. `01-Idea-Brief.html`
2. `02-Discovery-Report.html`
3. `03-Concept-Design.html`
4. `04-Feasibility-Report.html`
5. `05-Proposal.html`
6. `06-Execution-Plan.html`
7. `07-Project-Readiness.html`
8. `08-Draft-Contract.html`
9. `09-Agreement-Annexes.html`
10. `10-Project-Management-Kit.html`
11. `Final-Project-Dossier.html`

These are logical deliverables, not a requirement to generate eleven files for every project. Version 3.1.0 provides an independent draft selector for these document types inside each project. Each draft is retained separately in the project's version snapshots; switching the selector does not overwrite another document. The final dossier is a coherent, indexed, cross-referenced document based on selected approved versions; it is not a blind concatenation.

## 5. Single source of truth

The long-term application architecture must use a canonical Project Data model. HTML is a presentation/export format, not the database. Each document references the exact project-data revision and source-document revisions used to create it. A material change marks dependent documents as needing review.

The current 3.1.0 application remains a single-file, offline browser tool. It stores project records and snapshots in the current browser's localStorage and supports JSON transfer. This is not cloud sync, a shared database, encrypted storage or a cross-device version service. Browser storage can be cleared or reach quota; export JSON backups regularly.

## 6. Four export formats

For a finalized document, keep one canonical content body and export:
- HTML: standalone, editable browser document.
- PDF: browser print dialog / Save as PDF.
- DOCX: editable Microsoft Word document.
- TXT: plain text for archival and AI handoff.

All exports in a single export session must use the same content. PDF creation depends on the browser print implementation. DOCX export in the offline tool currently preserves paragraphs and simple Markdown heading levels; complex tables, embedded graphics and advanced page layouts require additional document-rendering work.

## 7. Privacy and model connections

The offline HTML tool does not send project data to an AI service. The user manually copies the prompt or uploads the AI handoff package. The repository must never contain a user's private project data, AI account credentials, API keys or tokens. A local STDIO MCP server is not a hosted ChatGPT Web or Claude Web integration.
