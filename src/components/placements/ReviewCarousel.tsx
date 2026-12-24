"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { studentMessages as reviews } from "@/data/messages";
import { site } from "@/data/site";
import { AnimatePresence, motion, pop } from "../ui/MotionPrimitives";
import { MessageCard } from "../sections/MessageCard";
import { Avatar, SectionTitle } from "./shared";

export function ReviewCarousel() {
  const [at, setAt] = useState(0);
  const pair = [reviews[at], reviews[(at + 1) % reviews.length]];
  const move = (by: number) => setAt((a) => (a + by + reviews.length) % reviews.length);
  return (
    <section className="section border-t border-line">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div className="min-w-0">
          <SectionTitle eyebrow="Student reviews" before="Don't take" focus="our" after=" word for it." />
          <div aria-hidden className="mt-6 flex -space-x-3">{reviews.slice(0, 5).map((r) => <Avatar key={r.name} name={r.name} size="size-12 text-sm" />)}</div>
          <dl className="mt-6 grid grid-cols-2 gap-3">
            {["Google Reviews", "Student Feedback"].map((label) => (
              <div key={label} className="flex flex-col-reverse rounded-xl border border-line bg-card p-4">
                <dt className="text-sm">{label}</dt>
                <dd className="font-display text-3xl font-bold text-ink">{site.googleRating} <span aria-hidden className="text-base text-accent">★</span></dd>
              </div>
            ))}
          </dl>
          <Link href="/reviews" className="link mt-6 inline-block">Read more success stories →</Link>
        </div>
        <div className="min-w-0 self-center">
          <div aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul key={at} {...pop} className="grid gap-4 md:grid-cols-2">
                {pair.map((r) => (
                  <li key={r.name} className="flex flex-col rounded-xl border border-line bg-card p-5">
                    <MessageCard m={r} />
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
          <div className="mt-5 flex justify-center gap-3">
            <button type="button" aria-label="Previous reviews" onClick={() => move(-2)} className="btn btn-quiet !px-3"><ChevronLeft aria-hidden size={20} /></button>
            <button type="button" aria-label="Next reviews" onClick={() => move(2)} className="btn btn-quiet !px-3"><ChevronRight aria-hidden size={20} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
