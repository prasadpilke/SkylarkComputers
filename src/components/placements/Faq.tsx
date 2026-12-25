"use client";

import { useState } from "react";
import { faqs } from "@/data/placements";
import { Accordion } from "../ui/Accordion";
import { SectionTitle } from "./shared";

export function Faq() {
  const [all, setAll] = useState(false);
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
      <div className="min-w-0"><SectionTitle sub before="Placement" focus="questions." /></div>
      <div className="min-w-0">
        <Accordion defaultOpen={0} items={(all ? faqs : faqs.slice(0, 5)).map((f) => ({ title: f.q, body: f.a }))} />
        <button type="button" aria-expanded={all} onClick={() => setAll((a) => !a)} className="btn btn-quiet mt-5">{all ? "Show fewer questions" : "Show all questions"}</button>
      </div>
    </div>
  );
}
