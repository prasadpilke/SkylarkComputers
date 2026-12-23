import { NextResponse } from "next/server";
import { getEnv, type Env } from "./env";
import { clientIp, fail, hashKey, readBody, unavailable } from "./http";
import { confirmationMail, leadMail, sendMail } from "./mail";
import { verifySchema, type Details, type FormType } from "./schema";
import { getStore } from "./store";
import { matchOtp, OTP_TTL, readOtp } from "./token";

/** Shared step 2: check the code, deliver the lead, then confirm to the student. */
export async function handleVerified(request: Request, allowed: readonly FormType[], extra: (d: Details, env: Env) => object = () => ({})) {
  try {
    const env = getEnv();
    if (!env) return unavailable();
    const store = getStore(env);
    const ip = await store.incr(`verify:ip:${hashKey(clientIp(request))}`, 60);
    if (ip.count > 30) return fail("Too many requests. Please wait a moment.", 429, ip.ttl);

    const { data, error } = await readBody(request, verifySchema);
    if (error) return error;
    if (!allowed.includes(data.formType) || data.website_url) return fail("Invalid request");

    const payload = readOtp(env.secret, data.token);
    if (!payload) return fail("That code is not valid. Ask for a new one.");
    if (payload.exp < Date.now()) return fail("That code has expired. Ask for a new one.", 410);

    const attemptsKey = `otp:attempts:${payload.jti}`;
    const usedKey = `otp:used:${payload.jti}`;
    const attempts = await store.incr(attemptsKey, OTP_TTL);
    if (attempts.count > 5) return fail("Too many wrong codes. Ask for a new one.", 429, attempts.ttl);
    if (!matchOtp(env.secret, payload, { email: data.email, mobile: data.mobile, form: data.formType }, data.otp)) {
      return fail("That code does not match these details.");
    }
    if (!(await store.claim(usedKey, OTP_TTL))) return fail("That code has already been used.", 409);

    try {
      await sendMail(env, leadMail(data));
    } catch {
      await store.release(usedKey);
      await store.decr(attemptsKey);
      return fail("We could not deliver your request. Please try again, or call or WhatsApp us.", 502);
    }
    try {
      await sendMail(env, confirmationMail(data));
    } catch {
      console.warn("[mail] confirmation not sent");
    }
    return NextResponse.json({ ok: true, ...extra(data, env) }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("[enquiry] unexpected failure");
    return unavailable();
  }
}
