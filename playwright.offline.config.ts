import base from "./playwright.config";

// The same tests without Wrangler: tests/offline.ts serves out/ from inside the test process. Run `npm run build` first.
process.env.OFFLINE = "1";

const config = { ...base, webServer: undefined, fullyParallel: true };
export default config;
