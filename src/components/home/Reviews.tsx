"use client";

import { Pause, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { studentReviews } from "@/data/home";
import { Modal } from "../ui/Modal";
import { AnimatePresence, SectionReveal } from "../ui/MotionPrimitives";

export function Reviews() {
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const review = open === null ? null : studentReviews[open];
  return (
    <section className="section" aria-labelledby="stories-title" data-paused={paused || open !== null}>
      <SectionReveal>
        <div className="wrap flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="stories-title" className="h-section ">Our Learners&apos; <span className="accent">Success Stories</span></h2>
            <p className="mt-2 text-sm"><Link href="/reviews" className="link">All reviews</Link></p>
          </div>
          <button type="button" onClick={() => setPaused((p) => !p)} className="btn btn-quiet motion-reduce:hidden">
            {paused ? <Play aria-hidden size={15} /> : <Pause aria-hidden size={15} />}{paused ? "Play stories" : "Pause stories"}
          </button>
        </div>
        <div className="marquee mt-4 overflow-hidden py-6">
          <ul className="marquee-track" style={{ "--speed": "60s" } as React.CSSProperties}>
            {[...studentReviews, ...studentReviews].map((r, i) => {
              const copy = i >= studentReviews.length;
              return (
                <li key={i} className="pr-5" aria-hidden={copy}>
                  <button type="button" tabIndex={copy ? -1 : 0} onClick={() => setOpen(i % studentReviews.length)} className="card flex h-full w-[min(19rem,80vw)] cursor-pointer flex-col p-5 text-left hover:-translate-y-1">
                    <span className="flex items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-on-primary">{r.name[0]}</span>
                      <span><span className="block font-semibold text-ink">{r.name}</span><span className="block text-xs text-muted">{r.course}</span></span>
                    </span>
                    <span className="mt-3 flex items-center justify-between gap-2">
                      <span role="img" aria-label="5 out of 5 stars" className="text-accent">★★★★★</span>
                      {r.sample && <span className="border border-dashed border-field px-1.5 font-mono text-[10px] uppercase text-muted">Sample review</span>}
                    </span>
                    <span className="mt-2 line-clamp-3 text-sm leading-6">{r.text}</span>
                    <span className="mt-3 text-sm font-semibold text-accent-text">Read full review</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </SectionReveal>
      <AnimatePresence>
        {review && (
          <Modal title={review.name} onClose={() => setOpen(null)}>
            <p className="label">{review.course}{review.sample && " · Sample review"}</p>
            <p className="mt-3 leading-7">{review.text}</p>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
