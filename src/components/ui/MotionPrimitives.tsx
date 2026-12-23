"use client";

import { animate, AnimatePresence, motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { useEffect, useRef } from "react";

export { AnimatePresence, motion };
export const ease = [0.22, 1, 0.36, 1] as const;

export const pop = { initial: { opacity: 0, y: 10, scale: 0.97 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 6, scale: 0.98 }, transition: { duration: 0.2, ease } };

// "some" so that sections taller than a small phone still reveal.
const viewport = { once: true, amount: "some", margin: "-30px 0px" } as const;
const reveal = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport, transition: { duration: 0.42, ease } };

export function SectionReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.div className={className} {...reveal}>{children}</motion.div>;
}

const list: Variants = { hidden: {}, shown: { transition: { staggerChildren: 0.06 } } };
const item: Variants = { hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0, transition: { duration: 0.42, ease } } };

export function StaggerList({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.ul className={className} variants={list} initial="hidden" whileInView="shown" viewport={viewport}>{children}</motion.ul>;
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return <motion.li className={className} variants={item}>{children}</motion.li>;
}

/** Server-renders the final number, then counts up from 1 the first time it is seen. */
export function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen || reduced) return;
    const controls = animate(1, value, { duration: 1.4, ease, onUpdate: (n) => { if (ref.current) ref.current.textContent = Math.round(n).toLocaleString("en-US") + suffix; } });
    return () => controls.stop();
  }, [seen, reduced, value, suffix]);
  return <span ref={ref} className="tabular-nums">{value.toLocaleString("en-US") + suffix}</span>;
}
