import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import { domainName, getCourse } from "@/data/courses";
import { site } from "@/data/site";
import type { Env } from "./env";
import type { Details, FormType } from "./schema";

type Mail = { to: string; subject: string; text: string; html: string; replyTo?: string };

export async function sendMail(env: Env, mail: Mail) {
  if (!env.gmail) {
    // Development: write to .mail/ instead of sending.
    const dir = path.join(/* turbopackIgnore: true */ process.cwd(), ".mail");
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`), JSON.stringify(mail, null, 2));
    return;
  }
  const transport = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: env.gmail, connectionTimeout: 8000, socketTimeout: 8000 });
  await transport.sendMail({ from: { name: site.name, address: env.gmail.user }, ...mail });
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const header = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 150);

const shell = (title: string, body: string) => `<!doctype html><html><body style="margin:0;background:#f1efea;font-family:Arial,sans-serif;color:#1f2740">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-top:4px solid #dbac31">
<tr><td style="padding:24px 28px 8px;font-size:13px;color:#7a5a0b">${esc(site.name)}, Nigdi, Pune</td></tr>
<tr><td style="padding:0 28px;font-size:22px;color:#0c0c30;font-weight:bold">${esc(title)}</td></tr>
<tr><td style="padding:16px 28px 28px;font-size:15px;line-height:1.6">${body}</td></tr>
</table></td></tr></table></body></html>`;

export function otpMail(to: string, code: string): Mail {
  return {
    to,
    subject: `${code} is your Skylark Computer code`,
    text: `Your code is ${code}. It works for 5 minutes. If you did not ask for it, ignore this email.`,
    html: shell("Your email code", `<p style="font-size:32px;letter-spacing:8px;font-weight:bold;color:#0c0c30;margin:0 0 12px">${code}</p><p style="margin:0">It works for 5 minutes. If you did not ask for it, ignore this email.</p>`),
  };
}

const labels: Record<FormType, string> = { registration: "Registration", enquiry: "Quick enquiry", demo: "Free demo request", mentorship: "Alumni mentorship request", syllabus: "Syllabus download" };

export function leadMail(d: Details): Mail {
  const course = getCourse(d.course);
  const rows: [string, string][] = [
    ["Form", labels[d.formType]],
    ["Name", d.name],
    ["Email: verified", d.email],
    ["Mobile: provided, confirm by call", d.mobile],
    ["Course", course ? `${course.title} (${domainName(course.domain)})` : "Not chosen"],
    ...(d.timing ? [["Preferred timing", d.timing] as [string, string]] : []),
    ...(d.mode ? [["Learning mode", d.mode] as [string, string]] : []),
    ["Message", d.message || "None"],
    ["Time (IST)", new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "medium", timeZone: "Asia/Kolkata" }).format(new Date())],
  ];
  return {
    to: site.email,
    replyTo: d.email,
    subject: header(`${labels[d.formType]}: ${d.name}`),
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: shell(labels[d.formType], `<table role="presentation" width="100%" cellpadding="6" cellspacing="0">${rows.map(([k, v]) => `<tr><td valign="top" style="border-bottom:1px solid #ddd9d0;color:#5b6173">${esc(k)}</td><td style="border-bottom:1px solid #ddd9d0">${esc(v)}</td></tr>`).join("")}</table>`),
  };
}

export function confirmationMail(d: Details): Mail {
  const line = d.formType === "syllabus" ? "Your syllabus download is ready on the website." : "We have your request and will call you on the number you gave.";
  return {
    to: d.email,
    subject: "We received your request",
    text: `Hello ${d.name},\n${line}\nCall or WhatsApp us on ${site.phone}.\n${site.address}`,
    html: shell("We received your request", `<p>Hello ${esc(d.name)},</p><p>${line}</p><p>Call or WhatsApp us on <a href="${site.phoneHref}">${site.phone}</a>.</p><p style="color:#5b6173">${esc(site.address)}</p>`),
  };
}
