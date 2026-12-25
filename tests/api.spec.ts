import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { buildSlackMessage, istTime, notifySlack, type SlackLead } from "../functions/lib/notifySlack";
import { getEnv } from "../server/env";
import { handleEnquiry, handleOtpSend, handleSyllabus, handleSyllabusLead } from "../server/handlers";
import { sendMail } from "../server/mail";
import { createOtp, createSession, SESSION_TTL } from "../server/token";
import { detailsSchema, leadSchema } from "../src/lib/schema";
import { ENV, fakeServices, SLACK, type Fake } from "./fakes";

// The server code runs here in Node, with every outside service faked.
const SITE = "https://site.example";
let fake: Fake;
test.beforeEach(() => void (fake = fakeServices()));
test.afterEach(() => fake.restore());

const details = (change: object = {}) => ({ formType: "registration", name: "Asha Test", mobile: "9876543210", email: "asha@example.com", course: "full-stack-java", batchPreference: "Weekend", learningMode: "Classroom in Nigdi", message: "Evening & weekend?", consent: true, website_url: "", ...change });
const request = (body: unknown, headers: Record<string, string> = {}) =>
  new Request(`${SITE}/api/x`, { method: "POST", headers: { origin: SITE, "content-type": "application/json", "cf-connecting-ip": "203.0.113.9", ...headers }, body: JSON.stringify(body) });
const askCode = (d = details(), env: object = ENV) => handleOtpSend(request(d), env, fake.send);
const submit = (body: object, headers: Record<string, string> = {}, env: object = ENV) => handleEnquiry(request({ pageSource: "/contact", ...body }, headers), env);

async function verify(d = details()) {
  const { token } = await (await askCode(d)).json();
  return { ...d, token: token as string, otp: fake.codeFor(d.email) };
}
const cookieOf = (res: Response) => ({ cookie: res.headers.get("set-cookie")!.split(";")[0] });
const wrong = (otp: string) => (otp === "000000" ? "111111" : "000000");

test.describe("form validation", () => {
  test("trims and strips markup", () => {
    const data = leadSchema.parse({ ...details(), name: "  Asha   <b>Test</b> ", email: " ASHA@Example.com ", message: "<script>alert(1)</script> hi" });
    expect(data).toMatchObject({ name: "Asha Test", email: "asha@example.com", message: "alert(1) hi", token: "", otp: "" });
  });

  test("refuses bad or oversized values", () => {
    for (const bad of [{ name: "A" }, { name: "a".repeat(61) }, { email: "" }, { email: "nope" }, { mobile: "5876543210" }, { mobile: "987654321" }, { consent: false }, { course: "not-a-course" }, { message: "a".repeat(601) }, { batchPreference: "Midnight" }, { formType: "enquiry" }, { formType: "syllabus", course: "" }]) {
      expect(detailsSchema.safeParse({ ...details(), ...bad }).success, JSON.stringify(bad)).toBe(false);
      expect(leadSchema.safeParse({ ...details(), ...bad }).success, JSON.stringify(bad)).toBe(false);
    }
    expect(leadSchema.safeParse({ ...details(), otp: "12345" }).success).toBe(false);
  });
});

test.describe("sending mail", () => {
  const gmail = { user: "sender@example.com", pass: "secret" };
  const mail = { to: "asha@example.com", subject: "s", text: "t", html: "h" };
  const via = (results: (null | { code: string })[]) => {
    const ports: number[] = [];
    const connect = ((options: { port: number }) => {
      ports.push(options.port);
      return { sendMail: async () => { const r = results[ports.length - 1]; if (r) throw Object.assign(new Error("refused for asha@example.com"), r); } };
    }) as unknown as Parameters<typeof sendMail>[2];
    return { ports, connect };
  };

  test("uses the second port only when the first fails", async () => {
    const good = via([null]);
    await sendMail(gmail, mail, good.connect);
    expect(good.ports).toEqual([465]);
    const second = via([{ code: "ETIMEDOUT" }, null]);
    await sendMail(gmail, mail, second.connect);
    expect(second.ports).toEqual([465, 587]);
    expect(fake.logs.join()).toContain("ETIMEDOUT");
    expect(fake.logs.join()).not.toContain("asha@example.com");
  });

  test("reports a failure, and does not repeat a refused password", async () => {
    const down = via([{ code: "ECONNECTION" }, { code: "ECONNECTION" }]);
    await expect(sendMail(gmail, mail, down.connect)).rejects.toThrow();
    expect(down.ports).toEqual([465, 587]);
    const refused = via([{ code: "EAUTH" }]);
    await expect(sendMail(gmail, mail, refused.connect)).rejects.toThrow();
    expect(refused.ports).toEqual([465]);
  });
});

test.describe("email code", () => {
  test("a right code saves the student, tells Slack and signs them in", async () => {
    const res = await submit(await verify());
    expect(res.status).toBe(200);
    const row = fake.row("asha@example.com");
    expect(await res.json()).toEqual({ ok: true, id: row.id });
    expect(row).toMatchObject({ form_type: "registration", name: "Asha Test", phone: "+919876543210", course: "Full-Stack Java", batch_preference: "Weekend", learning_mode: "Classroom in Nigdi", message: "Evening & weekend?", page_source: "/contact", slack_notified: true, slack_error: null });
    expect(fake.slack).toHaveLength(1);
    expect(fake.mails).toHaveLength(1);
    expect(res.headers.get("set-cookie")).toMatch(/^skylark_student=[\w.-]+; Path=\/api; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax$/);
  });

  test("five wrong codes lock it, even for the right one", async () => {
    const lead = await verify();
    for (let i = 0; i < 5; i++) expect((await submit({ ...lead, otp: wrong(lead.otp) })).status).toBe(400);
    expect((await submit(lead)).status).toBe(429);
    expect(fake.rows.size).toBe(0);
  });

  test("refuses expired, forged, missing and swapped codes", async () => {
    const lead = await verify();
    const old = await createOtp(ENV.OTP_SECRET, { email: lead.email, mobile: lead.mobile }, Date.now() - 11 * 60_000);
    expect((await submit({ ...lead, ...old })).status).toBe(410);
    expect((await submit({ ...lead, token: `${lead.token}x` })).status).toBe(400);
    expect((await submit({ ...lead, token: (await createOtp("another-secret-entirely", lead)).token })).status).toBe(400);
    expect((await submit({ ...lead, token: "", otp: "" })).status).toBe(401);
    expect((await submit({ ...lead, email: "other@example.com" })).status).toBe(400);
    expect((await submit({ ...lead, mobile: "9000000001" })).status).toBe(400);
    expect(fake.rows.size).toBe(0);
    expect(fake.slack).toHaveLength(0);
  });

  test("a failed email can be retried at once; a sent one has a short wait", async () => {
    fake.mailFails = true;
    expect((await askCode()).status).toBe(502);
    expect([...fake.counters.keys()]).toContain("send:failed:unknown connection lost for [email] (the app password is not 16 characters)");
    fake.mailFails = false;
    expect((await askCode()).status).toBe(200);
    const again = await askCode();
    expect(again.status).toBe(429);
    expect(Number(again.headers.get("retry-after"))).toBeGreaterThan(0);
    expect((await askCode(details({ email: "other@example.com" }))).status).toBe(200);
  });

  test("a failed save does not use up the code", async () => {
    const lead = await verify();
    fake.saveFails = true;
    expect((await submit(lead)).status).toBe(503);
    expect(fake.slack).toHaveLength(0);
    fake.saveFails = false;
    expect((await submit(lead)).status).toBe(200);
  });
});

test.describe("one entry per student", () => {
  test("later forms need no code and update the same row", async () => {
    const signedIn = cookieOf(await submit(await verify()));
    const later = await submit(details({ formType: "demo", mobile: "9000000001", course: "iot", message: "", batchPreference: "" }), signedIn);
    expect(later.status).toBe(200);
    expect(fake.rows.size).toBe(1);
    expect(fake.row("asha@example.com")).toMatchObject({ form_type: "demo", phone: "+919000000001", course: "IoT", message: "Evening & weekend?", batch_preference: "Weekend" });
    expect(fake.mails).toHaveLength(1);
    expect(fake.slack).toHaveLength(2);
  });

  test("the cookie works only for its own email, while it lasts", async () => {
    const signedIn = cookieOf(await submit(await verify()));
    expect((await submit(details({ email: "other@example.com" }), signedIn)).status).toBe(401);
    for (const value of [await createSession(ENV.OTP_SECRET, "asha@example.com", Date.now() - (SESSION_TTL + 1) * 1000), await createSession("another-secret-entirely", "asha@example.com"), "junk", ""]) {
      expect((await submit(details(), { cookie: `skylark_student=${value}` })).status).toBe(401);
    }
    const code = await createOtp(ENV.OTP_SECRET, { email: "asha@example.com", mobile: "9876543210" });
    expect((await submit(details(), { cookie: `skylark_student=${code.token}` })).status).toBe(401); // a code token is not a sign-in
  });
});

test.describe("syllabus", () => {
  const asset = async (url: URL) => new Response(new Uint8Array(readFileSync(path.join("public", url.pathname))));
  const get = async (slug: string, headers: Record<string, string> = {}, method = "GET") => {
    const work: Promise<unknown>[] = [];
    const res = await handleSyllabus(new Request(`${SITE}/api/syllabus/${slug}`, { method, headers }), ENV, slug, asset, (w) => void work.push(w));
    await Promise.all(work);
    return res;
  };

  test("one verification opens every PDF and adds no entries", async () => {
    const lead = await verify(details({ formType: "syllabus" }));
    const signedIn = cookieOf(await handleSyllabusLead(request(lead), ENV));
    for (const slug of ["full-stack-java", "iot", "full-stack-java"]) {
      expect((await get(slug, signedIn, "HEAD")).status).toBe(200);
      const file = await get(slug, signedIn);
      expect(file.status).toBe(200);
      expect(file.headers.get("content-disposition")).toContain(`skylark-${slug}-syllabus.pdf`);
      expect(Buffer.from(await file.arrayBuffer()).subarray(0, 5).toString()).toBe("%PDF-");
    }
    expect(fake.rows.size).toBe(1);
    expect(fake.row("asha@example.com").syllabi).toEqual(["Full-Stack Java", "IoT"]);
    expect(fake.slack).toHaveLength(1);
    expect(fake.mails).toHaveLength(1);
  });

  test("is closed to everyone else", async () => {
    for (const method of ["GET", "HEAD"]) {
      expect((await get("iot", {}, method)).status).toBe(401);
      expect((await get("iot", { cookie: "skylark_student=junk" }, method)).status).toBe(401);
    }
    expect((await get("not-a-course")).status).toBe(404);
    expect((await get("iot", {}, "POST")).status).toBe(405);
  });
});

test.describe("requests", () => {
  test("a filled honeypot gets a quiet 200 and goes nowhere", async () => {
    expect((await askCode(details({ website_url: "spam" }))).status).toBe(200);
    expect((await submit({ website_url: "spam" })).status).toBe(200);
    expect([fake.mails.length, fake.rows.size, fake.slack.length, fake.counters.size]).toEqual([0, 0, 0, 0]);
  });

  test("refuses other methods, other sites, bad JSON and the wrong form", async () => {
    for (const handler of [handleEnquiry, handleSyllabusLead, (r: Request, e: unknown) => handleOtpSend(r, e, fake.send)]) {
      const res = await handler(new Request(`${SITE}/api/x`), ENV);
      expect(res.status).toBe(405);
      expect(res.headers.get("allow")).toBe("POST");
      expect((await handler(request(details(), { origin: "https://evil.example" }), ENV)).status).toBe(403);
      expect((await handler(new Request(`${SITE}/api/x`, { method: "POST", headers: { origin: SITE, "content-type": "application/json" }, body: "{" }), ENV)).status).toBe(400);
      expect((await handler(request({ message: "a".repeat(9000) }), ENV)).status).toBe(413);
    }
    expect((await submit(details({ formType: "syllabus" }))).status).toBe(400);
  });

  test("allows a classroom on one address, then limits it", async () => {
    const send = (i: number) => askCode(details({ email: `s${i}@example.com` }));
    for (let i = 0; i < 30; i++) expect((await send(i)).status).toBe(200);
    expect((await send(30)).status).toBe(429);
    expect([...fake.counters.keys()].join()).not.toMatch(/@|203\.0\.113/);
  });

  test("still succeeds when Slack fails, and records why", async () => {
    fake.slackReply = () => new Response("no_service", { status: 404 });
    expect((await submit(await verify())).status).toBe(200);
    expect(fake.row("asha@example.com")).toMatchObject({ slack_notified: false, slack_error: "404 no_service" });
    expect((await submit(await verify(details({ email: "b@example.com" })), {}, { ...ENV, SLACK_WEBHOOK_URL: undefined })).status).toBe(200);
  });

  test("names missing settings in the log and refuses politely", async () => {
    const res = await askCode(details(), { ...ENV, GMAIL_APP_PASSWORD: "", OTP_SECRET: "short" });
    expect(res.status).toBe(503);
    expect((await res.json()).error).toContain("call or WhatsApp");
    expect(fake.logs.join()).toMatch(/GMAIL_APP_PASSWORD, OTP_SECRET/);
    expect(fake.logs.join()).not.toMatch(/short|SUPABASE/);
  });

  test("settings pasted with quotes, spaces or hidden characters still work", () => {
    const env = getEnv({ ...ENV, GMAIL_USER: ' "sender@example.com" ', GMAIL_APP_PASSWORD: '"abcd efgh\u00a0ijkl mnop\u200b"', SUPABASE_URL: "'https://db.example'" });
    expect(env).toMatchObject({ gmail: { user: "sender@example.com", pass: "abcdefghijklmnop" }, supabase: { url: "https://db.example" } });
    expect(getEnv({ ...ENV, GMAIL_APP_PASSWORD: '""' })).toBeNull();
  });

  test("logs hold no visitor details", async () => {
    fake.slackReply = () => new Response("invalid_blocks", { status: 400 });
    const lead = await verify();
    await submit(lead);
    fake.saveFails = true;
    await submit(lead);
    expect(fake.logs.length).toBeGreaterThanOrEqual(2);
    expect(fake.logs.join("\n")).not.toMatch(/Asha|asha@|9876543210/);
  });
});

test.describe("Slack message", () => {
  const full: SlackLead = { formType: "registration", name: "Asha <!channel> & Co", phone: "+919876543210", course: "Full-Stack Java", email: "asha@example.com", batchPreference: "Weekend", learningMode: "Classroom in Nigdi", message: "Is <https://evil.example|this> ok & free?", pageSource: "/contact" };

  test("has the agreed parts, no tel: links and escaped text", () => {
    const message = buildSlackMessage(full, new Date("2026-12-25T07:00:00Z"));
    const text = JSON.stringify(message);
    for (const bad of ["tel:", "<!channel>", "<https://evil.example"]) expect(text).not.toContain(bad);
    expect(message.text).toBe("New Skylark Enquiry: Asha &lt;!channel&gt; &amp; Co (Full-Stack Java) | +919876543210");
    expect(message.blocks.map((b) => b.type)).toEqual(["header", "context", "section", "section", "actions"]);
    expect(text).toContain("Registration  |  /contact  |  25 Dec 2026, 12:30 PM IST");
    for (const label of ["Student Name", "Mobile (not verified)", "Course", "Email (verified)", "Batch Preference", "Learning Mode", "Message"]) expect(text).toContain(`*${label}:*`);
    const urls = [...text.matchAll(/"url":"([^"]+)"/g)].map((m) => new URL(m[1]));
    expect(urls).toHaveLength(1);
    expect(urls[0].origin + urls[0].pathname).toBe("https://wa.me/919876543210");
    expect(urls[0].searchParams.get("text")).toContain("regarding Full-Stack Java. How can we help you today?");
  });

  test("leaves out empty parts and stays inside Slack's limits", () => {
    const text = JSON.stringify(buildSlackMessage({ formType: "callback", name: "Asha", phone: "+919876543210", email: "asha@example.com" }));
    expect(text).toContain("New Skylark Enquiry: Asha (callback)");
    for (const label of ["Batch Preference", "Learning Mode", "Message"]) expect(text).not.toContain(`*${label}:*`);
    const long = buildSlackMessage({ ...full, message: "&".repeat(600) }).blocks[3] as { text: { text: string } };
    expect(long.text.text.length).toBeLessThanOrEqual(3000);
    expect(istTime(new Date("2026-01-05T18:35:00Z"))).toBe("6 Jan 2026, 12:05 AM IST");
  });

  test("reports the status and body, never the webhook address", async () => {
    fake.slackReply = () => new Response("invalid_payload", { status: 400 });
    expect(await notifySlack(SLACK, full)).toBe("400 invalid_payload");
    fake.slackReply = () => { throw new Error(`could not reach ${SLACK}`); };
    expect(await notifySlack(SLACK, full)).toBe("could not reach [webhook]");
    expect(await notifySlack(undefined, full)).toContain("not set");
    expect(fake.logs.join()).not.toContain(SLACK);
  });
});
