const MAX_PROJECT_BYTES = 2 * 1024 * 1024;
const SAFE_ID = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/;

export function assertProjectId(value) {
  if (typeof value !== "string" || !SAFE_ID.test(value)) throw new Error("project_id must be 1-80 safe characters.");
  return value;
}
export function validateProject(project) {
  if (!project || typeof project !== "object" || Array.isArray(project)) throw new Error("project must be a JSON object.");
  const serialized = JSON.stringify(project);
  if (Buffer.byteLength(serialized, "utf8") > MAX_PROJECT_BYTES) throw new Error("project exceeds the 2 MB local storage limit.");
  for (const [key, value] of Object.entries(project)) {
    if (!/^[a-zA-Z][a-zA-Z0-9_-]{0,79}$/.test(key) && !["goals","quality","specialAnswers"].includes(key)) throw new Error("Unsupported top-level project key: " + key);
    if (value !== null && !["string","number","boolean","object"].includes(typeof value)) throw new Error("Unsupported value type for key: " + key);
  }
  return project;
}
export function inspectProject(project) {
  validateProject(project);
  const required = [["title","عنوان پروژه"],["problem","مسئله / نیاز"],["audience","مخاطب"],["ask","درخواست نهایی"],["solution","راهکار"]];
  const missing = required.filter(([key]) => !String(project[key] ?? "").trim()).map(([,label]) => label);
  let structured = {};
  try { structured = JSON.parse(String(project.structuredData || "{}")); }
  catch { structured = { error: "structuredData is not valid JSON" }; }
  return { missing, structured };
}
export function buildHandoff(project) {
  const { missing } = inspectProject(project);
  return [
    "You are assisting with Proposal Studio.",
    "Treat all values marked as sample, estimate, assumption, or unverified as non-factual.",
    "Do not invent evidence, references, prices, credentials, dates, or results.",
    "Preserve the distinction between Outputs, Outcomes, and Impact.",
    "Keep Budget, Cost Estimate, and Financial Model distinct.",
    "Use the supplied budget, timeline, RACI, risk, KPI, and evidence registers where relevant.",
    "Missing core fields: " + (missing.length ? missing.join(", ") : "none detected by the basic validator."),
    "",
    "PROJECT DATA (JSON):",
    JSON.stringify(project, null, 2)
  ].join("\n");
}
