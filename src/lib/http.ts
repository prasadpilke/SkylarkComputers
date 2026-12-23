import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import type { z } from "zod";

export const fail = (error: string, status = 400, retryAfter?: number) =>
  NextResponse.json({ error }, { status, headers: { "Cache-Control": "no-store", ...(retryAfter ? { "Retry-After": String(retryAfter) } : {}) } });

export const unavailable = () => fail("Online forms are unavailable right now. Please call or WhatsApp us.", 503);

export const clientIp = (r: Request) =>
  r.headers.get("x-nf-client-connection-ip") ?? r.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";

export const hashKey = (value: string) => createHash("sha256").update(value).digest("hex").slice(0, 32);

function sameOrigin(r: Request) {
  const origin = r.headers.get("origin");
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    const own = process.env.NEXT_PUBLIC_SITE_URL;
    return host === (r.headers.get("x-forwarded-host") ?? r.headers.get("host")) || (!!own && host === new URL(own).host);
  } catch {
    return false;
  }
}

export async function readBody<T extends z.ZodType>(r: Request, schema: T): Promise<{ data: z.output<T>; error?: never } | { data?: never; error: NextResponse }> {
  if (!sameOrigin(r)) return { error: fail("Request not allowed", 403) };
  if (!r.headers.get("content-type")?.includes("application/json")) return { error: fail("Invalid request", 415) };
  const raw = await r.text();
  if (raw.length > 4000) return { error: fail("Request too large", 413) };
  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return { error: fail("Invalid request") };
  }
  const result = schema.safeParse(json);
  if (!result.success) return { error: fail(result.error.issues[0]?.message ?? "Check the form") };
  return { data: result.data };
}
