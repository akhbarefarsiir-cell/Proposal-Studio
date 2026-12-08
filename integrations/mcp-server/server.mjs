import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { assertProjectId, buildHandoff, inspectProject, validateProject } from "./core.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(process.env.PROPOSAL_STUDIO_DATA_DIR || path.join(here, "data"));
await mkdir(dataDir, { recursive: true });

const templates = [
  { id: "technical-commercial", title: "پیشنهاد فنی و مالی", documentType: "Technical & Commercial Proposal", use: "راهکار فنی، دامنه، اجرا، منابع، هزینه و شرایط تجاری" },
  { id: "project-proposal", title: "پروپوزال پروژه", documentType: "Project Proposal", use: "مسئله، اهداف، فعالیت‌ها، بودجه، زمان‌بندی و نتایج" },
  { id: "feasibility-study", title: "مطالعه امکان‌سنجی", documentType: "Feasibility Study", use: "امکان‌سنجی بازار، فنی، عملیاتی، حقوقی و مالی" },
  { id: "partnership", title: "پیشنهاد همکاری", documentType: "Partnership Proposal", use: "ارزش مشترک، نقش طرفین، حکمرانی و تعهدات" }
];
const server = new McpServer({ name: "proposal-studio-local", version: "1.0.0" });
const fileFor = (id) => path.join(dataDir, assertProjectId(id) + ".json");

server.tool("proposal_list_projects", "List Proposal Studio projects saved in the local MCP data folder.", {}, async () => {
  const files = (await readdir(dataDir)).filter((name) => /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}\.json$/.test(name));
  const projects = [];
  for (const name of files) {
    try {
      const item = JSON.parse(await readFile(path.join(dataDir, name), "utf8"));
      projects.push({ id: name.slice(0, -5), title: item.project_title || item.project?.title || "بدون عنوان", updated_at: item.updated_at || null });
    } catch { /* Ignore malformed files in the local folder. */ }
  }
  return { content: [{ type: "text", text: JSON.stringify(projects, null, 2) }] };
});
server.tool("proposal_get_project", "Read one Proposal Studio project from the local MCP data folder.", { project_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/) }, async ({ project_id }) => {
  const item = JSON.parse(await readFile(fileFor(project_id), "utf8"));
  validateProject(item.project);
  return { content: [{ type: "text", text: JSON.stringify(item, null, 2) }] };
});
server.tool("proposal_save_project", "Save a supplied Proposal Studio project as a local JSON file. This tool writes only to the configured local data folder.", {
  project_id: z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/),
  project: z.record(z.unknown())
}, async ({ project_id, project }) => {
  validateProject(project);
  const payload = { schema:"proposal-studio-project", schema_version:4, app:"Proposal Studio MCP", exported_at:new Date().toISOString(), updated_at:new Date().toISOString(), project_title:String(project.title || "بدون عنوان"), project };
  const target = fileFor(project_id), temporary = target + ".tmp";
  await writeFile(temporary, JSON.stringify(payload, null, 2), { encoding:"utf8", mode:0o600 });
  await rename(temporary, target);
  return { content: [{ type:"text", text:"پروژه در پوشه محلی MCP ذخیره شد: " + project_id }] };
});
server.tool("proposal_inspect_project", "Check basic completeness of a Proposal Studio project and parse its structured registers.", { project: z.record(z.unknown()) }, async ({ project }) => {
  return { content: [{ type:"text", text:JSON.stringify(inspectProject(project), null, 2) }] };
});
server.tool("proposal_list_templates", "List built-in Proposal Studio starter templates.", {}, async () => {
  return { content: [{ type:"text", text:JSON.stringify(templates, null, 2) }] };
});
server.tool("proposal_build_ai_handoff", "Build an AI handoff prompt from a supplied project. Review confidential information before sharing it with an AI model.", { project: z.record(z.unknown()) }, async ({ project }) => {
  return { content: [{ type:"text", text:buildHandoff(project) }] };
});
const transport = new StdioServerTransport();
await server.connect(transport);
