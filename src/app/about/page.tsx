import Image from "next/image";
import { Callback } from "@/components/home/Callback";
import { SectionTitle } from "@/components/placements/shared";
import { VideoGallery } from "@/components/sections/VideoGallery";
import { AnimatedCounter, SectionReveal, StaggerItem, StaggerList } from "@/components/ui/MotionPrimitives";
import { mentors, mission, moments, objectives, pillars, rooms, timeline, vision } from "@/data/pages";
import { site } from "@/data/site";
import { meta } from "@/lib/meta";

export const metadata = meta("/about", "About", "Skylark Computer has taught programming in Pradhikaran, Nigdi, Pune since 2007.");

export default function AboutPage() {
  const milestones = [
    { value: new Date().getFullYear() - site.established, suffix: "+", label: "Years" },
    { value: 10000, suffix: "+", label: "Candidates Trained" },
    { value: site.partners, suffix: "+", label: "MNC Hiring Partners" },
    { value: 100, suffix: "%", label: "Industry-Exposed Trainers" },
  ];
  return (
    <>
      <section className="border-b border-line py-14 md:py-20">
        <div className="wrap">
          <p className="label !text-accent-text">Est. {site.established} · Pradhikaran, Nigdi, Pune</p>
          <h1 className="h-hero mt-4 max-w-3xl">Teaching in Nigdi <span className="accent">since {site.established}.</span></h1>
          <p className="mt-5 max-w-2xl">A student writes code, a trainer with industry exposure reads it, and they fix it together. Speaking about the work is practised alongside writing it, and every course ends in a domain internship.</p>
          <dl className="mt-9 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
            {milestones.map((m) => <div key={m.label} className="flex flex-col-reverse bg-card p-5"><dt className="text-sm text-muted">{m.label}</dt><dd className="font-display text-4xl font-bold text-accent-text"><AnimatedCounter value={m.value} suffix={m.suffix} /></dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionReveal className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-lg border border-line border-t-2 border-t-accent bg-card p-6 md:p-8"><h2 className="h-section">Our <span className="accent">Mission</span></h2><p className="mt-4 text-lg">{mission}</p></div>
            <div className="rounded-lg border border-line border-t-2 border-t-accent bg-band p-6 md:p-8"><h2 className="h-section">Our <span className="accent">Vision</span></h2><p className="mt-4 text-lg">{vision}</p></div>
          </SectionReveal>
          <h2 className="h-card mt-12">Our 6 Core Objectives</h2>
          <ol className="mt-4 grid border-t border-line lg:grid-cols-2 lg:gap-x-10">
            {objectives.map((o, i) => (
              <li key={o.title} className="flex gap-5 border-b border-line py-5">
                <span className="font-mono text-base font-bold text-accent-text">0{i + 1}</span>
                <div className="min-w-0"><h3 className="text-lg font-semibold">{o.title}</h3><p className="mt-1 text-sm">{o.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section border-y border-line bg-band">
        <div className="wrap">
          <SectionTitle before="From 2007 to" focus="today." />
          <ol className="mt-8 max-w-3xl border-l-2 border-accent">
            {timeline.map((e) => (
              <li key={e.year} className="relative pb-8 pl-7 last:pb-0">
                <span aria-hidden className="absolute -left-[7px] top-2 size-3 rounded-full bg-accent" />
                <SectionReveal><p className="font-mono text-sm text-accent-text">{e.year}</p><h3 className="h-card mt-1">{e.title}</h3><p className="mt-1">{e.text}</p></SectionReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="min-w-0"><SectionTitle before="How we" focus="teach." intro="Four habits shape every batch, whatever the course." /></div>
          <StaggerList className="grid min-w-0 gap-4 sm:grid-cols-2">
            {pillars.map((p) => <StaggerItem key={p.title} className="card p-5"><h3 className="text-lg font-semibold">{p.title}</h3><p className="mt-2 text-sm">{p.text}</p></StaggerItem>)}
          </StaggerList>
        </div>
      </section>

      <section className="section border-y border-line bg-band">
        <div className="wrap">
          <SectionTitle before="Who" focus="teaches." intro="Mentor roles by domain. Individual names and experience will be added here; you can meet the trainer for your course at a free demo." />
          <StaggerList className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mentors.map((t) => <StaggerItem key={t.role} className="card p-5"><h3 className="text-lg font-semibold">{t.role}</h3><p className="mt-1 font-mono text-[13px] text-accent-text">{t.teaches}</p><p className="mt-2 text-sm">{t.focus}</p></StaggerItem>)}
          </StaggerList>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionTitle before="Labs and" focus="classrooms." intro="The photographs are stock images that stand in until campus pictures are added." />
          <StaggerList className="mt-8 grid gap-5 md:grid-cols-3">
            {rooms.map((r) => (
              <StaggerItem key={r.title} className="card min-w-0 overflow-hidden">
                <div className="relative aspect-[4/3]"><Image src={r.photo} alt={r.alt} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" /></div>
                <div className="p-4"><h3 className="text-lg font-semibold">{r.title}</h3><p className="mt-1 text-sm">{r.text}</p></div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      <section className="section border-t border-line bg-band">
        <div className="wrap">
          <SectionTitle before="Walkthrough and" focus="student moments." />
          <VideoGallery items={moments} />
        </div>
      </section>

      <Callback title="Come and see" focus="a class" />
    </>
  );
}
