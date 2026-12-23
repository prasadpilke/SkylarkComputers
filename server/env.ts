import { z } from "zod";

const optional = z.string().optional().transform((v) => v?.trim() || undefined);
const schema = z.object({
  GMAIL_USER: optional,
  GMAIL_APP_PASSWORD: optional,
  LEAD_RECEIVER_EMAIL: optional,
  OTP_SECRET: optional.pipe(z.string().min(16).optional()),
  SUPABASE_URL: optional,
  SUPABASE_SERVICE_ROLE_KEY: optional,
  NEXT_PUBLIC_SITE_URL: optional,
});

export const DEV_SECRET = "local-development-only-secret";

export const isLocal = (request: Request) => ["localhost", "127.0.0.1", "[::1]"].includes(new URL(request.url).hostname);

/**
 * Settings for one request, taken from `context.env`. Returns null when forms cannot work:
 * no Gmail anywhere, or, on a deployed site, no Supabase or no OTP secret.
 */
export function getEnv(raw: unknown, request: Request) {
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return null;
  const e = parsed.data;
  if (!e.GMAIL_USER || !e.GMAIL_APP_PASSWORD) return null;
  const supabase = e.SUPABASE_URL && e.SUPABASE_SERVICE_ROLE_KEY ? { url: e.SUPABASE_URL, key: e.SUPABASE_SERVICE_ROLE_KEY } : null;
  const local = isLocal(request);
  if (!local && (!supabase || !e.OTP_SECRET)) return null;
  return {
    secret: e.OTP_SECRET ?? DEV_SECRET,
    gmail: { user: e.GMAIL_USER, pass: e.GMAIL_APP_PASSWORD.replace(/\s/g, "") },
    leadReceiver: e.LEAD_RECEIVER_EMAIL ?? e.GMAIL_USER,
    supabase,
    local,
  };
}
export type Env = NonNullable<ReturnType<typeof getEnv>>;
