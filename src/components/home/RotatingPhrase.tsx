"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { AnimatePresence, ease, motion } from "../ui/MotionPrimitives";

/** Every phrase is laid out invisibly in the same grid cell, so the box keeps the largest size and nothing below moves. */
export function RotatingPhrase({ phrases }: { phrases: string[] }) {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setI((n) => (n + 1) % phrases.length), 3200);
    return () => window.clearInterval(timer);
  }, [reduced, phrases.length]);
  return (
    <>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden className="grid overflow-hidden pb-2 pr-2 max-sm:text-[0.8em] font-serif font-semibold italic tracking-normal text-champagne">
        {phrases.map((p) => <span key={p} className="invisible col-start-1 row-start-1">{p}</span>)}
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={phrases[i]} className="col-start-1 row-start-1" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.42, ease }}>{phrases[i]}</motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}
