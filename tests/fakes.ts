import type { Mail, Send } from "../server/mail";

// Stands in for Supabase, Slack and Gmail. `fetch` is replaced, so nothing can leave the machine.
export const SLACK = "https://hooks.slack.example/services/secret-path";
export const ENV = {
  GMAIL_USER: "sender@example.com", GMAIL_APP_PASSWORD: "test only pass", OTP_SECRET: "test-only-signing-secret",
  SUPABASE_URL: "https://db.example", SUPABASE_SERVICE_ROLE_KEY: "test-key", SLACK_WEBHOOK_URL: SLACK,
};

type Row = Record<string, unknown> & { id: string; syllabi: string[] };
const real = { fetch: globalThis.fetch, error: console.error, warn: console.warn };

export function fakeServices() {
  const counters = new Map<string, { n: number; exp: number }>();
  const live = (key: string) => {
    const c = counters.get(key);
    return c && c.exp > Date.now() ? c : undefined;
  };
  const left = (exp: number) => Math.ceil((exp - Date.now()) / 1000);

  const fake = {
    rows: new Map<string, Row>(),
    slack: [] as { text: string; blocks: object[] }[],
    mails: [] as Mail[],
    logs: [] as string[],
    counters,
    slackReply: () => new Response("ok"),
    saveFails: false,
    mailFails: false,
    send: (async (_gmail, mail) => {
      if (fake.mailFails) throw new Error(`connection lost for ${mail.to}`);
      fake.mails.push(mail);
    }) as Send,
    codeFor: (email: string) => fake.mails.filter((m) => m.to === email).at(-1)!.text.match(/\d{6}/)![0],
    row: (email: string) => fake.rows.get(email)!,
    restore() {
      globalThis.fetch = real.fetch;
      console.error = real.error;
      console.warn = real.warn;
    },
  };

  const rpc: Record<string, (b: Record<string, string>) => unknown> = {
    rate_incr({ p_key, p_ttl }) {
      const c = live(p_key) ?? { n: 0, exp: Date.now() + Number(p_ttl) * 1000 };
      c.n += 1;
      counters.set(p_key, c);
      return [{ count: c.n, ttl: left(c.exp) }];
    },
    rate_claim({ p_key, p_ttl }) {
      if (live(p_key)) return false;
      counters.set(p_key, { n: 1, exp: Date.now() + Number(p_ttl) * 1000 });
      return true;
    },
    rate_release: ({ p_key }) => void counters.delete(p_key),
    rate_ttl: ({ p_key }) => (live(p_key) ? left(live(p_key)!.exp) : 0),
    add_syllabus({ p_email, p_course }) {
      const row = fake.rows.get(p_email);
      if (row && !row.syllabi.includes(p_course)) row.syllabi.push(p_course);
    },
  };

  console.error = console.warn = (...a: unknown[]) => void fake.logs.push(a.join(" "));
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    const body = JSON.parse(String(init?.body ?? "{}"));
    if (url === SLACK) {
      fake.slack.push(body);
      return fake.slackReply();
    }
    const base = `${ENV.SUPABASE_URL}/rest/v1/`;
    if (!url.startsWith(base)) throw new Error("unexpected address");
    const path = url.slice(base.length);
    if (path.startsWith("rpc/")) {
      const result = rpc[path.slice(4)](body);
      return result === undefined ? new Response(null, { status: 204 }) : Response.json(result);
    }
    if (path === "enquiries?on_conflict=email&select=id") {
      if (fake.saveFails) return Response.json({ code: "23502", details: `${body.name}, ${body.email}` }, { status: 400 });
      const old = fake.rows.get(body.email);
      const row: Row = { ...(old ?? { id: crypto.randomUUID(), syllabi: [] }), ...body };
      fake.rows.set(body.email, row);
      return Response.json([{ id: row.id }], { status: old ? 200 : 201 });
    }
    const row = [...fake.rows.values()].find((r) => path === `enquiries?id=eq.${r.id}`);
    if (!row || init?.method !== "PATCH") throw new Error("unexpected request");
    Object.assign(row, body);
    return new Response(null, { status: 204 });
  };
  return fake;
}
export type Fake = ReturnType<typeof fakeServices>;
