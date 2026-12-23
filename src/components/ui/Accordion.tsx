"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { AnimatePresence, ease, motion } from "./MotionPrimitives";

export function Accordion({ items, defaultOpen = -1 }: { items: { title: React.ReactNode; body: React.ReactNode }[]; defaultOpen?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <div key={i}>
          <h3>
            <button type="button" id={`${id}-b${i}`} aria-expanded={open === i} aria-controls={`${id}-p${i}`} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-base font-semibold">
              <span className="min-w-0">{item.title}</span>
              <ChevronDown aria-hidden size={18} className={`shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`} />
            </button>
          </h3>
          <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`}>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2, ease }} className="max-w-2xl pb-5 text-sm leading-7">{item.body}</motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ))}
    </div>
  );
}
