import { WorkerMailer } from "worker-mailer";
import { site } from "../src/data/site";
import type { Send } from "./mail";

/** Gmail over implicit TLS. Works only inside Cloudflare's runtime, so only functions/ imports this. */
export const send: Send = async (gmail, mail) => {
  await WorkerMailer.send(
    { host: "smtp.gmail.com", port: 465, secure: true, credentials: { username: gmail.user, password: gmail.pass }, authType: "plain", socketTimeoutMs: 8000, responseTimeoutMs: 8000 },
    { from: { name: site.name, email: gmail.user }, to: mail.to, reply: mail.replyTo, subject: mail.subject, text: mail.text, html: mail.html },
  );
};
