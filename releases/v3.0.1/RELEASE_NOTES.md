# Proposal Studio 3.0.1 — Bugfix release

## Fixed issues
- Fixed the live analysis crash caused by treating a single DOM element as a collection when counting form fields.
- Fixed the same selector misuse in project clearing and demo checkbox initialization.
- Fixed the demo's audience-type and solicitation select values so they match actual option values; all visible demo fields now initialize with valid values.
- Reworked completion counting to include populated structured rows and their denominator, while excluding the hidden JSON carrier field.
- Progress percentages are clamped to 0–100 and both the top workflow progress line and side progress bar update together.
- Adding, editing, and removing structured rows now refreshes live progress.
- Added accessible progressbar roles and aria-valuenow values.

## Browser verification
GitHub Actions browser regression passed on Ubuntu 24.04 with Chromium and Playwright.

Verified:
1. Page startup without uncaught JavaScript errors.
2. All visible sample fields are populated; initial status is 101/101 and 100%.
3. Live analysis refreshes when a required field is cleared.
4. Both progress indicators and their ARIA values update.
5. Navigation through all four workflow stages.
6. Specialist fields appear for Feasibility Study.
7. Structured budget rows can be added and edited; line totals recalculate.
8. Structured-row changes update completion counts.
9. JSON v4 validation accepts valid data and rejects malformed structured JSON.
10. Local project save.
11. Clearing the form and reloading the sample.

Automated run: https://github.com/akhbarefarsiir-cell/Proposal-Studio/actions/runs/48106927666

## Scope and limitations
This regression run does not certify every browser, print/PDF rendering, remote MCP hosting, or cross-device synchronization. It covers the listed Chromium browser flows only.