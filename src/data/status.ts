export type Status = "verified" | "pending";
export type Claim<T> = T & { status: Status };

/** Pending items are shown (labelled) in development and never in production. */
export const SHOW_PENDING = process.env.NODE_ENV !== "production";
export const visible = <T extends { status: Status }>(items: T[]): T[] =>
  items.filter((i) => i.status === "verified" || SHOW_PENDING);
