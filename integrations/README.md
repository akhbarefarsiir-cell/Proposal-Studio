# اتصال‌های Proposal Studio — نسخه 3.2.0

## قابلیت‌های عملیاتی فعلی

1. **دستیار هوش مصنوعی در همه فیلدها:** در همه فیلدهای متنی و انتخابی، فیلدهای تخصصی پویا، گروه‌های چندانتخابی، خانه‌های جداول ساختاریافته و متن سند نهایی، دکمه کمک هوش مصنوعی وجود دارد. چهار حالت پیشنهاد/تکمیل، بازنویسی، نقد و توضیح دارد.
2. **AI Handoff میدانی:** برای هر فیلد، پرامپت با مقدار فعلی، گزینه‌های مجاز و زمینه پروژه تولید می‌شود. کاربر آن را به ChatGPT یا Claude می‌برد و پاسخ را پس از بازبینی به فیلد بازمی‌گرداند.
3. **AI Handoff جامع:** خروجی JSON و پرامپت جامع پروژه برای انتقال دستی به هر مدل.
4. **Local MCP Server:** ابزارهای فهرست، خواندن، ذخیره، بررسی و ساخت بسته انتقال از طریق MCP/STDIO؛ مناسب Claude Code و کلاینت‌های دسکتاپ سازگار.
5. **Claude Skill:** نسخه فعال در `.claude/skills/proposal-studio/SKILL.md` و نسخه مرجع در `integrations/claude-skill/SKILL.md`.
6. **ذخیره‌سازی محلی:** داده‌های فرم در مرورگر و فایل‌های MCP در پوشه محلی MCP باقی می‌مانند. این دو محل در نسخه فعلی همگام‌سازی خودکار ندارند.

## روش‌های اتصال و وضعیت واقعی

| روش | وضعیت در 3.2.0 | توضیح |
|---|---|---|
| دستیار داخل HTML با انتقال دستی | آماده | پرامپت اختصاصی هر فیلد ساخته می‌شود؛ پاسخ با اقدام کاربر وارد فرم می‌شود. |
| AI Handoff جامع | آماده | خروجی JSON/پرامپت برای ChatGPT، Claude و مدل‌های دیگر. |
| Sign in with ChatGPT + ChatGPT plan usage | نیازمند پیاده‌سازی runtime محلی و بررسی مجوز | برای open-source/local apps و کاربران واجد شرایط Plus/Pro قابل استفاده است؛ بدون API key، با رضایت جداگانه برای plan usage. DevKit رسمی OpenAI مجوز Noncommercial دارد. |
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

با توجه به انتخاب Local-first و موکول‌کردن میزبانی عمومی به آینده:
- داده‌های پروژه در دستگاه کاربر باقی می‌مانند.
- HTML مستقل هیچ درخواست خودکاری به شبکه نمی‌فرستد.
- هیچ حساب مرکزی یا پایگاه داده ابری ساخته نشده است.
- دکمه‌های AI در HTML فعلاً پرامپت را آماده می‌کنند؛ ارسال داده با اقدام آگاهانه کاربر انجام می‌شود.
- Local MCP و localStorage HTML خودکار همگام نیستند.
- SIWC هنوز در runtime محلی پیاده‌سازی نشده؛ ابتدا باید وضعیت تجاری/غیرتجاری روشن و مجوز DevKit بررسی شود.
- ChatGPT Secure MCP Tunnel هنوز پیکربندی نشده است.
- اتصال عمومی، OAuth server، حساب چندکاربره و همگام‌سازی ابری هنوز فعال نیستند.

**محدودیت صریح:** نسخه 3.2.0 افزونه عمومی آماده نصب در دایرکتوری ChatGPT یا Claude نیست و اتصال ابری عملیاتی ندارد. قابلیت AI میدانی و مسیرهای اتصال مستند شده‌اند؛ اتصال SIWC و Tunnel به مراحل بعدی و پیش‌نیازهای بالا وابسته‌اند.
