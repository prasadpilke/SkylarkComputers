import { notifySlack } from "../functions/lib/notifySlack";
import { getCourse } from "../src/data/courses";
import { detailsSchema, leadSchema, type FormType, type Lead } from "../src/lib/schema";
import { getEnv, type Env } from "./env";
import { clientIp, cookie, fail, hashKey, json, readJson, secure, setCookie, unavailable, wrongMethod } from "./http";
import { mailFailure, otpMail, type Send } from "./mail";
import { addSyllabus, counters, recordSlack, saveEnquiry } from "./store";
import { createOtp, createSession, matchOtp, OTP_TTL, readOtp, readSession, SESSION_TTL } from "./token";

const COOKIE = "skylark_student";
const RESEND_WAIT = 40; // under the form's 45 s countdown, so its Resend button is never too early
const PER_IP_MINUTE = 30; // a whole class can share one address
const DAILY_CODES = 400; // Gmail allows about 500 emails a day

const siteUrl = (raw: unknown) => (raw as { NEXT_PUBLIC_SITE_URL?: string } | undefined)?.NEXT_PUBLIC_SITE_URL;
const reason = (e: unknown) => (e instanceof Error ? e.message : "unknown");
const filledByBot = (body: Record<string, unknown>) => typeof body.website_url === "string" && !!body.website_url.trim();

async function tooManyFrom(request: Request, env: Env, action: string) {
  const ip = await counters(env.supabase).incr(`${action}:ip:${await hashKey(clientIp(request))}`, 60);
  return ip.count > PER_IP_MINUTE ? fail("Too many requests. Please wait a minute.", 429, ip.ttl) : null;
}

/** Step 1: check the details and email a code. */
export async function handleOtpSend(request: Request, raw: unknown, send: Send): Promise<Response> {
  if (request.method !== "POST") return wrongMethod("POST");
  try {
    const { data: body, error } = await readJson(request, siteUrl(raw));
    if (error) return error;
    if (filledByBot(body)) return json({ ok: true, token: "accepted" });
    const parsed = detailsSchema.safeParse(body);
    if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Check the form");
    const { email, mobile } = parsed.data;

    const env = getEnv(raw);
    if (!env) return unavailable();
    const limited = await tooManyFrom(request, env, "send");
    if (limited) return limited;

    const count = counters(env.supabase);
    const who = await hashKey(email);
    if (!(await count.claim(`send:wait:${who}`, RESEND_WAIT))) {
      const left = (await count.ttl(`send:wait:${who}`)) || RESEND_WAIT;
      return fail(`Please wait ${left} seconds before asking for another code.`, 429, left);
    }
    const hour = await count.incr(`send:hour:${who}`, 3600);
    if (hour.count > 6) return fail("Too many codes for this email. Try later, or call us.", 429, hour.ttl);
    const day = await count.incr(`send:day:${new Date().toISOString().slice(0, 10)}`, 86400);
    if (day.count > DAILY_CODES) return fail("Online forms are busy today. Please call or WhatsApp us.", 429, day.ttl);

    const { otp, token } = await createOtp(env.secret, { email, mobile });
    try {
      await send(env.gmail, otpMail(email, otp));
    } catch (e) {
      const why = mailFailure(e, env.gmail);
      console.error("[mail] not sent:", why);
      await count.release(`send:wait:${who}`); // so they can try again at once
      await count.incr(`send:failed:${why}`, 86400).catch(() => null); // to look up in rate_limits
      return fail("We could not send the code. Please try again, or call or WhatsApp us.", 502);
    }
    return json({ ok: true, token });
  } catch (e) {
    console.error("[otp] unexpected failure:", reason(e));
    return unavailable();
  }
}

/** Null when the code is right, or the refusal to send back. */
async function checkCode(lead: Lead, env: Env): Promise<Response | null> {
  if (!lead.token || !lead.otp) return fail("Please verify your email first.", 401);
  const payload = await readOtp(env.secret, lead.token);
  if (!payload) return fail("That code is not valid. Ask for a new one.");
  if (payload.exp < Date.now()) return fail("That code has expired. Ask for a new one.", 410);
  const count = counters(env.supabase);
  const attempts = await count.incr(`otp:attempts:${payload.jti}`, OTP_TTL);
  if (attempts.count > 5) return fail("Too many wrong codes. Ask for a new one.", 429, attempts.ttl);
  if (!(await matchOtp(env.secret, payload, lead, lead.otp))) return fail("That code is not right. Check the email and try again.");
  return null;
}

/** Step 2: check the code or the earlier sign-in, save the student, then tell the team on Slack. */
async function handleLead(request: Request, raw: unknown, allowed: readonly FormType[]): Promise<Response> {
  if (request.method !== "POST") return wrongMethod("POST");
  try {
    const { data: body, error } = await readJson(request, siteUrl(raw));
    if (error) return error;
    if (filledByBot(body)) return json({ ok: true });
    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) return fail(parsed.error.issues[0]?.message ?? "Check the form");
    const lead = parsed.data;
    if (!allowed.includes(lead.formType)) return fail("Invalid request");

    const env = getEnv(raw);
    if (!env) return unavailable();
    const limited = await tooManyFrom(request, env, "enquiry");
    if (limited) return limited;

    if ((await readSession(env.secret, cookie(request, COOKIE))) !== lead.email) {
      const refused = await checkCode(lead, env);
      if (refused) return refused;
    }
    const hour = await counters(env.supabase).incr(`enquiry:email:${await hashKey(lead.email)}`, 3600);
    if (hour.count > 10) return fail("Too many requests from this email. Try later, or call us.", 429, hour.ttl);

    const course = getCourse(lead.course)?.title;
    const phone = `+91${lead.mobile}`;
    const optional = { course, batch_preference: lead.batchPreference, learning_mode: lead.learningMode, message: lead.message, page_source: lead.pageSource };
    const id = await saveEnquiry(env.supabase, {
      form_type: lead.formType, name: lead.name, phone, email: lead.email, ...Object.fromEntries(Object.entries(optional).filter(([, v]) => v)),
    });

    // The student is saved from here on, so nothing below may fail the request.
    const slackError = await notifySlack(env.slackWebhookUrl, { ...lead, course, phone });
    await recordSlack(env.supabase, id, slackError).catch((e) => console.error("[enquiry] Slack status not recorded:", reason(e)));
    return json({ ok: true, id }, { headers: { "Set-Cookie": setCookie(COOKIE, await createSession(env.secret, lead.email), SESSION_TTL) } });
  } catch (e) {
    console.error("[enquiry] unexpected failure:", reason(e));
    return unavailable();
  }
}

export const handleEnquiry = (request: Request, raw: unknown) => handleLead(request, raw, ["callback", "registration", "demo"]);
export const handleSyllabusLead = (request: Request, raw: unknown) => handleLead(request, raw, ["syllabus"]);

/** Any PDF, for a verified student. HEAD only asks whether the sign-in still holds. */
export async function handleSyllabus(request: Request, raw: unknown, slug: string, asset: (url: URL) => Promise<Response>, later: (work: Promise<unknown>) => void): Promise<Response> {
  if (request.method !== "GET" && request.method !== "HEAD") return wrongMethod("GET, HEAD");
  const course = getCourse(slug); // whitelist before building any path
  if (!course) return fail("Not found", 404);
  const session = cookie(request, COOKIE);
  if (!session) return fail("Fill in the syllabus form to download", 401);
  const env = getEnv(raw);
  if (!env) return unavailable();
  const email = await readSession(env.secret, session);
  if (!email) return fail("Fill in the syllabus form to download", 401);
  if (request.method === "HEAD") return new Response(null, { headers: secure });

  const file = await asset(new URL(`/syllabi/${course.slug}.pdf`, request.url));
  if (!file.ok) return fail("Syllabus file is missing. Please call us.", 404);
  later(addSyllabus(env.supabase, email, course.title).catch((e) => console.error("[syllabus] download not recorded:", reason(e))));
  return new Response(file.body, {
    headers: { ...secure, "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="skylark-${course.slug}-syllabus.pdf"` },
  });
}
