import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { handleEnquiry, handleOtpSend, handleSyllabus, handleSyllabusLead } from "../server/handlers";
import type { Mail, Send } from "../server/mail";
import { createDownloadToken, createOtp } from "../server/token";

// The Pages Function handlers run here in Node with a recording mailer, so no email leaves the machine.
const BASE = "http://localhost:3300";
const SECRET = "local-development-only-secret";
const LEADS = "leads@example.com";
const ENV = { GMAIL_USER: "sender@example.com", GMAIL_APP_PASSWORD: "test-only", LEAD_RECEIVER_EMAIL: LEADS };

const mails: Mail[] = [];
const send: Send = async (_gmail, mail) => void mails.push(mail);

const unique = () => `${Date.now().toString(36)}${Math.floor(Math.random() * 1e6)}`;
const ip = () => `10.${[0, 0, 0].map(() => Math.floor(Math.random() * 250)).join(".")}`;
const headers = (): Record<string, string> => ({ origin: BASE, "x-forwarded-for": ip(), "content-type": "application/json" });
const req = (url: string, body: unknown, h = headers()) => new Request(url, { method: "POST", headers: h, body: JSON.stringify(body) });
const post = (handler: typeof handleOtpSend, body: unknown, h?: Record<string, string>) => handler(req(`${BASE}/api/x`, body, h), ENV, send);
const codeFor = (email: string) => mails.find((m) => m.to === email && /code/.test(m.subject))!.text.match(/\d{6}/)![0];
const details = (formType = "demo") => ({ formType, name: "Test Student", mobile: "9876543210", email: `t${unique()}@example.com`, course: "oops-enterprise-java", message: "", consent: true, website_url: "" });

async function start(d = details()) {
  const res = await post(handleOtpSend, d);
  expect(res.status).toBe(200);
  const { token } = await res.json();
  return { d, token: token as string, otp: codeFor(d.email) };
}
const wrong = (otp: string) => (otp === "000000" ? "111111" : "000000");

test("a visitor completes the whole flow in the form", async ({ page }) => {
  for (const [url, handler] of [["/api/otp/send", handleOtpSend], ["/api/enquiry", handleEnquiry]] as const) {
    await page.route(`${BASE}${url}`, async (route) => {
      const r = route.request();
      const res = await handler(new Request(r.url(), { method: "POST", headers: await r.allHeaders(), body: r.postData() }), ENV, send);
      await route.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body: await res.text() });
    });
  }
  const email = `ui${unique()}@example.com`;
  await page.goto("/contact");
  const form = page.locator("main form");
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
  const lead = mails.find((m) => m.to === LEADS && m.replyTo === email)!;
  expect(lead.text).toContain(`Email: verified: ${email}`);
  expect(lead.text).toContain("Mobile: provided, confirm by call: 9812345678");
  expect(mails.some((m) => m.to === email && m.subject === "We received your request")).toBeTruthy();
});

test("leads go to GMAIL_USER when no receiver is set", async () => {
  const { d, token, otp } = await start();
  const env = { GMAIL_USER: "only@example.com", GMAIL_APP_PASSWORD: "test-only" };
  expect((await handleEnquiry(req(`${BASE}/api/enquiry`, { ...d, token, otp }), env, send)).status).toBe(200);
  expect(mails.some((m) => m.to === "only@example.com" && m.replyTo === d.email)).toBeTruthy();
});

test("a deployed site works without NEXT_PUBLIC_SITE_URL but needs Supabase and a secret", async () => {
  const site = "https://example.pages.dev";
  const call = () => handleOtpSend(req(`${site}/api/otp/send`, details(), { ...headers(), origin: site }), ENV, send);
  expect((await call()).status).toBe(503);
});

test("wrong codes are refused and the sixth attempt is blocked", async () => {
  const { d, token, otp } = await start();
  for (let i = 0; i < 5; i++) expect((await post(handleEnquiry, { ...d, token, otp: wrong(otp) })).status).toBe(400);
  expect((await post(handleEnquiry, { ...d, token, otp })).status).toBe(429);
});

test("an expired code and a tampered token are refused", async () => {
  const d = details();
  const bound = { email: d.email, mobile: d.mobile, form: d.formType };
  const old = await createOtp(SECRET, bound, Date.now() - 6 * 60_000);
  expect((await post(handleEnquiry, { ...d, token: old.token, otp: old.otp })).status).toBe(410);
  const good = await createOtp(SECRET, bound);
  expect((await post(handleEnquiry, { ...d, token: `${good.token}x`, otp: good.otp })).status).toBe(400);
});

test("a code works only once", async () => {
  const { d, token, otp } = await start();
  expect((await post(handleEnquiry, { ...d, token, otp })).status).toBe(200);
  expect((await post(handleEnquiry, { ...d, token, otp })).status).toBe(409);
});

test("changing the mobile number, email or form after sending is refused", async () => {
  const { d, token, otp } = await start();
  for (const change of [{ mobile: "9000000001" }, { email: "other@example.com" }, { formType: "enquiry" }]) {
    expect((await post(handleEnquiry, { ...d, ...change, token, otp })).status).toBe(400);
  }
});

test("syllabus PDFs need a valid token for that course", async ({ request }) => {
  const slug = "oops-enterprise-java";
  // Over HTTP, against the Pages Functions: no direct download and no tokenless download.
  expect((await request.get(`/syllabi/${slug}.pdf`)).status()).toBe(404);
  expect((await request.get(`/api/syllabus/${slug}`)).status()).toBe(401);
  expect((await request.get(`/api/syllabus/not-a-course?token=x`)).status()).toBe(404);

  const asset = async (url: URL) => new Response(new Uint8Array(readFileSync(path.join("public", url.pathname))));
  const get = (course: string, token: string) => handleSyllabus(new Request(`${BASE}/api/syllabus/${course}?token=${token}`), ENV, course, asset);
  const { d, token, otp } = await start(details("syllabus"));
  const { downloadToken } = await (await post(handleSyllabusLead, { ...d, token, otp })).json();
  const file = await get(slug, downloadToken);
  expect(file.status).toBe(200);
  expect(Buffer.from(await file.arrayBuffer()).subarray(0, 5).toString()).toBe("%PDF-");
  expect((await get("frontend-angular", downloadToken)).status).toBe(401);
  expect((await get(slug, await createDownloadToken(SECRET, slug, Date.now() - 11 * 60_000))).status).toBe(401);
});

test("cross-origin posts, honeypot and rate limits", async () => {
  expect((await post(handleOtpSend, details(), { ...headers(), origin: "https://evil.example" })).status).toBe(403);
  const bot = { ...details(), website_url: "spam" };
  expect((await post(handleOtpSend, bot)).status).toBe(200);
  expect(mails.some((m) => m.to === bot.email)).toBeFalsy();

  const same = headers();
  let last = await post(handleOtpSend, {}, same);
  for (let i = 0; i < 5; i++) last = await post(handleOtpSend, {}, same);
  expect(last.status).toBe(429);
  expect(Number(last.headers.get("retry-after"))).toBeGreaterThan(0);

  const d = details();
  await start(d);
  expect((await post(handleOtpSend, d)).status).toBe(429);
});
