import type { Env } from "./env";

export type Store = {
  incr(key: string, ttl: number): Promise<{ count: number; ttl: number }>;
  decr(key: string): Promise<void>;
  claim(key: string, ttl: number): Promise<boolean>;
  release(key: string): Promise<void>;
  ttl(key: string): Promise<number>;
};

// Local development only.
const globalStore = globalThis as unknown as { skyMemory?: Map<string, { n: number; exp: number }> };
const memory = (globalStore.skyMemory ??= new Map());
const live = (key: string) => {
  const v = memory.get(key);
  if (v && v.exp > Date.now()) return v;
  memory.delete(key);
  return undefined;
};
const left = (exp: number) => Math.max(1, Math.ceil((exp - Date.now()) / 1000));

const memoryStore: Store = {
  async incr(key, ttl) {
    const v = live(key) ?? { n: 0, exp: Date.now() + ttl * 1000 };
    v.n += 1;
    memory.set(key, v);
    return { count: v.n, ttl: left(v.exp) };
  },
  async decr(key) {
    const v = live(key);
    if (v) v.n -= 1;
  },
  async claim(key, ttl) {
    if (live(key)) return false;
    memory.set(key, { n: 1, exp: Date.now() + ttl * 1000 });
    return true;
  },
  async release(key) {
    memory.delete(key);
  },
  async ttl(key) {
    const v = live(key);
    return v ? left(v.exp) : 0;
  },
};

/** Calls the SQL functions in supabase/migrations over Supabase's REST API. */
function supabaseStore({ url, key }: { url: string; key: string }): Store {
  async function rpc<T>(name: string, args: object): Promise<T> {
    const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/${name}`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(args),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`Supabase ${name} failed with ${res.status}`);
    const text = await res.text();
    return (text ? JSON.parse(text) : null) as T;
  }
  return {
    async incr(k, ttl) {
      const [row] = await rpc<{ count: number; ttl: number }[]>("rate_incr", { p_key: k, p_ttl: ttl });
      return row;
    },
    async decr(k) {
      await rpc("rate_decr", { p_key: k });
    },
    claim: (k, ttl) => rpc<boolean>("rate_claim", { p_key: k, p_ttl: ttl }),
    async release(k) {
      await rpc("rate_release", { p_key: k });
    },
    ttl: (k) => rpc<number>("rate_ttl", { p_key: k }),
  };
}

export const getStore = (env: Env): Store => (env.supabase ? supabaseStore(env.supabase) : memoryStore);
