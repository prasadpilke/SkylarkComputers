"use client";

import { useState } from "react";
import { credentials } from "@/data/home";
import { site } from "@/data/site";
import { Modal } from "../ui/Modal";
import { AnimatePresence, SectionReveal, StaggerItem, StaggerList } from "../ui/MotionPrimitives";

/** A drawn sample, clearly marked. No signature, seal or accreditation is claimed. */
export function CertificateFrame({ title, line }: { title: string; line: string }) {
  return (
    <div role="img" aria-label={`Sample of the ${title}`} className="@container relative aspect-[4/3] w-full bg-[#0a1628] p-[4%] text-[#f8fafc]">
      <div className="flex size-full flex-col items-center justify-center border-2 border-[#c89b3c] px-[6%] text-center outline outline-1 outline-offset-4 outline-[#c89b3c]">
        <p className="font-display text-[5cqw] font-semibold">{site.name}</p>
        <p className="mt-[3cqw] font-mono text-[3cqw] uppercase tracking-widest text-[#e5c36e]">{title}</p>
        <p className="mt-[4cqw] font-display text-[6cqw]">Student Name</p>
        <p className="mt-[2cqw] text-[3.4cqw]">{line}</p>
        <p className="mt-[6cqw] flex w-full justify-between text-[2.6cqw]"><span className="border-t border-[#94a3b8]/60 px-3 pt-1">Date</span><span className="border-t border-[#94a3b8]/60 px-3 pt-1">Nigdi, Pune</span></p>
      </div>
      <span className="absolute right-[2%] top-[2%] bg-[#c89b3c] px-2 py-0.5 font-mono text-[3cqw] uppercase text-[#060e1f]">Sample</span>
    </div>
  );
}

export function Credentials() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div id="certificates" data-anchor className="section border-y border-line bg-band">
      <div className="wrap">
        <SectionReveal className="text-center">
          <h3 className="h-block">Certificates you <span className="accent">earn</span></h3>
          <p className="mx-auto mt-3 max-w-2xl leading-7">You leave with two certificates that say what you studied and what you built.</p>
        </SectionReveal>
        <StaggerList className="mx-auto mt-8 grid max-w-4xl grid-cols-1 justify-items-center gap-8 md:grid-cols-2">
          {credentials.map((c, i) => (
            <StaggerItem key={c.title} className="card flex w-full min-w-0 flex-col p-4">
              <CertificateFrame title={c.title} line={c.line} />
              <h4 className="mt-4 h-card">{c.title}</h4>
              <p className="mt-1 text-sm leading-6">{c.text}</p>
              <button type="button" onClick={() => setOpen(i)} className="btn btn-quiet mt-4 self-start" aria-label={`Preview Sample: ${c.title}`}>Preview Sample</button>
            </StaggerItem>
          ))}
        </StaggerList>
      </div>
      <AnimatePresence>
        {open !== null && <Modal wide title={credentials[open].title} onClose={() => setOpen(null)}><CertificateFrame {...credentials[open]} /></Modal>}
      </AnimatePresence>
    </div>
  );
}
