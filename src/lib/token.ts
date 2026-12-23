import { createHmac, randomInt, randomUUID, timingSafeEqual } from "node:crypto";

export const OTP_TTL = 5 * 60;
export const DOWNLOAD_TTL = 10 * 60;

const mac = (secret: string, data: string) => createHmac("sha256", secret).update(data).digest("base64url");
const same = (a: string, b: string) => {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
};

function sign(secret: string, scope: string, payload: object): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${mac(secret, `${scope}.${body}`)}`;
}

function open<T>(secret: string, scope: string, token: string): T | null {
  const [body, sig, extra] = token.split(".");
  if (!body || !sig || extra !== undefined || !same(sig, mac(secret, `${scope}.${body}`))) return null;
  return JSON.parse(Buffer.from(body, "base64url").toString()) as T;
}

type Bound = { email: string; mobile: string; form: string };
export type OtpPayload = { jti: string; exp: number; form: string; h: string };

// The code is only ever stored as a keyed HMAC, so a token cannot be brute-forced offline.
const inner = (secret: string, jti: string, b: Bound, otp: string) => mac(secret, `otp.${jti}|${b.email}|${b.mobile}|${otp}`);

export function createOtp(secret: string, bound: Bound, now = Date.now()) {
  const otp = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const jti = randomUUID();
  const payload: OtpPayload = { jti, exp: now + OTP_TTL * 1000, form: bound.form, h: inner(secret, jti, bound, otp) };
  return { otp, jti, token: sign(secret, "otp-token", payload) };
}

export const readOtp = (secret: string, token: string) => open<OtpPayload>(secret, "otp-token", token);
export const matchOtp = (secret: string, p: OtpPayload, bound: Bound, otp: string) =>
  p.form === bound.form && same(p.h, inner(secret, p.jti, bound, otp));

export const createDownloadToken = (secret: string, slug: string, now = Date.now()) =>
  sign(secret, "download", { slug, exp: now + DOWNLOAD_TTL * 1000 });

export function checkDownloadToken(secret: string, token: string, slug: string): boolean {
  const p = open<{ slug: string; exp: number }>(secret, "download", token);
  return !!p && p.slug === slug && p.exp > Date.now();
}
