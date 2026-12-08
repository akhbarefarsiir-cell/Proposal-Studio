# Proposal Studio 3.0.0

## Highlights

### Phase 2 — structured proposal design
- Editable budget and cost-estimation register with line-item totals.
- Risk register with probability, impact, score, mitigation, owner, and status.
- KPI matrix with definition, baseline, target, method, source, frequency, and owner.
- Evidence and source register with verification status.
- Timeline and milestone register.
- RACI responsibility matrix.
- Structured registers included in generated prompts and JSON backups.
- JSON schema version 4, with import compatibility for schema versions 2 and 3.

### Phase 3 — local project management and integrations
- Local browser project library and project restoration.
- Version snapshots with labels and timestamps (up to 40 per project).
- Four starter templates.
- Unified AI handoff JSON containing project data, structured registers, and prompt.
- Local MCP server over STDIO with project list/read/save/inspect, template list, and AI handoff tools.
- Claude Code Skill and setup instructions.

### Demonstration workspace
- The HTML opens with a fictional sample project and sample values across the main form, active specialist paths, and all structured registers.
- The sample ribbon warns that names, amounts, dates, roles, and targets are illustrative only. Sample values cover all 66 main form fields and all 62 conditional specialist fields; only context-relevant tracks are shown at a time.
- Quality checklist items remain unchecked; sample data does not count as verification.

## Important limitations
This release does not provide user accounts, central database, cloud synchronization, multi-user access control, encryption at rest, direct OpenAI/Anthropic API calls, or a hosted remote MCP service for ChatGPT Web / Claude Web. The included MCP server is local STDIO. Cloud use requires HTTPS hosting, authentication, authorization, secure secret management, and a remote MCP transport.

## Verification
- Inline JavaScript syntax checked.
- Duplicate HTML IDs checked.
- Structured register presence and JSON schema handling checked.
- Five unit tests for MCP core validation and handoff passed.
- Full browser interaction, real MCP installation, remote AI connection, print/PDF, and cross-device restoration have not yet been tested.
