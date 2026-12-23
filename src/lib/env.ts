import { z } from "zod";

const optional = z.string().optional().transform((v) => v?.trim() || undefined);
const schema = z.object({
  GMAIL_USER: optional,
  GMAIL_APP_PASSWORD: optional,
  OTP_SECRET: optional.pipe(z.string().min(16).optional()),
  UPSTASH_REDIS_REST_URL: optional,
  UPSTASH_REDIS_REST_TOKEN: optional,
});

export const DEV_SECRET = "local-development-only-secret";
const isProd = () => process.env.NODE_ENV === "production";

/** Read when a route first needs it, so builds work without secrets. Returns null if production is not configured. */
export function getEnv() {
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) return null;
  const e = parsed.data;
  const gmail = e.GMAIL_USER && e.GMAIL_APP_PASSWORD && (isProd() || process.env.MAIL_MODE !== "file")
    ? { user: e.GMAIL_USER, pass: e.GMAIL_APP_PASSWORD.replace(/\s/g, "") }
    : null;
  const redis = e.UPSTASH_REDIS_REST_URL && e.UPSTASH_REDIS_REST_TOKEN
    ? { url: e.UPSTASH_REDIS_REST_URL, token: e.UPSTASH_REDIS_REST_TOKEN }
    : null;
  if (isProd() && (!gmail || !redis || !e.OTP_SECRET)) return null;
  return { secret: e.OTP_SECRET ?? DEV_SECRET, gmail, redis };
}
export type Env = NonNullable<ReturnType<typeof getEnv>>;
