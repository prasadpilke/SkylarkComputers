import { companies } from "@/data/companies";
import { LogoRows } from "../ui/LogoRows";
import { SectionReveal } from "../ui/MotionPrimitives";

export function Alumni() {
  return (
    <section className="section" aria-labelledby="alumni-title">
      <SectionReveal>
        <h2 id="alumni-title" className="wrap h-section">Our Alumni <span className="accent">Work At</span></h2>
        <ul className="sr-only">{companies.map((c) => <li key={c.name}>{c.name}</li>)}</ul>
        <div className="mt-8"><LogoRows companies={companies} /></div>
      </SectionReveal>
    </section>
  );
}
