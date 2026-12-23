"use client";

import { useState } from "react";
import { roadmap } from "@/data/home";
import { AnimatePresence, motion, pop, SectionReveal } from "../ui/MotionPrimitives";

// Node positions inside a 1000 x 220 box; the curve runs through them.
const points = roadmap.map((_, i) => ({ x: 80 + i * 168, y: i % 2 ? 62 : 158 }));
const curve = points.reduce((d, p, i) => {
  if (!i) return `M ${p.x} ${p.y}`;
  const prev = points[i - 1];
  return `${d} C ${prev.x + 84} ${prev.y}, ${p.x - 84} ${p.y}, ${p.x} ${p.y}`;
}, "");
const draw = { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true, amount: 0.5 }, transition: { duration: 1.6, ease: "easeInOut" as const } };
const number = (i: number) => String(i + 1).padStart(2, "0");

export function LearningRoadmap() {
  const [active, setActive] = useState(0);

  const node = (i: number) => (
    <button type="button" aria-pressed={active === i} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)} onFocus={() => setActive(i)} className="group flex cursor-pointer items-center gap-4 text-left lg:flex-col lg:gap-2 lg:text-center">
      <span className={`flex size-14 shrink-0 items-center justify-center rounded-full border-2 font-mono text-sm font-bold transition-colors ${active === i ? "border-accent bg-primary text-on-primary" : "border-accent bg-card text-ink"}`}>{number(i)}</span>
      <span className="text-sm font-semibold text-ink lg:absolute lg:top-full lg:mt-2 lg:w-36">{roadmap[i].title}</span>
    </button>
  );

  return (
    <section className="section border-y border-line bg-card">
      <div className="wrap">
        <SectionReveal className="text-center">
          <p className="label">Learning curve</p>
          <h2 className="h-section mt-2">From first loop to <span className="accent">first interview</span></h2>
        </SectionReveal>

        <ol className="relative mx-auto mt-10 hidden aspect-[1000/220] max-w-6xl lg:block">
          <svg aria-hidden viewBox="0 0 1000 220" className="absolute inset-0 size-full text-accent" fill="none">
            <motion.path d={curve} stroke="currentColor" strokeWidth="3" {...draw} />
          </svg>
          {points.map((p, i) => (
            <li key={i} className="absolute -translate-x-1/2 -translate-y-7" style={{ left: `${p.x / 10}%`, top: `${(p.y / 220) * 100}%` }}>{node(i)}</li>
          ))}
        </ol>

        <ol className="relative mt-8 grid gap-6 lg:hidden">
          <svg aria-hidden viewBox="0 0 4 100" preserveAspectRatio="none" className="absolute bottom-7 left-[26px] top-7 h-[calc(100%-3.5rem)] w-1 text-accent">
            <motion.path d="M 2 0 L 2 100" stroke="currentColor" strokeWidth="3" {...draw} />
          </svg>
          {roadmap.map((r, i) => <li key={r.title} className="relative">{node(i)}</li>)}
        </ol>

        <div className="mx-auto mt-10 min-h-28 max-w-2xl border-l-2 border-accent bg-band px-5 py-4 lg:mt-16">
          <AnimatePresence mode="wait">
            <motion.div key={active} {...pop} role="status">
              <p className="font-display text-lg font-semibold text-ink">{number(active)} · {roadmap[active].title}</p>
              <p className="mt-1 text-sm leading-7">{roadmap[active].text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
