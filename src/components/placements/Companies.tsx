"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { companies } from "@/data/placements";
import { LogoRows } from "../ui/LogoRows";
import { SectionTitle } from "./shared";

export function CompanyMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="section border-t border-line bg-band" data-paused={paused}>
      <div className="wrap flex flex-wrap items-end justify-between gap-4">
        <SectionTitle before="Our alumni work at" focus="great companies." />
        <button type="button" onClick={() => setPaused((p) => !p)} className="btn btn-quiet motion-reduce:hidden">
          {paused ? <Play aria-hidden size={15} /> : <Pause aria-hidden size={15} />}{paused ? "Play logos" : "Pause logos"}
        </button>
      </div>
      <ul className="sr-only">{companies.map((c) => <li key={c.name}>{c.name}</li>)}</ul>
      <div className="mt-8"><LogoRows companies={companies} /></div>
      <p className="mt-8 text-center"><a href="#placement-wall" className="btn btn-primary">See who got placed where ↑</a></p>
    </section>
  );
}
