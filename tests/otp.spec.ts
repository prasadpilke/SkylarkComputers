import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type APIRequestContext } from "@playwright/test";
import { createDownloadToken, createOtp } from "../src/lib/token";

// Runs against `next dev`, where codes and emails are written to .mail/ instead of being sent.
const BASE = "http://localhost:3301";
const SECRET = "local-development-only-secret";
const INSTITUTE = "skylarkcompeducation@gmail.com";

type Mail = { to: string; subject: string; text: string; replyTo?: string };
const mails = (): Mail[] => {
  try {
    const dir = path.join(process.cwd(), ".mail");
    return readdirSync(dir).map((f) => JSON.parse(readFileSync(path.join(dir, f), "utf8")) as Mail);
  } catch {
    return [];
  }
};
const unique = () => `${Date.now().toString(36)}${Math.floor(Math.random() * 1e6)}`;
const ip = () => `10.${[0, 0, 0].map(() => Math.floor(Math.random() * 250)).join(".")}`;
const headers = () => ({ origin: BASE, "x-forwarded-for": ip() });
const codeFor = (email: string) => mails().find((m) => m.to === email && /code/.test(m.subject))!.text.match(/\d{6}/)![0];
const details = (formType = "demo") => ({ formType, name: "Test Student", mobile: "9876543210", email: `t${unique()}@example.com`, course: "oops-enterprise-java", message: "", consent: true, website_url: "" });

async function start(request: APIRequestContext, d = details()) {
  const res = await request.post("/api/otp/send", { data: d, headers: headers() });
  expect(res.status()).toBe(200);
  const { token } = await res.json();
  return { d, token: token as string, otp: codeFor(d.email) };
}
const wrong = (otp: string) => (otp === "000000" ? "111111" : "000000");
const verify = (request: APIRequestContext, body: object, url = "/api/enquiry") => request.post(url, { data: body, headers: headers() });

test("a visitor completes the whole flow in the form", async ({ page }) => {
  const email = `ui${unique()}@example.com`;
  await page.setExtraHTTPHeaders({ "x-forwarded-for": ip() });
  await page.goto("/contact");
  const form = page.locator("main form");
  await expect(form).toBeVisible();
  await form.getByLabel("Full name").fill("Asha Test");
  await form.getByLabel("Mobile number").fill("9812345678");
  await form.getByLabel("Email", { exact: true }).fill(email);
  await form.getByRole("checkbox").check();
  await expect(async () => {
    await form.getByRole("button", { name: "Send OTP to Email" }).click();
    await expect(page.getByLabel("Email code")).toBeVisible({ timeout: 5000 });
  }).toPass();
  await page.getByLabel("Email code").fill(codeFor(email));
  await page.getByRole("button", { name: "Verify & Submit" }).click();
  await expect(page.getByText("Email verified. Your request has reached us.")).toBeVisible();
  const lead = mails().find((m) => m.to === INSTITUTE && m.replyTo === email)!;
  expect(lead.text).toContain(`Email: verified: ${email}`);
  expect(lead.text).toContain("Mobile: provided, confirm by call: 9812345678");
  expect(mails().some((m) => m.to === email && m.subject === "We received your request")).toBeTruthy();
});

test("wrong codes are refused and the sixth attempt is blocked", async ({ request }) => {
  const { d, token, otp } = await start(request);
  for (let i = 0; i < 5; i++) expect((await verify(request, { ...d, token, otp: wrong(otp) })).status()).toBe(400);
  expect((await verify(request, { ...d, token, otp })).status()).toBe(429);
});

test("an expired code is refused", async ({ request }) => {
  const d = details();
  const { token, otp } = createOtp(SECRET, { email: d.email, mobile: d.mobile, form: d.formType }, Date.now() - 6 * 60_000);
  expect((await verify(request, { ...d, token, otp })).status()).toBe(410);
});

test("a code works only once", async ({ request }) => {
  const { d, token, otp } = await start(request);
  expect((await verify(request, { ...d, token, otp })).status()).toBe(200);
  expect((await verify(request, { ...d, token, otp })).status()).toBe(409);
});

test("changing the mobile number, email or form after sending is refused", async ({ request }) => {
  const { d, token, otp } = await start(request);
  for (const change of [{ mobile: "9000000001" }, { email: "other@example.com" }, { formType: "enquiry" }]) {
    expect((await verify(request, { ...d, ...change, token, otp })).status()).toBe(400);
  }
});

test("syllabus PDFs need a valid token for that course", async ({ request }) => {
  const slug = "oops-enterprise-java";
  expect((await request.get(`/api/syllabus/${slug}`)).status()).toBe(401);
  expect((await request.get(`/content/syllabi/${slug}.pdf`)).status()).toBe(404);
  expect((await request.get(`/api/syllabus/not-a-course?token=x`)).status()).toBe(404);
  const { d, token, otp } = await start(request, details("syllabus"));
  const res = await verify(request, { ...d, token, otp }, "/api/syllabus-lead");
  const { downloadToken } = await res.json();
  const file = await request.get(`/api/syllabus/${slug}?token=${downloadToken}`);
  expect(file.status()).toBe(200);
  expect((await file.body()).subarray(0, 5).toString()).toBe("%PDF-");
  expect((await request.get(`/api/syllabus/frontend-angular?token=${downloadToken}`)).status()).toBe(401);
  const stale = createDownloadToken(SECRET, slug, Date.now() - 11 * 60_000);
  expect((await request.get(`/api/syllabus/${slug}?token=${stale}`)).status()).toBe(401);
});

test("cross-origin posts, honeypot and rate limits", async ({ request }) => {
  expect((await request.post("/api/otp/send", { data: details(), headers: { origin: "https://evil.example" } })).status()).toBe(403);
  const bot = { ...details(), website_url: "spam" };
  expect((await request.post("/api/otp/send", { data: bot, headers: headers() })).status()).toBe(200);
  expect(mails().some((m) => m.to === bot.email)).toBeFalsy();

  const same = headers();
  let last = await request.post("/api/otp/send", { data: {}, headers: same });
  for (let i = 0; i < 5; i++) last = await request.post("/api/otp/send", { data: {}, headers: same });
  expect(last.status()).toBe(429);
  expect(Number(last.headers()["retry-after"])).toBeGreaterThan(0);

  const d = details();
  await start(request, d);
  expect((await request.post("/api/otp/send", { data: d, headers: headers() })).status()).toBe(429);
});
