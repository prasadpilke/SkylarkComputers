"use client";

import { useState } from "react";
import { messageNote, studentMessages } from "@/data/messages";
import { highlights } from "@/data/reviews";
import { site } from "@/data/site";
import { SectionTitle } from "../placements/shared";
import { Modal } from "../ui/Modal";
import { AnimatePresence, SectionReveal, StaggerItem, StaggerList } from "../ui/MotionPrimitives";
import { MessageCard } from "./MessageCard";

export function Reviews() {
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const review = open === null ? null : studentMessages[open];
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section border-t border-line" data-paused={open !== null}>
      <div className="wrap flex flex-wrap items-end justify-between gap-5">
        <SectionTitle id="reviews-title" eyebrow="Student reviews" before="What students" focus="say about us." intro={messageNote} />
        <button type="button" aria-expanded={all} onClick={() => setAll((a) => !a)} className="btn btn-primary">{all ? "Show fewer" : "Show all messages"}</button>
      </div>
      {all ? (
        <ul className="wrap panel-in mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {studentMessages.map((m) => <li key={m.name} className="card min-w-0 p-5"><MessageCard m={m} /></li>)}
        </ul>
      ) : (
        <SectionReveal>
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
      )}
      <div className="wrap mt-12">
        <SectionTitle sub before="What students" focus="highlight most." />
        <StaggerList className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => <StaggerItem key={h.title} className="card p-5"><h4 className="text-lg font-semibold">{h.title}</h4><p className="mt-2 text-sm">{h.text}</p></StaggerItem>)}
        </StaggerList>
        <a className="link mt-6 inline-block text-sm" href={site.googleReviewUrl || site.googleSearch} target="_blank" rel="noopener noreferrer">{site.googleReviewUrl ? "Leave a Google review" : "Find us on Google"}</a>
      </div>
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
