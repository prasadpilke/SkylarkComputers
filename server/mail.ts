import nodemailer from "nodemailer";
import { site } from "../src/data/site";
import { OTP_TTL } from "./token";

export type Gmail = { user: string; pass: string };
export type Mail = { to: string; subject: string; text: string; html: string };
export type Send = (gmail: Gmail, mail: Mail) => Promise<void>;

// Two separate ways into Gmail. The second is used only when the first cannot connect.
const routes = [{ port: 465, secure: true }, { port: 587, secure: false, requireTLS: true }];

/** Why a send failed. Safe to log and store: it holds no address and no password. */
export function mailFailure(e: unknown, gmail: Gmail): string {
  const { code, message } = e as { code?: string; message?: string };
  const shape = gmail.pass.length === 16 ? "" : " (the app password is not 16 characters)";
  return `${code ?? "unknown"} ${String(message).replace(/\S+@\S+/g, "[email]").replace(/\s+/g, " ").slice(0, 80).trim()}${shape}`;
}

/** Needs Cloudflare's nodejs_compat flag. */
export async function sendMail(gmail: Gmail, mail: Mail, connect: typeof nodemailer.createTransport = nodemailer.createTransport): Promise<void> {
  let failure: unknown;
  for (const route of routes) {
    try {
      const transport = connect({ host: "smtp.gmail.com", ...route, auth: gmail, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 8000, disableFileAccess: true, disableUrlAccess: true });
      await transport.sendMail({ from: { name: site.name, address: gmail.user }, ...mail });
      return;
    } catch (e) {
      failure = e;
      console.error(`[mail] port ${route.port} failed:`, mailFailure(e, gmail));
      if ((e as { code?: string }).code === "EAUTH") break; // a refused password will be refused again
    }
  }
  throw failure;
}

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
