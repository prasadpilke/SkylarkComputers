"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { companyLogos } from "@/data/home";
import { LogoRows } from "../ui/LogoRows";
import { SectionReveal } from "../ui/MotionPrimitives";

export function Alumni() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="section" aria-labelledby="alumni-title" data-paused={paused}>
      <SectionReveal>
        <div className="wrap flex flex-wrap items-end justify-between gap-3">
          <h2 id="alumni-title" className="h-section ">Our Alumni <span className="accent">Work At</span></h2>
          <button type="button" onClick={() => setPaused((p) => !p)} className="btn btn-quiet motion-reduce:hidden">
            {paused ? <Play aria-hidden size={15} /> : <Pause aria-hidden size={15} />}{paused ? "Play logos" : "Pause logos"}
          </button>
        </div>
        <ul className="sr-only">{companyLogos.map((c) => <li key={c.name}>{c.name}</li>)}</ul>
        <div className="mt-8"><LogoRows companies={companyLogos} /></div>
      </SectionReveal>
    </section>
  );
}
