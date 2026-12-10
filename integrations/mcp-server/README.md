# Proposal Studio — Local MCP Server

این سرور، ابزارهای محلی Proposal Studio را از طریق MCP در اختیار کلاینت‌های سازگار قرار می‌دهد. نسخه فعلی از STDIO استفاده می‌کند و برای اجرای محلی در Claude Code و کلاینت‌های دسکتاپ مناسب است.

## پیش‌نیازها و نصب

- Node.js نسخه 20 یا بالاتر
- دسترسی به ترمینال
- Claude Code یا یک کلاینت MCP سازگار با STDIO

در پوشه integrations/mcp-server دستور npm install را اجرا کنید. برای آزمون منطق پایه، npm test را اجرا کنید.

## اتصال به Claude Code

فایل نمونه تنظیمات .mcp.json.example را ببینید. مسیرهای نمونه را با مسیر واقعی سیستم خود جایگزین کنید و فایل را در ریشه پروژه با نام .mcp.json قرار دهید. سپس در Claude Code اتصال MCP را بررسی و تأیید کنید.

نمونه تنظیمات:
{
  "mcpServers": {
    "proposal-studio-local": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/Proposal-Studio/integrations/mcp-server/server.mjs"],
      "env": {
        "PROPOSAL_STUDIO_DATA_DIR": "/ABSOLUTE/PATH/Proposal-Studio/local-data"
      }
    }
  }
}

## ابزارهای MCP

| ابزار | کاربرد |
|---|---|
| proposal_list_projects | فهرست پروژه‌های ذخیره‌شده در پوشه محلی |
| proposal_get_project | خواندن یک پروژه |
| proposal_save_project | ذخیره پروژه JSON در پوشه محلی |
| proposal_inspect_project | بررسی اولیه فیلدهای کلیدی و جدول‌های ساختاریافته |
| proposal_list_templates | فهرست قالب‌های آغازین |
| proposal_build_ai_handoff | ساخت متن انتقال اطلاعات به مدل هوش مصنوعی |

## محل نگهداری و امنیت

- فایل‌ها در مسیر PROPOSAL_STUDIO_DATA_DIR ذخیره می‌شوند؛ در صورت تنظیم‌نشدن، پوشه data کنار سرور استفاده می‌شود.
- این نسخه حساب کاربری، رمزنگاری در حالت سکون، پایگاه داده مرکزی، همگام‌سازی ابری یا کنترل دسترسی چندکاربره ندارد.
- ابزارها فقط به پوشه داده محلی تنظیم‌شده دسترسی دارند؛ فایل‌های دیگر سیستم را جست‌وجو نمی‌کنند.
- هیچ کلید API مدل هوش مصنوعی در این سرور ذخیره نمی‌شود.
- پیش از ارسال اطلاعات به یک مدل هوش مصنوعی، داده‌های محرمانه، اطلاعات تماس و اسرار تجاری را بازبینی کنید.
- پوشه داده محلی را در مخزن عمومی Git قرار ندهید.

## اتصال خصوصی به ChatGPT با Secure MCP Tunnel

سرور فعلی از STDIO استفاده می‌کند و از نظر transport می‌تواند از طریق **OpenAI Secure MCP Tunnel** به ChatGPT متصل شود؛ در این مسیر لازم نیست پورت ورودی باز شود یا سرور به‌صورت عمومی در اینترنت منتشر شود.

پیش‌نیازها:
- دسترسی به OpenAI Platform و ساخت tunnel.
- دریافت `tunnel_id` و تنظیم مجوزهای لازم برای ساخت/استفاده از tunnel.
- نصب و اجرای `tunnel-client` رسمی با runtime API key مخصوص Tunnel؛ این کلید، API key مدل نیست، اما credential محرمانه پلتفرم است و نباید در مخزن، فایل نمونه یا HTML قرار گیرد.
- اتصال tunnel به workspace/organization واجد شرایط ChatGPT و افزودن custom MCP در تنظیمات همان workspace.

محدودیت پلن ChatGPT همچنان اعمال می‌شود: Business و Enterprise/Edu از full MCP پشتیبانی می‌کنند؛ Pro دسترسی read/fetch دارد؛ Free در فهرست پلن‌های پشتیبانی‌شده custom MCP نیست. Tunnel به‌تنهایی این محدودیت‌ها را برطرف نمی‌کند.

**تفاوت مهم:** Secure MCP Tunnel فقط ابزارهای محلی این سرور را به ChatGPT وصل می‌کند. این قابلیت، هوش مصنوعی را داخل HTML اجرا نمی‌کند و از سهمیه ChatGPT برای درخواست‌های داخلی HTML استفاده نمی‌کند؛ برای آن مسیر باید SIWC در یک runtime محلی جداگانه پیاده‌سازی شود.

## اتصال Claude Web و انتشار عمومی

برای Claude Web، Custom Connector به Remote MCP نیاز دارد که از زیرساخت Anthropic قابل دسترس و روی HTTPS پورت 443 باشد؛ Local STDIO به‌تنهایی برای Claude Web کافی نیست.

برای انتشار عمومی یک افزونه/اپ، Secure MCP Tunnel خصوصی کافی نیست؛ باید endpoint HTTPS پایدار، احراز هویت، جداسازی داده کاربران و آزمون امنیتی فراهم شود.

این مخزن هنوز tunnel-client، tunnel_id، endpoint راه‌دور، OAuth server یا public connector را پیکربندی نکرده است.


## استفاده از MCP در نسخه 3.3.0

مرکز اتصال هوش مصنوعی داخل HTML بین «استفاده مستقیم از سهمیه ChatGPT» و «اتصال ابزارهای MCP به ChatGPT» تفاوت می‌گذارد. برای اجرای درخواست‌های فیلدها از سهمیه ChatGPT، برنامه همراه دسکتاپ را به کار ببرید؛ Secure MCP Tunnel فقط ابزارهای MCP را در اختیار ChatGPT قرار می‌دهد و جایگزین SIWC برای اجرای مستقیم داخل فرم نیست.
