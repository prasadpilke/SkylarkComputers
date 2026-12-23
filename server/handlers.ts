import { getCourse } from "../src/data/courses";
import { detailsSchema, verifySchema, type Details, type FormType } from "../src/lib/schema";
import { getEnv, type Env } from "./env";
import { clientIp, fail, hashKey, json, readBody, secure, unavailable } from "./http";
import { confirmationMail, leadMail, otpMail, type Send } from "./mail";
import { getStore } from "./store";
import { checkDownloadToken, createDownloadToken, createOtp, matchOtp, OTP_TTL, readOtp } from "./token";

const DAILY_CEILING = 150; // each enquiry is up to three emails; Gmail allows about 500 a day

const siteUrl = (raw: unknown) => (raw as { NEXT_PUBLIC_SITE_URL?: string } | undefined)?.NEXT_PUBLIC_SITE_URL;

/** Step 1: check the details and email a code. */
export async function handleOtpSend(request: Request, raw: unknown, send: Send): Promise<Response> {
  try {
    const env = getEnv(raw, request);
    if (!env) return unavailable();
    const store = getStore(env);

    const ip = await store.incr(`send:ip:${await hashKey(clientIp(request))}`, 60);
    if (ip.count > 5) return fail("Too many requests. Please wait a minute.", 429, ip.ttl);

    const { data, error } = await readBody(request, detailsSchema, siteUrl(raw));
    if (error) return error;
    if (data.website_url) return json({ ok: true, token: "accepted" });

    const who = await hashKey(data.email);
    if (!(await store.claim(`send:wait:${who}`, 45))) {
      return fail("Please wait before asking for another code.", 429, (await store.ttl(`send:wait:${who}`)) || 45);
    }
    const hour = await store.incr(`send:hour:${who}`, 3600);
    if (hour.count > 5) return fail("Too many codes for this email. Try later, or call us.", 429, hour.ttl);
    const day = await store.incr(`send:day:${new Date().toISOString().slice(0, 10)}`, 86400);
    if (day.count > DAILY_CEILING) return fail("Online forms are busy today. Please call or WhatsApp us.", 429, day.ttl);

    const { otp, token } = await createOtp(env.secret, { email: data.email, mobile: data.mobile, form: data.formType });
    try {
      await send(env.gmail, otpMail(data.email, otp));
    } catch (e) {
      // The reason (bad password, blocked port) matters in the logs; it holds no visitor details.
      console.error("[mail] code not sent:", e instanceof Error ? e.message.replace(/\S+@\S+/g, "[email]") : "unknown");
      await store.release(`send:wait:${who}`);
      return fail("We could not send the code. Please try again, or call or WhatsApp us.", 502);
    }
    return json({ ok: true, token });
  } catch (e) {
    console.error("[otp] unexpected failure:", e instanceof Error ? e.message : "unknown");
    return unavailable();
  }
}

/** Shared step 2: check the code, deliver the lead, then confirm to the student. */
async function handleVerified(request: Request, raw: unknown, send: Send, allowed: readonly FormType[], extra: (d: Details, env: Env) => Promise<object> = async () => ({})): Promise<Response> {
  try {
    const env = getEnv(raw, request);
    if (!env) return unavailable();
    const store = getStore(env);
    const ip = await store.incr(`verify:ip:${await hashKey(clientIp(request))}`, 60);
    if (ip.count > 30) return fail("Too many requests. Please wait a moment.", 429, ip.ttl);

    const { data, error } = await readBody(request, verifySchema, siteUrl(raw));
    if (error) return error;
    if (!allowed.includes(data.formType) || data.website_url) return fail("Invalid request");

    const payload = await readOtp(env.secret, data.token);
    if (!payload) return fail("That code is not valid. Ask for a new one.");
    if (payload.exp < Date.now()) return fail("That code has expired. Ask for a new one.", 410);

    const attemptsKey = `otp:attempts:${payload.jti}`;
    const usedKey = `otp:used:${payload.jti}`;
    const attempts = await store.incr(attemptsKey, OTP_TTL);
    if (attempts.count > 5) return fail("Too many wrong codes. Ask for a new one.", 429, attempts.ttl);
    if (!(await matchOtp(env.secret, payload, { email: data.email, mobile: data.mobile, form: data.formType }, data.otp))) {
      return fail("That code does not match these details.");
    }
    if (!(await store.claim(usedKey, OTP_TTL))) return fail("That code has already been used.", 409);

    try {
      await send(env.gmail, leadMail(data, env.leadReceiver));
    } catch {
      await store.release(usedKey);
      await store.decr(attemptsKey);
      return fail("We could not deliver your request. Please try again, or call or WhatsApp us.", 502);
    }
    try {
      await send(env.gmail, confirmationMail(data));
    } catch {
      console.warn("[mail] confirmation not sent");
    }
    return json({ ok: true, ...(await extra(data, env)) });
  } catch (e) {
    console.error("[enquiry] unexpected failure:", e instanceof Error ? e.message : "unknown");
    return unavailable();
  }
}

export const handleEnquiry = (request: Request, raw: unknown, send: Send) =>
  handleVerified(request, raw, send, ["registration", "enquiry", "demo", "mentorship"]);

export const handleSyllabusLead = (request: Request, raw: unknown, send: Send) =>
  handleVerified(request, raw, send, ["syllabus"], async (d, env) => ({ downloadToken: await createDownloadToken(env.secret, d.course) }));

/** The PDF is a static asset that only this handler hands out, after checking the token. */
export async function handleSyllabus(request: Request, raw: unknown, slug: string, asset: (url: URL) => Promise<Response>): Promise<Response> {
  const course = getCourse(slug); // whitelist before building any path
  if (!course) return fail("Not found", 404);
  const token = new URL(request.url).searchParams.get("token");
  if (!token) return fail("Fill in the syllabus form to download", 401);
  const env = getEnv(raw, request);
  if (!env) return unavailable();
  if (!(await checkDownloadToken(env.secret, token, course.slug))) return fail("This download link has expired or is not valid", 401);
  const file = await asset(new URL(`/syllabi/${course.slug}.pdf`, request.url));
  if (!file.ok) return fail("Syllabus file is missing. Please call us.", 404);
  return new Response(file.body, {
    headers: { ...secure, "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="skylark-${course.slug}-syllabus.pdf"` },
  });
}
