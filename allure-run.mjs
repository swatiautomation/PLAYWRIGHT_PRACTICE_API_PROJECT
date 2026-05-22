import { readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const libDir = join(__dirname, "node_modules/allure-commandline/dist/lib");
const classpath = readdirSync(libDir)
  .filter((f) => f.endsWith(".jar"))
  .map((f) => join(libDir, f))
  .join(process.platform === "win32" ? ";" : ":");

const args = process.argv.slice(2);
const result = spawnSync("java", ["-cp", classpath, "io.qameta.allure.CommandLine", ...args], {
  stdio: "inherit",
  cwd: __dirname,
});
process.exit(result.status ?? 1);
