"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { tracks } from "@/data/internships";
import { AnimatePresence, ease, motion } from "../ui/MotionPrimitives";

export function InternTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const d = tracks[active];
  const move = (i: number) => {
    const next = (i + tracks.length) % tracks.length;
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="mt-8">
      <div role="tablist" aria-label="Internship domains" className="flex flex-wrap gap-2" onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(active + 1);
        if (e.key === "ArrowLeft") move(active - 1);
        if (e.key === "Home") move(0);
        if (e.key === "End") move(-1);
      }}>
        {tracks.map((x, i) => (
          <button key={x.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`tab-${x.id}`} aria-selected={i === active} aria-controls="intern-panel" tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)} className={`min-h-11 cursor-pointer rounded-md border px-4 py-2 text-sm font-semibold ${i === active ? "border-accent bg-card-hover text-accent-text" : "border-line bg-card text-body hover:border-accent/60"}`}>{x.tab}</button>
        ))}
      </div>
      <div role="tabpanel" id="intern-panel" aria-labelledby={`tab-${d.id}`} tabIndex={0} className="mt-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={d.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2, ease }} className="grid gap-8 rounded-lg border border-line bg-card p-5 md:grid-cols-2 md:p-7">
            <div className="min-w-0">
              <p className="label">Real project brief</p>
              <p className="mt-2 text-lg text-ink">{d.brief}</p>
              <dl className="mt-5 divide-y divide-line border-y border-line text-sm">
                <div className="py-3"><dt className="font-semibold text-muted">Tech stack</dt><dd className="font-mono text-ink">{d.stack}</dd></div>
                <div className="py-3"><dt className="font-semibold text-muted">Git and pull request workflow</dt><dd>{d.git}</dd></div>
              </dl>
              <Link href={`/courses/${d.slug}`} className="btn btn-quiet mt-5">View the matching course <ArrowRight aria-hidden size={15} /></Link>
            </div>
            <div className="min-w-0">
              <p className="label">Weekly deliverables</p>
              <ol className="mt-3 divide-y divide-line border-y border-line">
                {d.weeks.map((w, i) => <li key={w} className="flex gap-4 py-4 text-sm text-ink"><span className="font-mono text-accent-text">Week {i + 1}</span>{w}</li>)}
              </ol>
              <p className="mt-3 text-[13px] text-muted">A four week outline. Longer internships split each step over two weeks.</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
