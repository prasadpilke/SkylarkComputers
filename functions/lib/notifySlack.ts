import type { FormType } from "../../src/lib/schema";

export type SlackLead = {
  formType: FormType;
  name: string;
  phone: string;
  email: string;
  course?: string;
  batchPreference?: string;
  learningMode?: string;
  message?: string;
  pageSource?: string;
};

const labels: Record<FormType, string> = { callback: "Callback", registration: "Registration", syllabus: "Syllabus", demo: "Demo" };

/** Slack reads only these three characters as markup; escaping them also stops <!channel> and hidden links. */
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const mrkdwn = (text: string) => ({ type: "mrkdwn", text });

/** For example "25 Dec 2026, 12:30 PM IST". */
export function istTime(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value;
  return `${get("day")} ${get("month")} ${get("year")}, ${get("hour")}:${get("minute")} ${get("dayPeriod")} IST`;
}

export function buildSlackMessage(lead: SlackLead, now = new Date()) {
  const field = (label: string, value: string) => mrkdwn(`*${label}:*\n${esc(value)}`);
  const hello = `Hello ${lead.name}, thank you for contacting Skylark Computer regarding ${lead.course || "our IT courses"}. How can we help you today?`;
  return {
    text: esc(`New Skylark Enquiry: ${lead.name} (${lead.course || lead.formType}) | ${lead.phone}`),
    blocks: [
      { type: "header", text: { type: "plain_text", text: "New Verified Skylark Enquiry" } },
      { type: "context", elements: [mrkdwn([labels[lead.formType], esc(lead.pageSource || "Website"), istTime(now)].join("  |  "))] },
      {
        type: "section",
        fields: [
          field("Student Name", lead.name),
          field("Mobile (not verified)", lead.phone),
          field("Course", lead.course || "Not chosen"),
          field("Email (verified)", lead.email),
          ...(lead.batchPreference ? [field("Batch Preference", lead.batchPreference)] : []),
          ...(lead.learningMode ? [field("Learning Mode", lead.learningMode)] : []),
        ],
      },
      // Slack allows 3000 characters in a section.
      ...(lead.message ? [{ type: "section", text: mrkdwn(`*Message:*\n${esc(lead.message).slice(0, 2900)}`) }] : []),
      {
        type: "actions",
        elements: [{
          type: "button",
          style: "primary",
          text: { type: "plain_text", text: "WhatsApp Student" },
          url: `https://wa.me/${lead.phone.replace(/\D/g, "")}?text=${encodeURIComponent(hello)}`,
        }],
      },
    ],
  };
}

/** Never throws. Returns null when Slack accepted the message, or the reason it did not. */
export async function notifySlack(webhookUrl: string | undefined, lead: SlackLead): Promise<string | null> {
  if (!webhookUrl) {
    console.error("[slack] SLACK_WEBHOOK_URL is not set");
    return "SLACK_WEBHOOK_URL is not set";
  }
  let reason: string;
  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildSlackMessage(lead)),
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) return null;
    reason = `${response.status} ${await response.text().catch(() => "")}`.trim();
  } catch (e) {
    reason = e instanceof Error ? e.message : "request failed";
  }
  reason = reason.replaceAll(webhookUrl, "[webhook]").slice(0, 300); // the address is a secret
  console.error("[slack] not sent:", reason);
  return reason;
}
