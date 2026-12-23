"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { domains, type DomainId } from "@/data/courses";
import { reviewWall } from "@/data/reviews";
import { Avatar, SampleChip } from "../placements/shared";
import { Modal } from "../ui/Modal";
import { AnimatePresence, motion, pop } from "../ui/MotionPrimitives";

const tabs: { id: DomainId | "all"; name: string }[] = [{ id: "all", name: "All courses" }, ...domains];

export function ReviewWall() {
  const [tab, setTab] = useState<DomainId | "all">("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<number | null>(null);
  const q = query.trim().toLowerCase();
  const shown = reviewWall.filter((r) => (tab === "all" || r.domain === tab) && (!q || `${r.name} ${r.course} ${r.text}`.toLowerCase().includes(q)));
  const review = open === null ? null : reviewWall[open];
  return (
    <div>
      <div role="group" aria-label="Filter reviews by domain" className="flex flex-wrap gap-2">
        {tabs.map((t) => <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)} className={`min-h-11 cursor-pointer rounded-md border px-3.5 text-sm font-semibold ${tab === t.id ? "border-accent bg-card-hover text-accent-text" : "border-line bg-card hover:border-accent/60"}`}>{t.name}</button>)}
      </div>
      <label className="relative mt-4 block max-w-md">
        <span className="sr-only">Search reviews</span>
        <Search aria-hidden size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, course or word" className="field !pl-11" />
      </label>
      <p role="status" className="mt-4 text-sm text-muted">{shown.length} sample reviews</p>
      <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((r) => (
            <motion.li key={r.name} layout {...pop} className="min-w-0">
              <button type="button" onClick={() => setOpen(reviewWall.indexOf(r))} className="card flex h-full w-full cursor-pointer flex-col p-5 text-left">
                <span className="flex items-center gap-3"><Avatar name={r.name} size="size-11 text-sm" /><span className="min-w-0"><span className="block font-semibold text-ink">{r.name}</span><span className="block text-[13px] text-muted">{r.course}</span></span></span>
                <span className="mt-3"><SampleChip text="Sample review" /></span>
                <span lang={r.lang} className="mt-3 line-clamp-4 text-sm">{r.text}</span>
                <span className="mt-auto pt-3 text-sm font-semibold text-accent-text">Read full review</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {!shown.length && <p className="mt-4 border border-dashed border-field p-6 text-sm">No review matches. Clear the search or choose another domain.</p>}
      <AnimatePresence>
        {review && (
          <Modal title={review.name} onClose={() => setOpen(null)}>
            <p className="label">{review.course}</p>
            <p lang={review.lang} className="mt-3">{review.text}</p>
            <p className="mt-4"><SampleChip text="Sample review" /></p>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}
