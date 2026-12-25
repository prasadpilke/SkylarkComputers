import { LogLevel, WorkerMailer } from "worker-mailer";
import { site } from "../src/data/site";
import type { Send } from "./mail";

/**
 * One email through Gmail, over Cloudflare's own sockets. It runs only inside Cloudflare's runtime, so only functions/ imports it.
 * It has to connect by name. Nodemailer looks up the IP address first, which works in local Wrangler but not on Cloudflare's servers.
 */
export const deliver: Send = (gmail, mail) =>
  WorkerMailer.send(
    // Its own logs can quote a student's address, so they are off.
    { host: "smtp.gmail.com", port: 465, secure: true, credentials: { username: gmail.user, password: gmail.pass }, authType: "plain", socketTimeoutMs: 8000, responseTimeoutMs: 8000, logLevel: LogLevel.NONE },
    { from: { name: site.name, email: gmail.user }, ...mail },
  );
