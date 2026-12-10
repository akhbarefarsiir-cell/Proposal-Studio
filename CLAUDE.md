<!-- skill-sync:start (این بخش خودکار از مخزن اسکیل همگام می‌شود؛ اینجا ویرایش نکن) -->
# قوانین این پروژه
- برای هر کار روی این پروژه‌ی پایتون (اجرا، باگ، قابلیت جدید، تست، دیپلوی، مستندات) از اسکیل principal-python-engineering-system استفاده کن.
- اول فقط SKILL.md اسکیل را بخوان، بعد طبق جدول ROUTING فقط فایل‌های لازم از references/ را بارگذاری کن. هرگز کل پوشه را نخوان.
- اولین خط پیشرفت را این‌طور بنویس: Loaded: <نام فایل‌ها>
- مستندات و گزارش نهایی به فارسی باشد.
- اگر اسکیل خلاصه‌ی حساب (anthropic-skills:principal-python-engineering-system) هم فعال بود، در این پروژه فقط نسخه‌ی کامل داخل .claude/skills/principal-python-engineering-system را استفاده کن؛ نسخه‌ی خلاصه را بارگذاری نکن.
- این اسکیل و همین بخش از CLAUDE.md از مخزن akhbarefarsiir-cell/skills-principal-python-engineering-system همگام‌سازی می‌شوند. آن‌ها را در مخزن پروژه ویرایش نکن؛ هر تغییر در مدیریت اسکیل‌ها را در مخزن اسکیل انجام بده تا خودکار به همه‌ی مخزن‌ها برسد.
- هر ربات تلگرام از نسخه‌ی اول این سه قابلیت اجباری را دارد (جزئیات: references/bot-standard.md): ۱) پیام «✅ <نام ربات> روشن شد.» / «⏹ <نام ربات> خاموش شد.» با گزارش ابزارهای در دسترس و خط آخر «برای مدیریت /start بزنید.»، و ری‌استارت خودکار (Docker `restart: unless-stopped` یا systemd `Restart=always`)؛ ۲) کانال‌های عضویت اجباری که از پنل مدیریت ربات اضافه و حذف می‌شوند؛ ۳) تیک «بکاپ و گزارش به @ai_gozaresh_bot» در پنل مدیریت. در هر کار روی ربات موجود، نبودِ هرکدام را بررسی و اضافه کن.
<!-- skill-sync:end -->

# Claude / Claude Code Project Instructions

قبل از پاسخ‌گویی، تحلیل، ویرایش یا اجرای هر تغییری در این پروژه، `AI_WORKING_INSTRUCTIONS.md` را به‌عنوان دستورالعمل مرجع کامل بخوان و رعایت کن. برای شناخت پروژه `README.md` را نیز بخوان.

- نوع سند را پیش از نگارش تشخیص بده؛ یک قالب ثابت را تحمیل نکن.
- هیچ آمار، منبع، قیمت یا واقعیتی را جعل نکن.
- داده‌های محرمانه را بدون تأیید صریح ارسال نکن.
- قبل از تغییر فایل‌ها، اثر تغییر را بررسی کن و پس از آن آزمون و گزارش ارائه بده.
- README و مستندات را با رفتار واقعی نرم‌افزار هماهنگ نگه دار.


## Version preservation (mandatory)

Before editing, read `docs/VERSIONING_POLICY.md`. Preserve all prior releases, commits, project snapshots and document revisions. Work on a feature branch, create immutable release archives and notes, and never truncate revision history. Restore by creating a new revision. Archive projects instead of deleting them. Never force-push or merge without explicit user authorization. Keep README, skills, tests and release notes synchronized.
