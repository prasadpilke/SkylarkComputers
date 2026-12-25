// `npm run dev`: the pages (Next) and the form functions (Cloudflare's local runtime) together.
// The functions read .env, so forms send real email, save to the real database and post to the real Slack channel.
import { spawn, spawnSync } from "node:child_process";
import { watchFile } from "node:fs";

const port = process.env.PORT ?? "3000";
const apiPort = process.env.API_PORT ?? "8788";
const running = new Set();
let stopping = false;

// Both tools start helpers of their own, which Windows leaves behind unless the whole tree is ended.
function end(child) {
  if (process.platform === "win32") spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
  else child.kill();
}

function stop(code) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  for (const child of running) end(child);
  process.exit();
}

function start(script, args, env, onExit = stop) {
  const child = spawn(process.execPath, [script, ...args], { stdio: ["ignore", "inherit", "inherit"], env: { ...process.env, ...env } });
  running.add(child);
  child.on("exit", (code) => {
    running.delete(child);
    if (!stopping) onExit(code ?? 0);
  });
  return child;
}

let functions;
let reload = false;
function startFunctions() {
  reload = false;
  functions = start("node_modules/wrangler/bin/wrangler.js", [
    "pages", "dev", "public", "--ip", "127.0.0.1", "--port", apiPort, "--compatibility-flag", "nodejs_compat", "--compatibility-date", "2026-12-01",
    "--binding", `NEXT_PUBLIC_SITE_URL=http://localhost:${port}`, // the address the forms are opened from
    "--log-level", "warn", "--show-interactive-dev-session", "false",
  ], { WRANGLER_SEND_METRICS: "false", WRANGLER_HIDE_BANNER: "true" }, (code) => (reload ? startFunctions() : stop(code)));
}

for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => stop(0));

const api = `http://127.0.0.1:${apiPort}`;
const answers = () => fetch(`${api}/api/enquiry`).then(() => true, () => false);

console.log("[dev] starting the form functions, then the pages");
startFunctions();
// The pages come second, so a form can never be opened before it works.
while (!stopping && !(await answers())) await new Promise((r) => setTimeout(r, 300));
if (!stopping) start("node_modules/next/dist/bin/next", ["dev", "--turbopack", "--port", port], { FORMS_API: api });

// Wrangler reads .env only when it starts, so a new password would otherwise be ignored until the next `npm run dev`.
watchFile(".env", { interval: 1000 }, (now, before) => {
  if (now.mtimeMs === before.mtimeMs || reload || stopping) return;
  console.log("[dev] .env changed, restarting the form functions");
  reload = true;
  end(functions);
});
