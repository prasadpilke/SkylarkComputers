"use client";

import { useState } from "react";
import { faqs } from "@/data/placements";
import { Accordion } from "../ui/Accordion";
import { SectionTitle } from "./shared";

export function Faq() {
  const [all, setAll] = useState(false);
  return (
    <section className="section border-t border-line bg-band">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div className="min-w-0 self-start lg:sticky lg:top-28"><SectionTitle eyebrow="Placement FAQs" before="Frequently asked" focus="questions." /></div>
        <div className="min-w-0">
          <Accordion defaultOpen={0} items={(all ? faqs : faqs.slice(0, 5)).map((f) => ({ title: f.q, body: f.a }))} />
          <button type="button" aria-expanded={all} onClick={() => setAll((a) => !a)} className="btn btn-quiet mt-5">{all ? "Show fewer questions" : "Show all questions"}</button>
        </div>
      </div>
    </section>
  );
}
