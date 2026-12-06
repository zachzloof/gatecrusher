// pnpm guidance search "<query>" | retrieve "<id>" | list
//
// Runs Google's modern-web-guidance from the pinned copy in node_modules,
// with its usage reporting switched off. That reporting sends the text of
// every search to Google. Used by the modern-web-guidance skill
// (.claude/skills/modern-web-guidance); copied from the Excelsior repo. Only search, retrieve and list are passed
// through: install, update and remove call npx and reach the network.
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const allowed = new Set(["search", "retrieve", "list"]);
const [command, ...rest] = process.argv.slice(2);
if (!allowed.has(command)) {
  process.stderr.write('Usage: pnpm guidance search "<query>" | retrieve "<id>" | list\n');
  process.exit(2);
}

const require = createRequire(import.meta.url);
const root = dirname(require.resolve("modern-web-guidance/package.json"));
const cli = join(root, "skills", "modern-web-guidance", "modern-web.mjs");

const result = spawnSync(process.execPath, [cli, command, ...rest], {
  stdio: "inherit",
  env: { ...process.env, DISABLE_TELEMETRY: "1" },
});
process.exit(result.status ?? 1);
