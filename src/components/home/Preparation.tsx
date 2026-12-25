import { site } from "@/data/site";
import { SectionReveal } from "../ui/MotionPrimitives";
import TechIconCloud from "./TechIconCloud";

export function Preparation() {
  return (
    <section className="section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <SectionReveal className="min-w-0">
          <h2 className="h-section ">One Institute, <span className="accent">Complete Practical Mastery</span>.</h2>
          <p className="h-sub mt-5 max-w-xl">Logic and DSA come first, then full-stack, data, AI/ML, database, Android and IoT, with speaking practice and a domain internship in every course.</p>
          <p className="mt-4 font-display text-xl font-semibold text-ink">Your software career starts here.</p>
          <a href={site.counselorHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">Talk to Counselor</a>
        </SectionReveal>
        <SectionReveal className="min-w-0"><TechIconCloud /></SectionReveal>
      </div>
    </section>
  );
}
