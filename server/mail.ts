import { site } from "../src/data/site";
import { OTP_TTL } from "./token";

export type Gmail = { user: string; pass: string };
export type Mail = { to: string; subject: string; text: string; html: string };
export type Send = (gmail: Gmail, mail: Mail) => Promise<void>;

/** Why a send failed, in words that are safe to log and store: no address and no password. */
export function mailFailure(e: unknown, gmail: Gmail): string {
  const why = String(e instanceof Error ? e.message : e).replace(/\S+@\S+/g, "[email]").replace(/\s+/g, " ").slice(0, 90).trim();
  return gmail.pass.length === 16 ? why : `${why} (the app password is not 16 characters)`;
}

/** A dropped connection usually works the second time. A refused password (535) does not, so it is not repeated. */
export const withRetry = (deliver: Send): Send => async (gmail, mail) => {
  try {
    await deliver(gmail, mail);
  } catch (e) {
    if (/\b535\b/.test(String(e))) throw e;
    console.error("[mail] trying again after:", mailFailure(e, gmail));
    await deliver(gmail, mail);
  }
};

export function otpMail(to: string, code: string): Mail {
  const note = `It works for ${OTP_TTL / 60} minutes. If you did not ask for it, ignore this email.`;
  return {
    to,
    subject: `${code} is your Skylark Computer code`,
    text: `Your code is ${code}. ${note}`,
    html: `<!doctype html><html><body style="margin:0;background:#f1efea;font-family:Arial,sans-serif;color:#1f2740">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-top:4px solid #dbac31">
<tr><td style="padding:24px 28px 8px;font-size:13px;color:#7a5a0b">${site.name}, Nigdi, Pune</td></tr>
<tr><td style="padding:0 28px;font-size:22px;color:#0c0c30;font-weight:bold">Your code</td></tr>
<tr><td style="padding:16px 28px 28px;font-size:15px;line-height:1.6"><p style="font-size:32px;letter-spacing:8px;font-weight:bold;color:#0c0c30;margin:0 0 12px">${code}</p><p style="margin:0">${note}</p></td></tr>
</table></td></tr></table></body></html>`,
  };
}
