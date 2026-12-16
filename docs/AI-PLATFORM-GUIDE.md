# Using Proposal Studio across ChatGPT, Claude and Google AI Studio

The workflow is platform-neutral; installation and file handling are platform-specific. A portable Markdown Skill is the source of truth. Do not assume that uploading a Skill to one product automatically installs it in another.

## What to keep together

For any platform, provide:
1. `skills/proposal-studio/SKILL.md` — the complete process and behavioral contract.
2. `docs/ARCHITECTURE.md` — what the offline app actually does.
3. `docs/JSON-CONTRACT.md` — data formats and compatibility rules.
4. The user's current `Proposal-Studio-Offline.html` file when the task requires exact template or application changes.
5. A project JSON backup or AI Handoff file when continuing a particular project.

The Skill alone does not contain a live copy of the user's project. The HTML application and project backup remain separate artifacts.

## ChatGPT

Possible ways to use the workflow:
- In an eligible custom agent/plugin environment, install the Skill as a packaged skill and connect only the explicitly configured repository tools.
- In a normal chat, attach the portable Skill and relevant architecture/JSON contract documents, or paste the Skill into the system/developer instruction area supported by the selected workspace.
- When using the existing Proposal Studio plugin, use its current installed version and verify that the latest skill files are actually present before relying on new behavior.

Do not claim that a normal chat has access to a user's local browser storage or offline HTML file unless the user attaches the file or a supported connector supplies it.

## Claude

- For a Claude environment that supports Skills, package the folder with its `SKILL.md` and supporting documents in the format accepted by that environment.
- For Claude Code, repository-level instructions can point to the portable Skill, while the actual project files remain in the repository.
- If the target Claude product does not support Skill upload, paste the workflow into its system/project instructions and attach the contracts as knowledge files.

Do not treat Claude Code repository instructions and a Claude chat Skill as identical installation mechanisms.

## Google AI Studio / Gemini

- Use the portable Skill as the model's system instruction (or split it into system instructions plus attached reference/knowledge files if the UI imposes length limits).
- Attach `ARCHITECTURE.md` and `JSON-CONTRACT.md` as grounding/reference material when supported.
- For multi-turn work, preserve the current project state by attaching the latest JSON backup or AI Handoff. Do not rely on model chat history as the only durable copy.
- If using an API integration, keep credentials outside the HTML and outside shared prompt files. Use server-side secrets management for any future service integration.

Google AI Studio system instructions are not the same as a packaged Claude Skill or a ChatGPT plugin. The same workflow text can be reused, but the installation steps differ.

## Standard invocation

Start a new idea:
> با Proposal Studio ایده زیر را از Discovery تا طرح اجرایی توسعه بده. مرحله‌ای پیش برو، اطلاعات نامعلوم را حدس نزن و در پایان خروجی هر مرحله و پرونده نهایی را آماده کن.

Continue an existing project:
> این فایل JSON / AI Handoff متعلق به Proposal Studio است. ابتدا نسخه و ساختار آن را اعتبارسنجی کن، تصمیم‌های قبلی را حفظ کن، تغییرات را مرحله‌ای پیشنهاد بده و نسخه جدید را بدون حذف تاریخچه تولید کن.

Produce the final offline document:
> بر اساس داده‌های تأییدشده پروژه، خروجی HTML مستقل و قابل ویرایش را با حفظ قالب واقعی Proposal Studio تولید کن. RTL، فونت Darvish، منوی داخلی، ذخیره/چاپ و قابلیت کار آفلاین را حفظ کن. نسخه، شاخه و SHA قالب منبع را گزارش بده.

## Portability limits

- A Markdown Skill is portable as instruction content, but its activation, tool permissions, memory, web access, file handling and repository access depend on the host platform.
- No platform should be told it has direct access to browser localStorage unless a real integration exists.
- A GitHub read-only connection can retrieve repository files; it cannot commit changes. A separate authorized write integration is required for repository mutations.
- The offline HTML app does not require an AI service to run. AI collaboration is an optional external workflow.
