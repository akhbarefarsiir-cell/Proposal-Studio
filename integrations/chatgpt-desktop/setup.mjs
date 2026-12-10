import { existsSync, mkdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const vendor = join(here, "vendor");
const devkit = join(vendor, "sign-in-with-chatgpt-devkit");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

function run(command, args, cwd) {
  console.log("\n> " + command + " " + args.join(" "));
  execFileSync(command, args, { cwd, stdio: "inherit", windowsHide: true });
}

await mkdir(vendor, { recursive: true });

if (!existsSync(join(devkit, "packages", "local", "package.json"))) {
  run("git", ["clone", "--depth", "1", "https://github.com/openai/sign-in-with-chatgpt-devkit.git", devkit], here);
}
if (!existsSync(join(devkit, "package-lock.json"))) {
  throw new Error("OpenAI Sign in with ChatGPT DevKit checkout is incomplete. Remove the vendor folder and run setup again.");
}

run(npm, ["ci"], devkit);
run(npm, ["run", "build", "--workspace", "@siwc/local"], devkit);
run(npm, ["install"], here);

console.log("\nSetup completed. Start Proposal Studio with: npm start");
