import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import path from "node:path";
import { test as base } from "@playwright/test";

export { expect, type Page } from "@playwright/test";

/** Set by playwright.offline.config.ts: use the small server below in place of Wrangler. */
export const OFFLINE = process.env.OFFLINE === "1";

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".txt": "text/plain; charset=utf-8", ".json": "application/json",
  ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".mp4": "video/mp4", ".pdf": "application/pdf", ".xml": "application/xml",
};

/** The site-wide rules in public/_headers, so the Content-Security-Policy is tested too. */
function siteHeaders() {
  const [everywhere] = readFileSync("public/_headers", "utf8").replace(/\r/g, "").split("\n\n");
  return Object.fromEntries(everywhere.split("\n").slice(1).map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]));
}

/** The exact-match rules in public/_redirects. */
const moved = new Map(readFileSync("public/_redirects", "utf8").split(/\r?\n/).filter(Boolean).map((l) => l.split(" ") as [string, string]));

function page(pathname: string): Response {
  if (moved.has(pathname)) return new Response(null, { status: 301, headers: { Location: moved.get(pathname)! } });
  const out = path.resolve("out");
  const name = path.join(out, decodeURIComponent(pathname));
  const file = [name, `${name}.html`, path.join(name, "index.html")].find((f) => f.startsWith(out) && existsSync(f) && statSync(f).isFile());
  const headers = { ...siteHeaders(), "Content-Type": types[path.extname(file ?? "404.html")] ?? "image/png" };
  return new Response(new Uint8Array(readFileSync(file ?? path.join(out, "404.html"))), { status: file ? 200 : 404, headers });
}

type Site = { url: string; api: (request: Request) => Promise<Response> };

/** Serves out/ from inside the test process. It has no settings or secrets; a test supplies the answers under /api. */
export const test = base.extend<object, { site: Site }>({
  site: [async ({}, run) => {
    const site: Site = { url: "", api: async () => new Response("Not found", { status: 404 }) };
    const server = createServer(async (req, res) => {
      const chunks: Buffer[] = [];
      for await (const chunk of req) chunks.push(chunk);
      const { pathname } = new URL(req.url!, site.url);
      const reply = pathname.startsWith("/api/")
        ? await site.api(new Request(site.url + req.url, { method: req.method, headers: req.headers as Record<string, string>, body: chunks.length ? Buffer.concat(chunks).toString() : undefined }))
        : page(pathname);
      res.writeHead(reply.status, Object.fromEntries(reply.headers)).end(Buffer.from(await reply.arrayBuffer()));
    });
    await new Promise<void>((ready) => server.listen(0, "localhost", ready));
    site.url = `http://localhost:${(server.address() as AddressInfo).port}`;
    await run(site);
    server.closeAllConnections();
    server.close();
  }, { scope: "worker" }],
  baseURL: async ({ baseURL, site }, run) => run(OFFLINE ? site.url : baseURL),
});
