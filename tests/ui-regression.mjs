import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseURL = process.env.BASE_URL || "http://127.0.0.1:4173/Proposal-Studio-Offline.html";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const pageErrors = [];
page.on("pageerror", error => pageErrors.push(error.message));

try {
  await page.goto(baseURL, { waitUntil: "load" });
  await page.waitForSelector("#liveAnalysis");
  assert.deepEqual(pageErrors, [], "startup JavaScript errors: " + pageErrors.join(" | "));

  // Startup: demo data, live diagnosis and both progress indicators must render.
  const startup = await page.evaluate(() => ({
    filled: document.querySelector("#filled").textContent,
    percent: document.querySelector("#percent").textContent,
    analysis: document.querySelector("#liveAnalysis").textContent,
    topWidth: document.querySelector("#progress").style.width,
    sideWidth: document.querySelector("#sideProgress").style.width,
    topAria: document.querySelector(".progress").getAttribute("aria-valuenow"),
    sideAria: document.querySelector(".bar").getAttribute("aria-valuenow"),
    blankFields: [...document.querySelectorAll("[data-k]")].filter(el => !["structuredData","workflowRoute","outputLanguage","contractPartyA","contractPartyB","contractScope","contractPrice","contractTerm","contractIP","contractConfidentiality","contractChangeExit","contractDispute","contractSpecial","launchCriteria","launchGovernance","reportingCycle","launchChangeControl","handoverAcceptance","postEvaluation"].includes(el.dataset.k) && !String(el.value || "").trim()).map(el => el.dataset.k),
    checkedQA: document.querySelectorAll("[data-q]:checked").length,
    duplicateKeys: (() => { const ks = [...document.querySelectorAll("[data-k]")].map(e => e.dataset.k); return ks.filter((k, i) => ks.indexOf(k) !== i); })()
  }));
  console.log("STARTUP DIAGNOSTIC", JSON.stringify(startup));
  assert.match(startup.filled, /[1-9۰-۹]/, "sample fields should be counted");
  assert.match(startup.percent, /[1-9۰-۹]/, "the demonstration project should show measurable completion");
  assert.deepEqual(startup.blankFields, [], "every visible sample field should have a valid selected or entered value");
  assert.match(startup.analysis, /موارد ناقص|وضعیت اولیه مناسب/, "live analysis should render");
  assert.notEqual(startup.topWidth, "0%", "top progress line should advance");
  assert.equal(startup.topWidth, startup.sideWidth, "both progress indicators should agree");
  assert.equal(startup.topAria, startup.sideAria, "accessible progress values should agree");
  assert.equal(startup.checkedQA, 0, "QA checklist must start unchecked in demo mode");
  assert.deepEqual(startup.duplicateKeys, [], "data-k attributes must be unique across all stages");

  // Editing a field must update diagnosis and progress immediately.
  const before = startup.filled;
  await page.locator('textarea[data-k="problem"]').fill("");
  const after = await page.locator("#filled").textContent();
  assert.notEqual(after, before, "clearing a completed field should refresh the live completion count");
  assert.match(await page.locator("#liveAnalysis").textContent(), /مسئله، نیاز یا فرصت/, "live diagnosis should identify the newly missing problem field");

  // All six workflow stages must be navigable in both directions.
  for (let step = 0; step < 6; step++) {
    await page.locator('.stepbtn[data-step="' + step + '"]').click();
    assert.equal(await page.locator(".stage").nth(step).isVisible(), true, "stage " + step + " should be visible");
  }
  await page.locator('.stepbtn[data-step="0"]').click();

  // Specialist fields must appear after changing the selected document type.
  await page.locator('select[data-k="selfDoc"]').selectOption({ label: "Feasibility Study / مطالعه امکان‌سنجی" });
  await page.locator(".stepbtn[data-step='1']").click();
  assert.ok(await page.locator('#specialFields textarea[data-k="feasibilityMarket"]').count(), "feasibility specialist fields should be rendered");

  // Structured tables: add/edit row and verify budget calculation.
  const countBeforeAdd = await page.locator("#filled").textContent();
  await page.evaluate(() => addStructuredRow("budget"));
  const countAfterAdd = await page.locator("#filled").textContent();
  assert.equal(countAfterAdd, countBeforeAdd, "adding an unedited blank structured row must not distort the completion denominator");
  const budgetInputs = page.locator('#budgetRows input[data-field="quantity"]');
  const budgetIndex = await budgetInputs.count() - 1;
  await budgetInputs.nth(budgetIndex).fill("2");
  const countAfterEdit = await page.locator("#filled").textContent();
  assert.notEqual(countAfterEdit, countAfterAdd, "editing a previously empty structured row should refresh the completion numerator");
  const costs = page.locator('#budgetRows input[data-field="unitCost"]');
  await costs.nth(budgetIndex).fill("۱۰");
  const row = page.locator("#budgetRows tr").nth(budgetIndex);
  assert.match(await row.locator(".row-total").textContent(), /۲۰|20/, "budget row total should parse Persian digits and equal quantity times unit cost");

  // Import normalization must accept v4 and reject malformed structured registers.
  const importCheck = await page.evaluate(() => {
    const valid = normalizeProjectData({
      schema: "proposal-studio-project",
      schema_version: 4,
      project: { title: "Regression test", idea: "Test", specialAnswers: {}, structuredData: JSON.stringify({ budget: [{ category: "Test" }] }) }
    });
    let rejected = false;
    try {
      normalizeProjectData({
        schema: "proposal-studio-project",
        schema_version: 4,
        project: { title: "Bad", structuredData: "{broken" }
      });
    } catch { rejected = true; }
    return { title: valid.title, rejected };
  });
  assert.equal(importCheck.title, "Regression test");
  assert.equal(importCheck.rejected, true, "invalid structured JSON must be rejected");

  // Local save and restore should preserve project data.
  const saved = await page.evaluate(async () => {
    state.isDemo = false;
    state.projectId = null;
    return await saveLocalProject(false);
  });
  assert.equal(saved, true, "local project should save");
  const libraryCount = await page.evaluate(() => readLocalLibrary().length);
  assert.ok(libraryCount >= 1, "saved project should exist in local library");

  // Clearing and reloading the sample must work via the in-page confirmation dialog.
  const clearPromise = page.evaluate(() => clearProject());
  await page.locator("#appDialogConfirmBtn").waitFor({ state: "visible" });
  await page.locator("#appDialogConfirmBtn").click();
  await clearPromise;
  assert.match(await page.locator("#percent").textContent(), /۰/);
  await page.evaluate(() => loadDemoData("technical", true));
  assert.match(await page.locator("#percent").textContent(), /[1-9۰-۹]/);

  // Optional Discovery interview prompt must be available from the idea stage.
  assert.ok(await page.locator("button[onclick=\"generateDiscoveryPrompt()\"]").count(), "Discovery interview button should exist");
  await page.evaluate(() => generateDiscoveryPrompt());
  assert.match(await page.locator("#promptOutput").inputValue(), /حداکثر ۷ سؤال کوتاه/);
  assert.match(await page.locator("#promptOutput").inputValue(), /«رد» یا «رد کن»/);

  // Optional contracting and project-governance stages must exist and be navigable.
  await page.locator('.stepbtn[data-step="4"]').click();
  assert.ok(await page.locator('[data-k="contractScope"]').count(), "contract scope field should be present");
  await page.locator('[data-k="contractScope"]').fill("Regression contract scope");
  await page.locator('.stepbtn[data-step="5"]').click();
  assert.ok(await page.locator('[data-k="launchCriteria"]').count(), "project launch criteria field should be present");

  // Project snapshots must remain append-only beyond the former 40-version limit.
  const historyCount = await page.evaluate(async () => {
    state.isDemo = false;
    state.projectId = "history-regression";
    set("title", "Version history regression");
    for (let i = 0; i < 45; i++) {
      set("problem", "Revision " + i);
      if (!(await saveLocalProject(false))) throw new Error("local snapshot failed");
    }
    const item = readLocalLibrary().find(x => x.id === "history-regression");
    return item.versions.length;
  });
  assert.ok(historyCount >= 45, "history must not truncate at 40 revisions");

  // Each document type keeps an independent draft in the same project.
  const drafts = await page.evaluate(() => {
    const selector = document.getElementById("documentTypeSelect");
    selector.value = "proposal";
    changeDocumentType("proposal");
    document.getElementById("documentOutput").value = "Proposal draft";
    selector.value = "draft-contract";
    changeDocumentType("draft-contract");
    document.getElementById("documentOutput").value = "Contract draft";
    selector.value = "proposal";
    changeDocumentType("proposal");
    return { proposal: document.getElementById("documentOutput").value, contract: state.documentDrafts["draft-contract"] };
  });
  assert.equal(drafts.proposal, "Proposal draft");
  assert.equal(drafts.contract, "Contract draft");

  // Restoring one project's version must not attach another active project's state to it.
  await page.evaluate(() => {
    const now = new Date().toISOString();
    writeLocalLibrary([
      { id: "restore-target", title: "Target", createdAt: now, updatedAt: now, project: { title: "Target current" }, versions: [{ id: "target-old", label: "Target old", createdAt: now, project: { title: "Target old" } }] },
      { id: "active-current", title: "Active", createdAt: now, updatedAt: now, project: { title: "Active saved" }, versions: [] }
    ]);
    state.isDemo = false;
    state.projectId = "active-current";
    set("title", "Active unsaved state");
    showProjectVersions("restore-target");
    document.querySelector("#libraryList .library-item button").click();
  });
  await page.locator("#appDialogConfirmBtn").waitFor({ state: "visible" });
  await page.locator("#appDialogConfirmBtn").click();
  await page.waitForFunction(() => readLocalLibrary().find(x => x.id === "restore-target")?.project?.title === "Target old");
  const restoreIsolation = await page.evaluate(() => {
    const items = readLocalLibrary();
    return {
      targetTitle: items.find(x => x.id === "restore-target").project.title,
      targetHasActive: JSON.stringify(items.find(x => x.id === "restore-target")).includes("Active unsaved state"),
      activeHasCurrent: JSON.stringify(items.find(x => x.id === "active-current")).includes("Active unsaved state")
    };
  });
  assert.equal(restoreIsolation.targetTitle, "Target old");
  assert.equal(restoreIsolation.targetHasActive, false);
  assert.equal(restoreIsolation.activeHasCurrent, true);

  // DOCX export must produce a valid ZIP-based Office Open XML file.
  await page.evaluate(() => {
    document.getElementById("documentOutput").value = "# Test Proposal\\n\\n## Scope\\n\\nA Persian document sample.";
    window.__downloadCapture = null;
    window.downloadBlob = (content, name, type) => { window.__downloadCapture = { content, name, type }; };
    exportDocumentDOCX();
  });
  const docx = await page.evaluate(async () => {
    const captured = window.__downloadCapture;
    const bytes = new Uint8Array(await captured.content.arrayBuffer());
    return { name: captured.name, type: captured.type, signature: Array.from(bytes.slice(0, 4)) };
  });
  assert.ok(docx.name.endsWith(".docx"));
  assert.equal(docx.type, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
  assert.deepEqual(docx.signature, [80, 75, 3, 4], "DOCX must be a ZIP-based Office Open XML package");
  assert.equal(await page.locator("#documentOutput").inputValue(), "# Test Proposal\\n\\n## Scope\\n\\nA Persian document sample.");
  // Final release metadata and generated AI prompt requirements.
  const releaseVersion = await page.locator('meta[name="application-version"]').getAttribute("content");
  assert.equal(releaseVersion, "3.3.0", "HTML must expose the final application version");
  await page.evaluate(() => { set("workflowRoute", "proposal"); go(5); document.getElementById("includeFontInPrompt").checked = true; generatePrompt(); });
  const generatedPrompt = await page.locator("#promptOutput").inputValue();
  assert.ok(generatedPrompt.length > 10000, "generated prompt with font toggle enabled should contain the complete instruction set and embedded font data");
  assert.match(generatedPrompt, /ناقص بودن فرم به‌هیچ‌وجه مجوز توقف کار/, "partial form input must still require a complete first proposal");
  assert.match(generatedPrompt, /بدون پرسیدن سؤال و بدون انتظار برای تأیید کاربر/, "the AI must generate immediately without a question-first gate");
  assert.match(generatedPrompt, /منوی ناوبری داخلی اجباری است/, "generated HTML must have a mandatory internal navigation menu");
  assert.match(generatedPrompt, /#1A4350/);
  assert.match(generatedPrompt, /گردش کار شش‌مرحله‌ای/);
  assert.match(generatedPrompt, /مسیر خروجی موردنیاز/);
  assert.match(generatedPrompt, /Draft-Contract/);
  assert.match(generatedPrompt, /DOCX/);
  assert.match(generatedPrompt, /داده کامل فونت Darvish/);
  assert.match(generatedPrompt, /ذخیره \/ دانلود HTML/);
  assert.match(generatedPrompt, /چاپ \/ ذخیره PDF/);

  assert.deepEqual(pageErrors, [], "browser must not report uncaught JavaScript errors");
  console.log("PASS: startup, live analysis, progress lines, four stages, specialist fields, budget math, JSON validation, local save, clear and demo reload");
} finally {
  await browser.close();
}
