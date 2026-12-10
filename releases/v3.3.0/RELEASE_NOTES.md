# Proposal Studio 3.3.0

## Added
- New AI Connection Hub in the top action bar beside the checklist tools.
- Provider selection for ChatGPT, Claude, and other AI services.
- Method selection per provider: ChatGPT plan usage, ChatGPT Secure MCP Tunnel, Claude local MCP, Claude remote connector, or manual handoff.
- The selected provider/method is saved locally as a non-secret preference and drives the action shown in every field assistant.
- New optional Electron desktop companion using OpenAI's official Sign in with ChatGPT DevKit.
- Direct field-level AI execution with an eligible ChatGPT account after the user separately approves ChatGPT plan usage.
- Responses from connected ChatGPT return to the field assistant's result box; users review and explicitly apply them to the form.
- Safe credential handling: DevKit runs in Electron's main process and Electron safeStorage encrypts credentials at rest. The renderer never receives tokens.
- Browser-only HTML keeps manual copy/open/paste handoff as its working fallback.

## Changed
- Version metadata and visible release version updated to 3.3.0.
- Field assistant now reflects the selected AI provider and connection method instead of always showing both ChatGPT and Claude actions.
- Integration and architecture documentation updated for the desktop runtime and connection methods.

## Privacy and security
- No ChatGPT password, browser cookie, session cookie, or API key is requested by Proposal Studio.
- ChatGPT requests are sent only after the user clicks the direct-run action in a field assistant.
- Project data remains in the local browser/desktop environment; no cloud project database or background sync was added.
- Linux systems without an approved OS credential backend (GNOME Keyring or KWallet) are blocked from saving ChatGPT credentials; plaintext fallback is not permitted.
- The official OpenAI DevKit is licensed under the Sign-in with ChatGPT DevKit Noncommercial License v1.0. Its complete definition of Noncommercial Purpose applies; review the license before distribution or use.

## Important limits
- Direct Sign in with ChatGPT is available through the desktop companion, not by opening the standalone HTML in an ordinary browser.
- The companion currently runs in development mode via Node.js and Electron; signed installers for Windows, macOS, and Linux are not included yet.
- Live OAuth, account eligibility, plan usage, model availability, and OS credential encryption must be tested on a real user device/account.
- Claude direct plan usage inside the HTML is not implemented. Claude remains available through local/remote MCP setup or manual handoff.
- Secure MCP Tunnel and Claude Remote MCP remain separate tool-connection methods and are not the same as direct model execution inside the form.

## Verification
- Browser regression tests cover provider/method selection, shared field-assistant behavior, all-field AI controls, select validation, dynamic specialist fields, and structured tables.
- Desktop runtime source syntax is checked in CI. A live sign-in cannot be validated in CI because it requires a real ChatGPT account and user consent.
