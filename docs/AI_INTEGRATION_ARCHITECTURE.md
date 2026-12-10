# Proposal Studio — AI Integration Architecture

**Status in v3.1.0:** provider-neutral handoff is implemented; direct API/OAuth connections are not implemented.

## 1. Non-negotiable design goals

- Proposal Studio must remain an independently usable product. Its core project data model, document workflow, exports and version history must not depend on one AI vendor.
- Users may use their own ChatGPT, Claude or another AI account through a deliberate prompt/handoff flow.
- A public repository must never contain a user's AI account credentials, session cookies, API keys, OAuth refresh tokens or private conversation data.
- The user must explicitly choose what project data is sent to an external model. Redact secrets and confidential material before handoff.
- The app must work without any AI connection: manual entry, validation, local project storage, document editing and export remain available.

## 2. Supported and planned connection modes

### Mode A — External account handoff (implemented)
1. The user completes as much of the project form as they can.
2. Proposal Studio builds a structured AI prompt and a JSON handoff package.
3. The user copies the prompt or downloads the package.
4. The user opens their own ChatGPT, Claude or other provider account and submits it.
5. The user selects the matching independent document type in Proposal Studio and pastes the returned document into its draft editor.
6. The user saves a project revision and exports HTML, PDF, DOCX or TXT.

This mode does not require the project to store credentials and is the current default.

### Mode B — Bring Your Own API Key (planned, optional)
- A user may choose a supported provider and supply their own API key only in a clearly separated local connection panel.
- API keys must never be embedded in the HTML source, committed to Git, included in JSON project backups or included in AI handoff packages.
- Prefer a secure local credential store where available. If a browser-only prototype stores a key in browser storage, show a clear security warning and provide a disconnect/delete control; never describe that as encrypted.
- Provider requests must be routed through a provider adapter with explicit consent, data-minimization, timeout, retry, usage and error handling.
- API usage/billing is separate from ChatGPT or Claude consumer subscriptions unless the provider explicitly documents otherwise.

### Mode C — Official account authorization (future, provider-dependent)
- Implement only when the provider offers an official supported OAuth/API flow for the intended product and account type.
- Never ask users to paste browser cookies, session tokens or passwords.
- Do not assume that a ChatGPT or Claude consumer subscription grants API access.
- Keep provider authorization in a dedicated connector boundary; do not make the core project schema vendor-specific.
- If an official flow requires a backend, keep it as an optional service. The offline core must continue to function independently.

## 3. Provider adapter contract

Future provider adapters should expose a vendor-neutral interface:
- `capabilities()`: available models, context limits, supported formats and features.
- `authorize()` / `disconnect()`: provider-supported authentication only.
- `generate(request)`: submit an explicitly approved prompt and selected project data.
- `usage(result)`: return usage and cost metadata when the provider supplies it.
- `cancel(requestId)`: cancel an in-flight request where supported.

The core workflow must not contain provider-specific API logic. A failed or disconnected provider must never block local work.

## 4. Data boundaries

- Project data: local Project Data model and local snapshots.
- AI request: only the fields and document sections selected by the user.
- Provider credentials: separate credential store, never part of project JSON.
- Generated content: saved as a document draft and versioned with the project.
- Public repository: source code, generic prompts, tests and documentation only.

## 5. Current limitation

Version 3.1.0 implements Mode A only. There is no direct API key panel, OAuth, account connection, server proxy or automatic AI call. This is intentional: it avoids accidentally placing personal account credentials in a public static HTML project. Mode B and Mode C require a separate security and provider-compatibility design before implementation.
