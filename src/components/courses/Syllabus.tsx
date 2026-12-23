"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { AnimatePresence, ease, motion } from "../ui/MotionPrimitives";

export function Syllabus({ modules }: { modules: { title: string; topics: string[] }[] }) {
  const [open, setOpen] = useState<number[]>([0]);
  const id = useId();
  const all = open.length === modules.length;
  return (
    <div>
      <button type="button" className="btn btn-quiet mb-4" onClick={() => setOpen(all ? [] : modules.map((_, i) => i))}>{all ? "Collapse All" : "Expand All"}</button>
      <div className="divide-y divide-line border-y border-line">
        {modules.map((m, i) => {
          const isOpen = open.includes(i);
          return (
            <div key={m.title}>
              <h3>
                <button type="button" id={`${id}-b${i}`} aria-expanded={isOpen} aria-controls={`${id}-p${i}`} onClick={() => setOpen(isOpen ? open.filter((n) => n !== i) : [...open, i])} className="flex w-full cursor-pointer items-center gap-4 py-4 text-left text-base font-semibold">
                  <span className="shrink-0 font-mono text-xs text-accent-text">MOD-{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">{m.title}</span>
                  <ChevronDown aria-hidden size={18} className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                </button>
              </h3>
              <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`}>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease }} className="pb-5 text-sm">
                      <ul className="list-disc pl-5">{m.topics.map((t) => <li key={t}>{t}</li>)}</ul>
                      <p className="mt-2 text-muted">Lab focus: you code {m.topics[0].toLowerCase()} and {m.topics[m.topics.length - 1].toLowerCase()} yourself, then a trainer reviews it.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
