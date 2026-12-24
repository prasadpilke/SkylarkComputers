"use client";

import { Pause, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { studentMessages } from "@/data/messages";
import { MessageCard } from "../sections/MessageCard";
import { Modal } from "../ui/Modal";
import { AnimatePresence, SectionReveal } from "../ui/MotionPrimitives";

export function Reviews() {
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const review = open === null ? null : studentMessages[open];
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
            {[...studentMessages, ...studentMessages].map((r, i) => {
              const copy = i >= studentMessages.length;
              return (
                <li key={i} className="pr-5" aria-hidden={copy}>
                  <button type="button" tabIndex={copy ? -1 : 0} onClick={() => setOpen(i % studentMessages.length)} className="card flex h-full w-[min(19rem,80vw)] cursor-pointer flex-col p-5 text-left hover:-translate-y-1">
                    <MessageCard m={r} clamp />
                    <span className="mt-auto pt-3 text-sm font-semibold text-accent-text">Read full message</span>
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
            <MessageCard m={review} />
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
