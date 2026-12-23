import { defineConfig, devices } from "@playwright/test";

// Never use real credentials in tests: blank them and write mail to .mail/.
const env = { GMAIL_USER: "", GMAIL_APP_PASSWORD: "", OTP_SECRET: "", UPSTASH_REDIS_REST_URL: "", UPSTASH_REDIS_REST_TOKEN: "", MAIL_MODE: "file" };

export default defineConfig({
  testDir: "tests",
  timeout: 90_000,
  expect: { timeout: 15_000 },
  workers: 4,
  reporter: [["list"]],
  projects: [
    { name: "site", testMatch: "site.spec.ts", use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:3300" } },
    { name: "otp", testMatch: "otp.spec.ts", use: { ...devices["Desktop Chrome"], baseURL: "http://localhost:3301" } },
  ],
  webServer: [
    { command: "npx next start -p 3300", url: "http://localhost:3300", env, reuseExistingServer: false, timeout: 120_000 },
    { command: "npx next dev --turbopack -p 3301", url: "http://localhost:3301", env, reuseExistingServer: false, timeout: 120_000 },
  ],
});
