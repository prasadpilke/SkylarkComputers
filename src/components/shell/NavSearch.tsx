"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { batchSchedule, courses } from "@/data/courses";
import { AnimatePresence, motion, pop } from "../ui/MotionPrimitives";

const row = "block rounded-lg px-3 py-2 hover:bg-slate-100 focus-visible:bg-slate-100";
const head = "px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-widest text-slate-500";

/** Finds courses, and the batch timings of each, as you type. `inline` pushes content down (mobile drawer). */
export function NavSearch({ onNavigate, inline, className = "" }: { onNavigate?: () => void; inline?: boolean; className?: string }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const outside = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  const q = query.trim().toLowerCase();
  const found = q ? courses.filter((c) => [c.title, c.covers, ...c.toolsAndIDEs].join(" ").toLowerCase().includes(q)).slice(0, 5) : [];
  // "weekend" or "evening" lists that batch across courses; a course name lists that course's timings.
  const named = q ? batchSchedule.filter((b) => `${b.batch} ${b.days} batch`.toLowerCase().includes(q)) : [];
  const batches = named.length
    ? named.flatMap((b) => courses.slice(0, 5).map((c) => ({ c, b }))).slice(0, 5)
    : found.slice(0, 3).map((c) => ({ c, b: batchSchedule[0] }));
  const done = () => {
    setOpen(false);
    setQuery("");
    onNavigate?.();
  };

  return (
    <div ref={box} className={`relative ${className}`}
      onKeyDown={(e) => { if (e.key === "Escape" && open) { e.stopPropagation(); setOpen(false); } }}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <Search aria-hidden size={16} className="pointer-events-none absolute left-3 top-[22px] -translate-y-1/2 text-slate-500" />
      <input type="search" aria-label="Search courses or batches" aria-controls={id} placeholder="Search courses or batches..." value={query}
        onChange={(e) => { setQuery(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
        className="h-11 w-full rounded-full border border-[#0A1628]/20 bg-white/90 pl-9 pr-3 text-[15px] text-[#0A1628] placeholder:text-slate-500 focus:border-[#B88928] focus:ring-2 focus:ring-[#C89B3C]/40" />
      <div id={id}>
        <AnimatePresence>
          {open && q && (
            <motion.div {...pop} className={`scroll-thin mt-2 max-h-[min(26rem,60dvh)] overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 text-[#0A1628] shadow-2xl ${inline ? "" : "absolute right-0 top-full z-10 w-80"}`}>
              {!found.length && !batches.length && <p className="px-3 py-2 text-sm">No match. Try DSA, Java, Python or weekend.</p>}
              {found.length > 0 && (
                <>
                  <p className={head}>Courses</p>
                  <ul>{found.map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`} onClick={done} className={`${row} text-[15px] font-semibold`}>{c.title}</Link></li>)}</ul>
                </>
              )}
              {batches.length > 0 && (
                <>
                  <p className={head}>Upcoming batches</p>
                  <ul>{batches.map(({ c, b }) => (
                    <li key={c.slug + b.batch}><Link href={`/courses/${c.slug}#batches`} onClick={done} className={row}>
                      <span className="block text-sm font-semibold">{c.title}: {b.batch}</span>
                      <span className="block text-[13px] text-slate-600">{b.days}, {b.time} (indicative)</span>
                    </Link></li>
                  ))}</ul>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
