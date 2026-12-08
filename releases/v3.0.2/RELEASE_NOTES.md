# Proposal Studio 3.0.2 — Partial-input proposal generation

## What changed

- The generated AI prompt now explicitly requires a complete, coherent first proposal using whatever project information is available, even when the questionnaire is only partially filled.
- The receiving AI must not stop to ask questions, wait for form completion, or make approval of assumptions/structure a prerequisite for delivering the first proposal.
- Missing factual information must be handled transparently: use clearly labeled proposed assumptions, explain their impact, and preserve explicit placeholders where real figures or verified facts are required. Fabricated facts, figures, sources, prices, names, credentials, or outcomes remain prohibited.
- Follow-up questions are moved to a clearly separated closing section for improving a later revision; they must not replace or block the initial complete proposal.
- A real internal navigation / table-of-contents menu is mandatory. Every principal section must have a unique anchor and a working menu link. The navigation must adapt to desktop and mobile, and print as a readable table of contents.
- The generated HTML must implement the Proposal Studio visual theme in actual CSS and components, not merely mention the theme: deep teal #1A4350, warm cream #FEEBD4, ivory #F9F5EE, brick accent #A64932, readable contrast, asymmetric cards, and consistent visual language.
- Both embedded Darvish font weights (400 and 700) remain mandatory and must be included in the generated standalone HTML.
- The generated document remains fully editable and must provide working Save/Download HTML, Print/Save PDF, and confirmed reset controls.
- Added visible application version 3.0.2 to the standalone HTML and archived the exact release file.

## Prompt workflow change

The previous requirement to ask up to seven questions one-by-one and wait for approval before generating the document has been removed. The new default is: analyze the supplied information, then produce the complete first HTML proposal immediately. The AI may list follow-up questions only at the end.

## Verification

- Confirmed the main HTML contains the new prompt instructions.
- Confirmed the old question-first / approval-gated workflow text is absent from the generated prompt.
- Automated UI regression test was extended to assert the prompt requirements and application version. Its result is recorded by the GitHub Actions workflow after this commit.

## Scope and limitations

This release changes the generated prompt and the questionnaire's version metadata. It does not itself generate a proposal or guarantee that every external AI model will obey the prompt identically. The produced proposal's menu, theme, embedded fonts, editing and export controls must still be validated on the actual HTML returned by the chosen model.

## Files

- Main: `Proposal-Studio-Offline.html`
- Archive: `releases/v3.0.2/Proposal-Studio-Offline.html`
- Regression test: `tests/ui-regression.mjs`
- Workflow: `.github/workflows/ui-regression.yml`
