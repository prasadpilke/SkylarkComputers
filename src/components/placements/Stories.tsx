"use client";

import { ArrowRight, Check, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getCourse } from "@/data/courses";
import { stories } from "@/data/placements";
import { Modal } from "../ui/Modal";
import { AnimatePresence, SectionReveal } from "../ui/MotionPrimitives";
import { SampleChip, SectionTitle } from "./shared";

export function Stories() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section border-t border-line">
      <div className="wrap">
        <SectionTitle eyebrow="Placement stories" before="Real students." focus="Real offers." intro="Video interviews are not recorded yet. The three journeys below are samples of what will appear here." />
        <div className="mt-10 grid gap-8">
          {stories.map((s, i) => (
            <SectionReveal key={s.title}>
              <article className="grid items-center gap-6 rounded-xl border border-line bg-card p-4 sm:p-6 lg:grid-cols-2">
                <button type="button" onClick={() => setOpen(i)} aria-label={`Play story ${i + 1}: ${s.title}`} className={`group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-lg ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={s.photo} alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
                  <span className="absolute inset-0 bg-abyss/30 group-hover:bg-abyss/15" />
                  <span className="absolute left-3 top-3 rounded-sm bg-abyss px-2 py-1 font-mono text-xs text-champagne">STORY 0{i + 1}</span>
                  <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-champagne text-abyss"><Play aria-hidden size={26} fill="currentColor" /></span>
                </button>
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2"><SampleChip text="Sample story" /><span className="label">{getCourse(s.course)?.title}</span></p>
                  <h3 className="h-card mt-3">{s.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-accent-text">Sample placement at {s.company}</p>
                  <p className="mt-3">{s.summary}</p>
                  <ul className="mt-4 grid gap-1 text-sm">{s.points.map((p) => <li key={p} className="flex items-center gap-2"><Check aria-hidden size={16} className="shrink-0 text-accent-text" />{p}</li>)}</ul>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <button type="button" className="btn btn-primary" onClick={() => setOpen(i)}>Watch the story</button>
                    <Link href={`/courses/${s.course}`} className="link inline-flex items-center gap-1 text-sm">See the course <ArrowRight aria-hidden size={15} /></Link>
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {open !== null && (
          <Modal wide title={stories[open].title} onClose={() => setOpen(null)}>
            <p>This video has not been recorded yet. {stories[open].summary}</p>
            <p className="mt-3"><SampleChip text="Sample story" /></p>
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
