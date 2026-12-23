// Stateless HMAC-SHA256 tokens using Web Crypto, so they run on Cloudflare and in Node.
export const OTP_TTL = 5 * 60;
export const DOWNLOAD_TTL = 10 * 60;

const bytes = new TextEncoder();
const toBase64Url = (data: Uint8Array) => btoa(String.fromCharCode(...data)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromBase64Url = (text: string) => Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

const keyFor = (secret: string) => crypto.subtle.importKey("raw", bytes.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
const mac = async (secret: string, data: string) => toBase64Url(new Uint8Array(await crypto.subtle.sign("HMAC", await keyFor(secret), bytes.encode(data))));
/** Constant-time check, done by the crypto library. */
async function matches(secret: string, signature: string, data: string) {
  try {
    return await crypto.subtle.verify("HMAC", await keyFor(secret), fromBase64Url(signature), bytes.encode(data));
  } catch {
    return false;
  }
}

async function sign(secret: string, scope: string, payload: object) {
  const body = toBase64Url(bytes.encode(JSON.stringify(payload)));
  return `${body}.${await mac(secret, `${scope}.${body}`)}`;
}

async function open<T>(secret: string, scope: string, token: string): Promise<T | null> {
  const [body, sig, extra] = token.split(".");
  if (!body || !sig || extra !== undefined || !(await matches(secret, sig, `${scope}.${body}`))) return null;
  return JSON.parse(new TextDecoder().decode(fromBase64Url(body))) as T;
}

type Bound = { email: string; mobile: string; form: string };
export type OtpPayload = { jti: string; exp: number; form: string; h: string };

// The code is only ever stored as a keyed HMAC, so a token cannot be brute-forced offline.
const inner = (jti: string, b: Bound, otp: string) => `otp.${jti}|${b.email}|${b.mobile}|${otp}`;

/** Uniform six digits: values above the last whole million are drawn again. */
function sixDigits() {
  const n = new Uint32Array(1);
  do crypto.getRandomValues(n);
  while (n[0] >= 4_294_000_000);
  return String(n[0] % 1_000_000).padStart(6, "0");
}

export async function createOtp(secret: string, bound: Bound, now = Date.now()) {
  const otp = sixDigits();
  const jti = crypto.randomUUID();
  const payload: OtpPayload = { jti, exp: now + OTP_TTL * 1000, form: bound.form, h: await mac(secret, inner(jti, bound, otp)) };
  return { otp, jti, token: await sign(secret, "otp-token", payload) };
}

export const readOtp = (secret: string, token: string) => open<OtpPayload>(secret, "otp-token", token);
export const matchOtp = async (secret: string, p: OtpPayload, bound: Bound, otp: string) =>
  p.form === bound.form && (await matches(secret, p.h, inner(p.jti, bound, otp)));

export const createDownloadToken = (secret: string, slug: string, now = Date.now()) =>
  sign(secret, "download", { slug, exp: now + DOWNLOAD_TTL * 1000 });

export async function checkDownloadToken(secret: string, token: string, slug: string) {
  const p = await open<{ slug: string; exp: number }>(secret, "download", token);
  return !!p && p.slug === slug && p.exp > Date.now();
}
