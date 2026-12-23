import { Redis } from "@upstash/redis";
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

function upstashStore(redis: Redis): Store {
  return {
    async incr(key, ttl) {
      const [count, , remaining] = await redis.multi().incr(key).expire(key, ttl, "NX").ttl(key).exec<[number, number, number]>();
      return { count, ttl: Math.max(1, remaining) };
    },
    async decr(key) {
      await redis.decr(key);
    },
    async claim(key, ttl) {
      return (await redis.set(key, 1, { nx: true, ex: ttl })) === "OK";
    },
    async release(key) {
      await redis.del(key);
    },
    async ttl(key) {
      return Math.max(0, await redis.ttl(key));
    },
  };
}

export const getStore = (env: Env): Store => (env.redis ? upstashStore(new Redis(env.redis)) : memoryStore);
