import { z } from "zod";

// Quotes around a value copied from .env are dropped: .env ignores them, Cloudflare keeps them.
const optional = z.string().optional().transform((v) => v?.trim().replace(/^(["'])(.*)\1$/, "$2").trim() || undefined);
const schema = z.object({
  GMAIL_USER: optional,
  GMAIL_APP_PASSWORD: optional.transform((v) => v?.replace(/[^a-z0-9]/gi, "") || undefined),
  OTP_SECRET: optional.transform((v) => (v && v.length >= 16 ? v : undefined)),
  SUPABASE_URL: optional,
  SUPABASE_SERVICE_ROLE_KEY: optional,
  SLACK_WEBHOOK_URL: optional,
  NEXT_PUBLIC_SITE_URL: optional,
});

/** Settings for one request, from `context.env`. Null, with the missing names logged, when forms cannot work. */
export function getEnv(raw: unknown) {
  const e = schema.parse(raw ?? {});
  const { GMAIL_USER: user, GMAIL_APP_PASSWORD: pass, OTP_SECRET: secret, SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = e;
  if (!user || !pass || !secret || !url || !key) {
    const missing = Object.entries({ GMAIL_USER: user, GMAIL_APP_PASSWORD: pass, "OTP_SECRET (16 characters or more)": secret, SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key });
    console.error("[env] missing:", missing.filter(([, v]) => !v).map(([name]) => name).join(", "));
    return null;
  }
  return { gmail: { user, pass }, secret, supabase: { url, key }, slackWebhookUrl: e.SLACK_WEBHOOK_URL };
}
export type Env = NonNullable<ReturnType<typeof getEnv>>;
