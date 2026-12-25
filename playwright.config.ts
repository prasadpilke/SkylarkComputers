import { defineConfig, devices } from "@playwright/test";

// The tests serve the built out/ folder with Pages Functions. Run `npm run build` first.
// Real credentials in .env must not be loaded, so no test can send email, save an enquiry or post to Slack.
const env = { CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV: "false", CLOUDFLARE_INCLUDE_PROCESS_ENV: "false", WRANGLER_SEND_METRICS: "false" };

export default defineConfig({
  testDir: "tests",
  timeout: 90_000,
  expect: { timeout: 15_000 },
  workers: 4,
  reporter: [["list"]],
  projects: [
    { name: "site", testMatch: "site.spec.ts", use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:3300" } },
    { name: "forms", testMatch: "forms.spec.ts", use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:3300" } },
    { name: "api", testMatch: "api.spec.ts" },
  ],
  webServer: [
    { command: "npm run pages:dev -- --port 3300", url: "http://localhost:3300", env, reuseExistingServer: false, timeout: 120_000 },
  ],
});
