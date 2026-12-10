import { app, BrowserWindow, ipcMain, safeStorage, shell } from "electron";
import { createChatGPT, CHATGPT_USAGE_URL } from "@siwc/local";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, "../..");
const htmlFile = join(projectRoot, "Proposal-Studio-Offline.html");
const htmlUrl = pathToFileURL(htmlFile).href;
let mainWindow;
let chatgpt;
let models = [];
let busy = false;
let lastError = null;

app.setName("Proposal Studio");

function encryptionAvailable() {
  if (!app.isReady() || !safeStorage.isEncryptionAvailable()) return false;
  if (process.platform !== "linux") return true;
  const backend = safeStorage.getSelectedStorageBackend?.();
  return ["gnome_libsecret", "kwallet", "kwallet5", "kwallet6"].includes(backend);
}

const credentialEncryption = {
  id: "proposal-studio-electron-safe-storage-v1",
  isAvailable: encryptionAvailable,
  encrypt(plaintext) {
    if (!encryptionAvailable()) throw new Error("رمزنگاری امن سیستم‌عامل در دسترس نیست؛ اتصال برای جلوگیری از ذخیره ناامن متوقف شد.");
    return safeStorage.encryptString(plaintext);
  },
  decrypt(ciphertext) {
    if (!encryptionAvailable()) throw new Error("رمزگشایی امن سیستم‌عامل در دسترس نیست؛ اتصال برای جلوگیری از افشای اطلاعات متوقف شد.");
    return safeStorage.decryptString(Buffer.from(ciphertext));
  }
};



function safeError(error) {
  return error instanceof Error ? error.message : "عملیات هوش مصنوعی انجام نشد. دوباره تلاش کنید.";
}

async function snapshot() {
  return {
    session: await chatgpt.getSession(),
    models,
    busy,
    error: lastError,
    encryptionAvailable: encryptionAvailable()
  };
}

function publish() {
  if (mainWindow && !mainWindow.isDestroyed()) {
    void snapshot().then((state) => {
      if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send("proposal-studio:state", state);
    });
  }
}



function assertTrusted(event) {
  if (!mainWindow || mainWindow.isDestroyed() || event.sender !== mainWindow.webContents || event.senderFrame !== mainWindow.webContents.mainFrame) {
    throw new Error("این عملیات فقط از پنجره محلی Proposal Studio مجاز است.");
  }
}

function handle(channel, action) {
  ipcMain.handle("proposal-studio:" + channel, async (event, ...args) => {
    assertTrusted(event);
    return action(...args);
  });
}

handle("get-state", async () => snapshot());

handle("sign-in", async (reconsent = false) => {
  if (busy) throw new Error("ابتدا عملیات اتصال جاری را تمام کنید.");
  if (!encryptionAvailable()) throw new Error("رمزنگاری امن سیستم‌عامل فعال نیست. در لینوکس باید GNOME Keyring یا KWallet در دسترس باشد.");
  busy = true;
  lastError = null;
  publish();
  try {
    const session = await chatgpt.signIn({ reconsent: reconsent === true });
    models = session.status === "connected" && session.sharing ? await chatgpt.listModels() : [];
    return await snapshot();
  } catch (error) {
    lastError = safeError(error);
    throw new Error(lastError);
  } finally {
    busy = false;
    publish();
  }
});

handle("disconnect", async () => {
  if (busy) throw new Error("ابتدا عملیات جاری را تمام کنید.");
  busy = true;
  lastError = null;
  publish();
  try {
    await chatgpt.disconnect();
    models = [];
    return await snapshot();
  } catch (error) {
    lastError = safeError(error);
    throw new Error(lastError);
  } finally {
    busy = false;
    publish();
  }
});

handle("generate", async (prompt) => {
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 24000) {
    throw new Error("متن درخواست خالی است یا از حد مجاز ۲۴۰۰۰ نویسه بیشتر شده است.");
  }
  if (busy) throw new Error("یک درخواست دیگر در حال اجراست؛ کمی صبر کنید.");
  const session = await chatgpt.getSession();
  if (session.status !== "connected" || !session.sharing) {
    throw new Error("اتصال حساب یا اجازه استفاده از سهمیه ChatGPT فعال نیست.");
  }
  busy = true;
  lastError = null;
  publish();
  try {
    if (!models.length) models = await chatgpt.listModels();
    if (!models.length) throw new Error("برای این حساب مدل قابل استفاده‌ای برنگشت.");
    const result = await chatgpt.streamResponse({
      model: models[0].slug,
      input: prompt,
      instructions: "You are the AI assistant inside Proposal Studio. Follow the user's field-specific instructions. Do not invent facts, sources, prices, dates, credentials, or outcomes. Mark assumptions and missing information explicitly. Return the complete answer in the language requested by the prompt."
    });
    return { text: result.text, model: models[0].slug };
  } catch (error) {
    lastError = safeError(error);
    throw new Error(lastError);
  } finally {
    busy = false;
    publish();
  }
});

handle("open-usage", async () => {
  await shell.openExternal(CHATGPT_USAGE_URL);
  return true;
});

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 980,
    minWidth: 980,
    minHeight: 680,
    backgroundColor: "#f4f6fb",
    webPreferences: {
      preload: join(here, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    const target = new URL(url);
    const allowed = new Set([
      "https://chatgpt.com",
      "https://claude.ai",
      "https://github.com",
      "https://developers.openai.com",
      "https://support.claude.com"
    ]);
    if (allowed.has(target.origin)) void shell.openExternal(target.href);
    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (url === htmlUrl) return;
    event.preventDefault();
    try {
      const target = new URL(url);
      if (["https://chatgpt.com", "https://claude.ai", "https://github.com", "https://developers.openai.com", "https://support.claude.com"].includes(target.origin)) {
        void shell.openExternal(target.href);
      }
    } catch { /* Ignore malformed navigation attempts. */ }
  });

  void mainWindow.loadFile(htmlFile);
  mainWindow.on("closed", () => { mainWindow = undefined; });
}

app.whenReady().then(async () => {
  chatgpt = createChatGPT({
    appName: "Proposal Studio",
    appId: "proposal-studio",
    redirectPort: 0,
    storageDir: join(app.getPath("userData"), "chatgpt"),
    credentialEncryption,
    sendHostId: true,
    openBrowser: async (url) => {
      const target = new URL(url);
      if (target.origin !== "https://auth.openai.com") throw new Error("نشانی ورود مورد انتظار OpenAI نیست.");
      await shell.openExternal(target.href);
    }
  });
  chatgpt.subscribe((session) => {
    if (session.status !== "connected" || !session.sharing) models = [];
    publish();
  });
  await chatgpt.getSession();
  createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

