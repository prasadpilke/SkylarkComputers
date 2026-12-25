// Supabase over its REST API, with the service role key. See supabase/migrations.
export type Supabase = { url: string; key: string };

async function call<T>(db: Supabase, path: string, method: "POST" | "PATCH", body: object, prefer?: string): Promise<T> {
  const res = await fetch(`${db.url.replace(/\/$/, "")}/rest/v1/${path}`, {
    method,
    headers: { apikey: db.key, Authorization: `Bearer ${db.key}`, "Content-Type": "application/json", ...(prefer ? { Prefer: prefer } : {}) },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(5000),
  });
  const text = await res.text();
  if (!res.ok) {
    // The error code explains the failure; the message can quote the visitor's details, so it is left out.
    const code = text.match(/"code"\s*:\s*"(\w+)"/)?.[1] ?? "no code";
    throw new Error(`Supabase ${path.split("?")[0]} failed with ${res.status} (${code})`);
  }
  return (text ? JSON.parse(text) : null) as T;
}

/** Short-lived counters. `incr` starts again after `ttl` seconds; `claim` is true only for the first caller. */
export const counters = (db: Supabase) => ({
  incr: async (key: string, ttl: number) => (await call<{ count: number; ttl: number }[]>(db, "rpc/rate_incr", "POST", { p_key: key, p_ttl: ttl }))[0],
  claim: (key: string, ttl: number) => call<boolean>(db, "rpc/rate_claim", "POST", { p_key: key, p_ttl: ttl }),
  release: (key: string) => call<null>(db, "rpc/rate_release", "POST", { p_key: key }),
  ttl: (key: string) => call<number>(db, "rpc/rate_ttl", "POST", { p_key: key }),
});

export type Enquiry = {
  form_type: string;
  name: string;
  phone: string;
  email: string;
  course?: string;
  batch_preference?: string;
  learning_mode?: string;
  message?: string;
  page_source?: string;
};

/** One row per email address. A later form updates it; anything left empty keeps its earlier value. */
export async function saveEnquiry(db: Supabase, enquiry: Enquiry): Promise<string> {
  const row = { ...enquiry, updated_at: new Date().toISOString() };
  const [saved] = await call<{ id: string }[]>(db, "enquiries?on_conflict=email&select=id", "POST", row, "resolution=merge-duplicates,return=representation");
  return saved.id;
}

export const recordSlack = (db: Supabase, id: string, error: string | null) =>
  call<null>(db, `enquiries?id=eq.${encodeURIComponent(id)}`, "PATCH", { slack_notified: !error, slack_error: error }, "return=minimal");

export const addSyllabus = (db: Supabase, email: string, course: string) => call<null>(db, "rpc/add_syllabus", "POST", { p_email: email, p_course: course });
