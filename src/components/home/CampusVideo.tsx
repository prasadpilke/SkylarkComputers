"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/data/site";
import { FormButton } from "../forms/FormButton";
import { Modal } from "../ui/Modal";
import { AnimatePresence, SectionReveal } from "../ui/MotionPrimitives";

const points = [
  ["Practical dry runs", "You trace your code line by line before you run it."],
  ["Personal attention", "A trainer reads your code with you and points at the line that matters."],
  ["Placement readiness", "Mock interviews and project talks until you can answer without notes."],
];

export function CampusVideo() {
  const [open, setOpen] = useState(false);
  return (
    <section className="section border-y border-line bg-band">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2">
        <SectionReveal className="min-w-0">
          <h2 className="h-section ">Why Students Choose Skylark Computer in Nigdi</h2>
          <dl className="mt-6 border-t border-line">
            {points.map(([title, text]) => (
              <div key={title} className="border-b border-line py-4">
                <dt className="font-display text-lg font-semibold text-ink">{title}</dt>
                <dd className="text-sm leading-7">{text}</dd>
              </div>
            ))}
          </dl>
          <FormButton formType="demo" label="Book Free Demo" title="Book a free demo" className="btn btn-primary mt-6" />
        </SectionReveal>
        <SectionReveal className="min-w-0">
          <button type="button" onClick={() => setOpen(true)} aria-label="Play campus video" className="group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-sm border border-line">
            <Image src="/photos/lab.jpg" alt="Students working in a classroom" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
            <span className="absolute inset-0 bg-abyss/30 transition-colors group-hover:bg-abyss/15" />
            <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-champagne text-abyss shadow-xl"><Play aria-hidden size={26} fill="currentColor" /></span>
          </button>
        </SectionReveal>
      </div>
      <AnimatePresence>
        {open && (
          <Modal wide title="Campus and classroom" onClose={() => setOpen(false)}>
            {site.campusVideoUrl ? (
              <iframe src={site.campusVideoUrl} title="Skylark campus video" allow="encrypted-media; picture-in-picture" allowFullScreen className="aspect-video w-full" />
            ) : (
              <div>
                <p className="leading-7">Our campus video is not online yet. Come and see the classroom in person: {site.address}.</p>
                <a href={site.directions} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4">Get directions</a>
              </div>
            )}
          </Modal>
        )}
      </AnimatePresence>
    </section>
  );
}
