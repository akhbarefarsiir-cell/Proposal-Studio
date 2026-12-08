import test from "node:test";
import assert from "node:assert/strict";
import { assertProjectId, buildHandoff, inspectProject, validateProject } from "../core.mjs";

test("accepts a simple project object", () => {
  assert.deepEqual(validateProject({ title: "Demo", problem: "Example" }), { title: "Demo", problem: "Example" });
});
test("rejects unsafe project identifiers", () => {
  assert.throws(() => assertProjectId("../secrets"), /safe characters/);
});
test("reports missing core fields", () => {
  const report = inspectProject({ title: "Demo" });
  assert.ok(report.missing.includes("مسئله / نیاز"));
  assert.ok(report.missing.includes("مخاطب"));
});
test("builds a handoff without claiming unverified facts", () => {
  const prompt = buildHandoff({ title: "Demo", problem: "Sample", structuredData: "{}" });
  assert.match(prompt, /Do not invent evidence/);
  assert.match(prompt, /PROJECT DATA/);
});
test("rejects oversized project payloads", () => {
  assert.throws(() => validateProject({ notes: "x".repeat(2 * 1024 * 1024 + 1) }), /2 MB/);
});
