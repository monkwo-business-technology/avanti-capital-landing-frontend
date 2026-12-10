#!/usr/bin/env node
// Push gate: everything that must pass before code reaches origin. Run by .githooks/pre-push (and `npm run gate`).
// Only on the local develop branch, only on a clean tree (the gate tests exactly what is pushed).
//   node scripts/push-gate.mjs          run the gate
//   node scripts/push-gate.mjs --list   print the plan without running anything
// The same file is used in the frontend, backend and landing repos; the plan is chosen by package.json "name".
import { spawn, spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:net";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const win = process.platform === "win32";
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const sibling = (name) => resolve(root, "..", name);
const apiPrefix = process.env.API_PREFIX ?? "api/v1";

/** npm script step (`cwd` defaults to this repo). */
const npm = (name, script, cwd = root, requires) => ({ name, cmd: "npm", args: ["run", script], cwd, requires });
/** Starts a server on a free port, waits until every path answers 200, then stops it. */
const serve = (name, args, paths, cwd = root) => ({ name, server: { args, paths }, cwd });

/** Routes with a page.tsx under src/app (route groups in parentheses and dynamic segments excluded). */
function staticRoutes() {
  const out = [];
  const walk = (dir, route) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory() && !e.name.startsWith("[")) walk(join(dir, e.name), e.name.startsWith("(") ? route : `${route}/${e.name}`);
      else if (e.name === "page.tsx") out.push(route || "/");
    }
  };
  walk(join(root, "src", "app"), "");
  return out.sort();
}

const backend = sibling("backend");
const plans = {
  "credibit-avanti-backend": () => [
    npm("Shared domain copy in sync with ../frontend", "domain:check", root, sibling("frontend")),
    npm("Typecheck", "typecheck"),
    npm("Unit tests", "test"),
    npm("Build", "build"),
    npm("Migrations (test database)", "db:migrate:test"),
    npm("Reset + seed (test database)", "db:reset:test"),
    npm("Audit log is append-only", "db:check-audit:test"),
    npm("Integration / API e2e", "test:e2e"),
    serve("Start API and health check", ["scripts/run-env.mjs", "test", "node", "dist/main.js"], [`/${apiPrefix}/health`]),
  ],
  "credibit-avanti-frontend": () => [
    npm("Lint", "lint"),
    npm("Typecheck", "typecheck"),
    npm("Unit tests", "test"),
    npm("Backend domain copy in sync (../backend)", "domain:check", backend, backend),
    npm("Build (test env)", "build:test"),
    serve("Start app and check pages", ["scripts/run-env.mjs", "test", "start"], ["/login", "/portal"]),
    npm("Backend build (for API integration)", "build", backend, backend),
    npm("Migrations (test database)", "db:migrate:test", backend, backend),
    npm("Integration / API e2e (domain rules run in the API)", "test:e2e", backend, backend),
  ],
  "avanti-landing": () => [
    npm("Lint", "lint"),
    npm("Typecheck", "typecheck"),
    npm("Build (test env)", "build:test"),
    serve("Start site and check pages", ["scripts/run-env.mjs", "test", "start"], staticRoutes()),
  ],
};

const plan = plans[pkg.name]?.();
if (!plan) {
  console.error(`push-gate: no plan for package "${pkg.name}".`);
  process.exit(2);
}

if (process.argv.includes("--list")) {
  console.log(`Push gate plan for ${pkg.name}:`);
  plan.forEach((s, i) => console.log(`  ${i + 1}. ${s.name}  [${s.server ? `serve ${s.server.paths.join(", ")}` : `npm run ${s.args[1]}`}${s.cwd !== root ? ` in ${s.cwd}` : ""}]`));
  process.exit(0);
}

// -- Preconditions --------------------------------------------------------------------

const git = (...args) => spawnSync("git", args, { cwd: root, encoding: "utf8" }).stdout?.trim() ?? "";
const branch = git("branch", "--show-current");
if (branch !== "develop") fail(`the gate runs only on the local develop branch (current: "${branch || "detached HEAD"}").`);
if (git("status", "--porcelain")) fail("the working tree has uncommitted changes; commit or stash them so the gate tests exactly what is pushed.");

// -- Runner ---------------------------------------------------------------------------

const children = new Set();
function killTree(child) {
  if (!child.pid || child.exitCode !== null) return;
  if (win) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  else {
    try {
      process.kill(-child.pid, "SIGTERM");
    } catch {
      child.kill("SIGTERM");
    }
  }
}
const cleanup = () => children.forEach(killTree);
process.on("exit", cleanup);
for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, () => (cleanup(), process.exit(130)));

function run(cmd, args, cwd, env = process.env) {
  // Windows needs a shell to resolve bare commands like npm (npm.cmd); an absolute executable such as node.exe is
  // spawned directly, because the shell would split a path containing spaces (e.g. C:\Users\First Last\...).
  const shell = win && !/[\\/]/.test(cmd);
  const child = spawn(cmd, args, { cwd, env, stdio: "inherit", shell, detached: !win });
  children.add(child);
  child.on("exit", () => children.delete(child));
  return child;
}

const exitCode = (child) => new Promise((res) => child.on("exit", (code) => res(code ?? 1)));

function freePort() {
  return new Promise((res, rej) => {
    const s = createServer();
    s.unref();
    s.on("error", rej);
    s.listen(0, () => {
      const { port } = s.address();
      s.close(() => res(port));
    });
  });
}

async function probe(url, deadline) {
  while (Date.now() < deadline) {
    try {
      const r = await fetch(url, { redirect: "manual" });
      if (r.status === 200) return 200;
      if (r.status >= 400 && r.status !== 404 && r.status !== 503) return r.status;
    } catch {
      // not listening yet
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  return 0;
}

async function runServer(step) {
  const port = await freePort();
  const args = step.server.args.at(-1) === "start" ? [...step.server.args, "-p", String(port)] : step.server.args;
  const child = run(process.execPath, args, step.cwd, { ...process.env, PORT: String(port) });
  const exited = exitCode(child).then((code) => ({ exited: code }));
  try {
    const deadline = Date.now() + 120_000;
    for (const path of step.server.paths) {
      const url = `http://localhost:${port}${path}`;
      const status = await Promise.race([probe(url, deadline), exited]);
      if (typeof status === "object") return { ok: false, detail: `server exited (code ${status.exited}) before ${path} answered` };
      if (status !== 200) return { ok: false, detail: `${url} → ${status || "no answer within 120s"}` };
      console.log(`  ✓ ${url} → 200`);
    }
    return { ok: true };
  } finally {
    killTree(child);
  }
}

function fail(msg) {
  console.error(`\npush-gate: ${msg}`);
  process.exit(1);
}

const results = [];
let failed = false;
for (const step of plan) {
  console.log(`\n▶ ${step.name}`);
  const started = Date.now();
  let ok = true;
  let detail = "";
  if (step.requires && !existsSync(join(step.requires, "package.json"))) {
    ok = false;
    detail = `${step.requires} not found — check out the sibling repo next to this one (see README "Push gate").`;
  } else if (step.server) {
    ({ ok, detail = "" } = await runServer(step));
  } else {
    const code = await exitCode(run(step.cmd, step.args, step.cwd));
    ok = code === 0;
    detail = ok ? "" : `exit code ${code}`;
  }
  results.push({ name: step.name, ok, secs: ((Date.now() - started) / 1000).toFixed(1), detail });
  if (!ok) {
    failed = true;
    break;
  }
}

console.log("\nPush gate summary");
for (const r of results) console.log(`  ${r.ok ? "PASS" : "FAIL"}  ${r.secs.padStart(7)}s  ${r.name}${r.detail ? ` — ${r.detail}` : ""}`);
for (const s of plan.slice(results.length)) console.log(`  SKIP  ${"".padStart(8)}  ${s.name}`);
if (failed) fail("gate failed; nothing was pushed.");
console.log("\npush-gate: all checks passed.");
