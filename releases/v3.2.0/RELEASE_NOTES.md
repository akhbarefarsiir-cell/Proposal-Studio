# Proposal Studio 3.2.0

## Added
- Field-level AI assistant controls for all text/select form fields, conditional specialist fields, multi-select groups, structured table cells, and the final document editor.
- Four AI actions per field: draft/suggest, professional rewrite, review, and explain.
- Context-aware prompts that include the field's current value, available select options, and current project context.
- Manual response review and application back into the selected field.
- One-click copy and open ChatGPT/Claude workflow without automatic data transmission.

## Privacy and integration boundaries
- The HTML remains offline-first and does not request ChatGPT/Claude passwords, session cookies, or API keys.
- The assistant prepares prompts; actual model execution happens in the user's own ChatGPT or Claude conversation.
- No direct model API, remote MCP endpoint, public ChatGPT App, Claude Remote Connector, OAuth server, cloud account, or cross-device sync is claimed as operational.
- Sign in with ChatGPT / ChatGPT plan usage is documented as the preferred local no-API-key route for eligible Plus/Pro users, but is not bundled in 3.2.0. The official OpenAI DevKit is Noncommercial-licensed, so implementation is gated on confirmation that the project use is noncommercial or on separate OpenAI permission.
- Documentation explains how Apps SDK, Remote MCP, and OAuth can be added after hosting and security decisions.

## Compatibility
- Existing project JSON schema remains unchanged.
- Existing localStorage project library and Local MCP/STDIO are retained.
- Structured table values remain part of the existing structuredData payload.

## Verification notes
- Source-level integration checks were performed against the repository's existing HTML structure.
- Full browser interaction, clipboard permissions, provider sign-in, and live ChatGPT/Claude connector tests require a browser session and provider accounts; they are not claimed as completed in this repository update.
