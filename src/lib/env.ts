import { z } from "zod";

const optional = z.string().optional().transform((v) => v?.trim() || undefined);
const schema = z.object({
  GMAIL_USER: optional,
  GMAIL_APP_PASSWORD: optional,
  OTP_SECRET: optional.pipe(z.string().min(16).optional()),
  SUPABASE_URL: optional,
  SUPABASE_SERVICE_ROLE_KEY: optional,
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
  const supabase = e.SUPABASE_URL && e.SUPABASE_SERVICE_ROLE_KEY
    ? { url: e.SUPABASE_URL, key: e.SUPABASE_SERVICE_ROLE_KEY }
    : null;
  if (isProd() && (!gmail || !supabase || !e.OTP_SECRET)) return null;
  return { secret: e.OTP_SECRET ?? DEV_SECRET, gmail, supabase };
}
export type Env = NonNullable<ReturnType<typeof getEnv>>;
