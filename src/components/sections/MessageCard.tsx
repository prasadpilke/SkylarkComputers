import type { StudentMessage } from "@/data/messages";
import { Avatar } from "../placements/shared";

/** One student message with Ma'am's reply underneath. */
export function MessageCard({ m, clamp = false }: { m: StudentMessage; clamp?: boolean }) {
  // `block` would switch the clamp off, so it is one or the other.
  return (
    <>
      <span className="flex items-center gap-3">
        <Avatar name={m.name} size="size-11 text-sm" />
        <span className="min-w-0">
          <span className="block font-semibold text-ink">{m.name}</span>
          {m.tag && <span className="block text-[13px] text-accent-text">{m.tag}</span>}
        </span>
      </span>
      <span className={`mt-3 text-sm leading-6 ${clamp ? "line-clamp-4" : "block"}`}>{m.message}</span>
      {m.translated && <span className="mt-1 block text-xs text-muted">Translated from Marathi</span>}
      {m.reply && (
        <span className="mt-4 block border-l-2 border-accent bg-card-hover px-3 py-2">
          <span className="block text-xs font-semibold text-ink">Reply from Madhavi Ma&apos;am</span>
          <span className={`mt-1 text-sm leading-6 ${clamp ? "line-clamp-2" : "block"}`}>{m.reply}</span>
        </span>
      )}
    </>
  );
}
