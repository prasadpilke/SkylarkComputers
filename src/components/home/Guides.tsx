"use client";

import Image from "next/image";
import { useState } from "react";
import { guides } from "@/data/home";
import { Modal } from "../ui/Modal";
import { AnimatePresence, SectionReveal, StaggerItem, StaggerList } from "../ui/MotionPrimitives";

export function Guides() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="section border-t border-line bg-band">
      <div className="wrap">
        <SectionReveal><h3 className="h-block">Technical guides and <span className="accent">interview notes</span></h3></SectionReveal>
        <StaggerList className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((g, i) => (
            <StaggerItem key={g.title} className="min-w-0">
              <button type="button" onClick={() => setOpen(i)} className="card flex h-full w-full cursor-pointer flex-col overflow-hidden text-left">
                <span className="relative block aspect-[16/10] w-full"><Image src={g.photo} alt="" fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw" className="object-cover" /></span>
                <span className="flex flex-1 flex-col p-4">
                  <span className="font-display text-lg font-semibold leading-snug text-ink">{g.title}</span>
                  <span className="mt-2 text-sm leading-6">{g.summary}</span>
                  <span className="mt-auto pt-3 text-sm font-semibold text-accent-text">Quick read</span>
                </span>
              </button>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
      <AnimatePresence>
        {open !== null && (
          <Modal side="right" title={guides[open].title} onClose={() => setOpen(null)}>
            <div className="grid gap-4 leading-7">{guides[open].body.map((p) => <p key={p}>{p}</p>)}</div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}
