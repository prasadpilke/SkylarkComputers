import { NextResponse } from "next/server";
import { getEnv } from "@/lib/env";
import { clientIp, fail, hashKey, readBody, unavailable } from "@/lib/http";
import { otpMail, sendMail } from "@/lib/mail";
import { detailsSchema } from "@/lib/schema";
import { getStore } from "@/lib/store";
import { createOtp } from "@/lib/token";

const DAILY_CEILING = 150; // each enquiry is up to three emails; Gmail allows about 500 a day

export async function POST(request: Request) {
  try {
    const env = getEnv();
    if (!env) return unavailable();
    const store = getStore(env);

    const ip = await store.incr(`send:ip:${hashKey(clientIp(request))}`, 60);
    if (ip.count > 5) return fail("Too many requests. Please wait a minute.", 429, ip.ttl);

    const { data, error } = await readBody(request, detailsSchema);
    if (error) return error;
    if (data.website_url) return NextResponse.json({ ok: true, token: "accepted" });

    const who = hashKey(data.email);
    if (!(await store.claim(`send:wait:${who}`, 45))) {
      return fail("Please wait before asking for another code.", 429, (await store.ttl(`send:wait:${who}`)) || 45);
    }
    const hour = await store.incr(`send:hour:${who}`, 3600);
    if (hour.count > 5) return fail("Too many codes for this email. Try later, or call us.", 429, hour.ttl);
    const day = await store.incr(`send:day:${new Date().toISOString().slice(0, 10)}`, 86400);
    if (day.count > DAILY_CEILING) return fail("Online forms are busy today. Please call or WhatsApp us.", 429, day.ttl);

    const { otp, token } = createOtp(env.secret, { email: data.email, mobile: data.mobile, form: data.formType });
    if (process.env.NODE_ENV !== "production") console.info(`[dev] email code: ${otp}`);
    try {
      await sendMail(env, otpMail(data.email, otp));
    } catch {
      await store.release(`send:wait:${who}`);
      return fail("We could not send the code. Please try again, or call or WhatsApp us.", 502);
    }
    return NextResponse.json({ ok: true, token }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("[otp] unexpected failure");
    return unavailable();
  }
}
