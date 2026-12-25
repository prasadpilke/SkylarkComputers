// Function responses do not get public/_headers, so they set their own.
export const secure = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin" };

export const json = (body: object, init: ResponseInit = {}) => Response.json(body, { ...init, headers: { ...secure, ...init.headers } });

export const fail = (error: string, status = 400, retryAfter?: number) =>
  json({ error }, { status, headers: retryAfter ? { "Retry-After": String(retryAfter) } : {} });

export const unavailable = () => fail("Online forms are unavailable right now. Please call or WhatsApp us.", 503);

export const wrongMethod = (allow: string) => json({ error: "Method not allowed" }, { status: 405, headers: { Allow: allow } });

export const cookie = (r: Request, name: string) => r.headers.get("cookie")?.split(/;\s*/).find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1) ?? "";
/** Only our own functions see it: scripts on the page and other sites cannot read or send it. */
export const setCookie = (name: string, value: string, maxAge: number) => `${name}=${value}; Path=/api; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;

// Cloudflare sets cf-connecting-ip itself; the fallback is for local runs and tests.
export const clientIp = (r: Request) => r.headers.get("cf-connecting-ip") ?? r.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";

export async function hashKey(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

/** The request's own origin always counts; NEXT_PUBLIC_SITE_URL is an optional extra. */
function sameOrigin(r: Request, siteUrl?: string) {
  const origin = r.headers.get("origin");
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    if (host === new URL(r.url).host) return true;
    return !!siteUrl && host === new URL(siteUrl.includes("://") ? siteUrl : `https://${siteUrl}`).host;
  } catch {
    return false;
  }
}

type Read = { data: Record<string, unknown>; error?: never } | { data?: never; error: Response };

export async function readJson(r: Request, siteUrl?: string): Promise<Read> {
  if (!sameOrigin(r, siteUrl)) return { error: fail("Request not allowed", 403) };
  if (!r.headers.get("content-type")?.includes("application/json")) return { error: fail("Invalid request", 415) };
  const raw = await r.text();
  if (raw.length > 4000) return { error: fail("Request too large", 413) };
  try {
    const data: unknown = JSON.parse(raw);
    if (data && typeof data === "object" && !Array.isArray(data)) return { data: data as Record<string, unknown> };
  } catch {}
  return { error: fail("Invalid request") };
}
