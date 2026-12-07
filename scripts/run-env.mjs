#!/usr/bin/env node
// Usage: node scripts/run-env.mjs <local|test> <next command...>
// Loads env/<name>.env into the process environment (existing variables win, so CI secrets override)
// and runs the Next.js CLI with it.
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { parseEnv } from "node:util";

const [name, ...args] = process.argv.slice(2);
const file = new URL(`../env/${name}.env`, import.meta.url);
if (!name || !existsSync(file)) {
  console.error(`Unknown environment "${name}". Expected env/<name>.env (local, test).`);
  process.exit(2);
}
const values = parseEnv(readFileSync(file, "utf8"));
for (const [k, v] of Object.entries(values)) if (!process.env[k]) process.env[k] = v;

const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");
const child = spawn(process.execPath, [nextBin, ...args], { stdio: "inherit", env: process.env });
child.on("exit", (code) => process.exit(code ?? 0));
