// Signed tokens (HMAC-SHA256, Web Crypto), so no code or session has to be stored.
export const OTP_TTL = 10 * 60;
export const SESSION_TTL = 30 * 24 * 60 * 60;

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
  const [body, signature, extra] = token.split(".");
  if (!body || !signature || extra !== undefined || !(await matches(secret, signature, `${scope}.${body}`))) return null;
  return JSON.parse(new TextDecoder().decode(fromBase64Url(body))) as T;
}

type Bound = { email: string; mobile: string };
type OtpPayload = { jti: string; exp: number; h: string };

// Only a keyed hash of the code leaves the server, so the token cannot be used to guess it.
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
  return { otp, token: await sign(secret, "otp-token", { jti, exp: now + OTP_TTL * 1000, h: await mac(secret, inner(jti, bound, otp)) }) };
}
export const readOtp = (secret: string, token: string) => open<OtpPayload>(secret, "otp-token", token);
export const matchOtp = (secret: string, p: OtpPayload, bound: Bound, otp: string) => matches(secret, p.h, inner(p.jti, bound, otp));

/** Remembers a verified student, so they are not asked for another code. */
export const createSession = (secret: string, email: string, now = Date.now()) => sign(secret, "student", { email, exp: now + SESSION_TTL * 1000 });
export async function readSession(secret: string, token: string) {
  const p = await open<{ email: string; exp: number }>(secret, "student", token);
  return p && p.exp > Date.now() ? p.email : null;
}
