# اتصال‌های Proposal Studio — نسخه 3.3.0

## قابلیت‌های عملیاتی فعلی

1. **مرکز اتصال هوش مصنوعی:** انتخاب ChatGPT، Claude یا سایر مدل‌ها و روش اتصال از بالای فرم؛ تنظیم منتخب در همه دستیارهای فیلدی اعمال می‌شود.
2. **برنامه همراه دسکتاپ ChatGPT:** مسیر Sign in with ChatGPT با استفاده از سهمیه طرح در `integrations/chatgpt-desktop/` پیاده‌سازی شده است. این مسیر نیازمند اجرای برنامه Electron محلی و نصب DevKit رسمی OpenAI است.

3. **دستیار هوش مصنوعی در همه فیلدها:** در همه فیلدهای متنی و انتخابی، فیلدهای تخصصی پویا، گروه‌های چندانتخابی، خانه‌های جداول ساختاریافته و متن سند نهایی، دکمه کمک هوش مصنوعی وجود دارد. چهار حالت پیشنهاد/تکمیل، بازنویسی، نقد و توضیح دارد.
4. **AI Handoff میدانی:** برای هر فیلد، پرامپت با مقدار فعلی، گزینه‌های مجاز و زمینه پروژه تولید می‌شود. کاربر آن را به ChatGPT یا Claude می‌برد و پاسخ را پس از بازبینی به فیلد بازمی‌گرداند.
5. **AI Handoff جامع:** خروجی JSON و پرامپت جامع پروژه برای انتقال دستی به هر مدل.
6. **Local MCP Server:** ابزارهای فهرست، خواندن، ذخیره، بررسی و ساخت بسته انتقال از طریق MCP/STDIO؛ مناسب Claude Code و کلاینت‌های دسکتاپ سازگار.
7. **Claude Skill:** نسخه فعال در `.claude/skills/proposal-studio/SKILL.md` و نسخه مرجع در `integrations/claude-skill/SKILL.md`.
8. **ذخیره‌سازی محلی:** داده‌های فرم در مرورگر و فایل‌های MCP در پوشه محلی MCP باقی می‌مانند. این دو محل در نسخه فعلی همگام‌سازی خودکار ندارند.

## روش‌های اتصال و وضعیت واقعی

| روش | وضعیت در 3.3.0 | توضیح |
|---|---|---|
| دستیار داخل HTML با انتقال دستی | آماده | پرامپت اختصاصی هر فیلد ساخته می‌شود؛ پاسخ با اقدام کاربر وارد فرم می‌شود. |
| AI Handoff جامع | آماده | خروجی JSON/پرامپت برای ChatGPT، Claude و مدل‌های دیگر. |
| Sign in with ChatGPT + ChatGPT plan usage | برنامه همراه دسکتاپ در این شاخه اضافه شده؛ نیازمند نصب و آزمون روی دستگاه کاربر | برای open-source/local apps و کاربران واجد شرایط Plus/Pro قابل استفاده است؛ بدون API key، با رضایت جداگانه برای plan usage. DevKit رسمی OpenAI مجوز Noncommercial دارد. |
| ChatGPT Secure MCP Tunnel | آماده‌سازی نشده | Local MCP/STDIO از نظر transport قابل استفاده است؛ نیازمند tunnel_id، runtime API key، مجوزهای Platform و ChatGPT workspace واجد شرایط. Tunnel خصوصی است و برای انتشار عمومی plugin نیست. |
| Local MCP / STDIO | آماده | اتصال محلی به Claude Code و کلاینت‌های دسکتاپ سازگار؛ برای ChatGPT Web به‌تنهایی کافی نیست. |
| ChatGPT App با Apps SDK و MCP UI | معماری مستند؛ استقرار نشده | به endpoint/اتصال MCP، رابط MCP App، آزمون و تنظیم دسترسی نیاز دارد. |
| Claude Remote MCP Connector | معماری مستند؛ استقرار نشده | به MCP راه‌دور قابل دسترس از HTTPS پورت 443 و مجوزدهی نیاز دارد. |
| API مستقیم و چت واقعی داخل HTML | پیاده‌سازی نشده | نیازمند کلید API و backend امن است؛ کلید نباید داخل HTML/JavaScript یا مخزن عمومی باشد. هزینه API جدا از اشتراک ChatGPT/Claude است. |
| بارگذاری فایل به‌عنوان دانش | قابل انجام به‌صورت دستی | فایل و راهنما را می‌توان به ابزارهای هوش مصنوعی داد؛ این کار HTML را اجرا نمی‌کند. |
| استفاده از اشتراک مصرف‌کننده Claude به‌عنوان API | پشتیبانی رسمی عمومی برای برنامه ثالث ندارد | برای برنامه‌های ثالث از API key یا linked billing سازمان Claude Console استفاده می‌شود؛ اشتراک‌های مصرف‌کننده Claude قابل اتصال به linked billing نیستند. |
| دریافت رمز عبور یا کوکی حساب AI | پشتیبانی نمی‌شود | پروژه هرگز رمز عبور، کوکی نشست یا کد یک‌بارمصرف را دریافت یا ذخیره نمی‌کند. |

## Sign in with ChatGPT: مسیر درست ورود و استفاده از سهمیه طرح

OpenAI برای پروژه‌های متن‌باز و برنامه‌های محلی DevKit رسمی دارد:
- کاربران واجد شرایط Plus/Pro می‌توانند با حساب ChatGPT وارد شوند.
- ورود هویت (Identity) و اجازه استفاده از سهمیه طرح (ChatGPT plan usage) دو مجوز جدا هستند.
- کاربر باید plan usage را جداگانه تأیید کند؛ ورود به‌تنهایی کافی نیست.
- runtime محلی باید توکن‌ها را با رمزنگاری سیستم‌عامل ذخیره کند و هیچ‌گاه آن‌ها را به HTML/renderer ندهد.
- ChatGPT Free واجد شرایط plan usage این مسیر نیست.
- DevKit رسمی OpenAI مجوز Noncommercial دارد؛ برای استفاده تجاری باید مجوز کتبی/تأیید OpenAI دریافت شود. قبل از افزودن آن به مخزن عمومی، وضعیت تجاری پروژه باید مشخص شود.

منابع رسمی:
- https://developers.openai.com/cookbook/articles/sign-in-with-chatgpt
- https://github.com/openai/sign-in-with-chatgpt-devkit
- https://openai.com/policies/sign-in-with-chatgpt-terms/

## Secure MCP Tunnel برای ChatGPT محلی

Secure MCP Tunnel امکان اتصال MCP server خصوصی را بدون انتشار endpoint عمومی فراهم می‌کند. Tunnel Client می‌تواند سرور STDIO یا HTTP محلی را اجرا کند. برای استفاده، tunnel_id، runtime API key و مجوزهای Platform/Workspace لازم است. این روش با SIWC متفاوت است: Tunnel فقط ابزارهای محلی Proposal Studio را به ChatGPT وصل می‌کند؛ SIWC اجازه می‌دهد خود برنامه محلی با رضایت کاربر از سهمیه ChatGPT برای AI داخلی استفاده کند.

منبع رسمی: https://developers.openai.com/api/docs/guides/secure-mcp-tunnels

## Claude و حساب شخصی

برای Claude، اشتراک‌های مصرف‌کننده Free/Pro/Max به‌عنوان اعتبار API عمومی برای ابزار ثالث ارائه نشده‌اند. برای برنامه ثالث باید از API key در Claude Console یا linked billing سازمانی استفاده شود؛ اشتراک‌های مصرف‌کننده در linked billing قابل اتصال نیستند.

منابع رسمی:
- https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account
- https://support.claude.com/en/articles/18467148-use-your-claude-platform-account-in-a-third-party-app

## معماری و وضعیت استقرار

- فایل HTML مستقل در مرورگر همچنان Local-first و بدون ارسال خودکار داده است؛ روش AI در این حالت، انتقال دستی پرامپت و پاسخ است.
- برنامه همراه Electron در `integrations/chatgpt-desktop/` مسیر Sign in with ChatGPT و اجرای مستقیم درخواست فیلدها با سهمیه طرح کاربر را پیاده‌سازی می‌کند.
- اتصال و اجرای مستقیم فقط در برنامه همراه و پس از رضایت صریح کاربر فعال می‌شود؛ حساب و توکن در HTML یا localStorage ذخیره نمی‌شوند.
- داده پروژه در مرورگر یا دستگاه کاربر باقی می‌ماند؛ پایگاه داده مرکزی و همگام‌سازی ابری اضافه نشده است.
- Local MCP و localStorage HTML هنوز خودکار همگام نیستند.
- Secure MCP Tunnel و Claude Remote MCP در این شاخه مستند شده‌اند اما برای این پروژه پیکربندی/میزبانی نشده‌اند.

**محدودیت صریح:** نسخه 3.3.0 افزونه عمومی منتشرشده در دایرکتوری ChatGPT یا Claude نیست. اجرای مستقیم ChatGPT به برنامه همراه دسکتاپ نیاز دارد؛ اجرای فایل HTML در مرورگر از انتقال دستی استفاده می‌کند. آزمون زنده ورود و سهمیه نیازمند حساب واجد شرایط و تأیید کاربر است.


## برنامه همراه دسکتاپ ChatGPT

مسیر مستقیم و بدون API Key اکنون در `integrations/chatgpt-desktop/` آماده شده است. کاربر با اجرای `npm run setup` و سپس `npm start` برنامه همراه را راه‌اندازی می‌کند. این برنامه همان HTML اصلی را در Electron امن باز می‌کند، ورود رسمی ChatGPT را انجام می‌دهد و پس از تأیید مجوز سهمیه طرح، درخواست‌های دستیار هر فیلد را از طریق DevKit محلی اجرا می‌کند.

- رمز عبور حساب ChatGPT در Proposal Studio دریافت نمی‌شود.
- توکن‌ها فقط در فرایند اصلی Electron و با safeStorage سیستم‌عامل ذخیره می‌شوند؛ در Linux، backend ناامن یا بدون Keyring پذیرفته نیست.
- اجرای مستقیم در HTML بازشده در مرورگر فعال نیست؛ آن حالت از AI Handoff دستی استفاده می‌کند.
- برنامه هیچ داده‌ای را هنگام اتصال یا در پس‌زمینه ارسال نمی‌کند؛ ارسال هر فیلد فقط با کلیک کاربر روی «اجرای مستقیم با حساب ChatGPT» انجام می‌شود.
- مجوز DevKit رسمی OpenAI، Noncommercial License v1.0 است. تعریف Noncommercial در متن مجوز را پیش از توزیع یا استفاده بررسی کنید.

راهنما: [integrations/chatgpt-desktop/README.md](chatgpt-desktop/README.md)
