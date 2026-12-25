import Image from "next/image";
import { mentors, mission, moments, objectives, pillars, rooms, timeline, vision } from "@/data/pages";
import { site } from "@/data/site";
import { CampusVideo } from "../home/CampusVideo";
import { SectionTitle } from "../placements/shared";
import { SectionReveal, StaggerItem, StaggerList } from "../ui/MotionPrimitives";
import { Tabs } from "../ui/Tabs";
import { VideoGallery } from "./VideoGallery";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="section border-t border-line bg-band">
        <div className="wrap">
          <SectionTitle id="about-title" eyebrow={`Est. ${site.established} · Pradhikaran, Nigdi, Pune`} before="Teaching in Nigdi" focus={`since ${site.established}.`} intro="A student writes code, a trainer with industry exposure reads it, and they fix it together. Speaking about the work is practised alongside writing it, and every course ends in a domain internship." />
          <SectionReveal className="mt-9 grid gap-5 lg:grid-cols-2">
            {[["Mission", mission], ["Vision", vision]].map(([t, text]) => <div key={t} className="rounded-lg border border-line border-t-2 border-t-accent bg-card p-6 md:p-8"><h3 className="h-block">Our <span className="accent">{t}</span></h3><p className="mt-3 text-lg">{text}</p></div>)}
          </SectionReveal>
        </div>
      </div>

      <CampusVideo />

      <div className="section">
        <div className="wrap">
          <Tabs label="More about Skylark" tabs={[
            {
              label: "How we teach",
              content: (
                <>
                  <SectionTitle sub before="How we" focus="teach." intro="Four habits shape every batch, whatever the course." />
                  <StaggerList className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {pillars.map((p) => <StaggerItem key={p.title} className="card p-5"><h4 className="text-lg font-semibold">{p.title}</h4><p className="mt-2 text-sm">{p.text}</p></StaggerItem>)}
                  </StaggerList>
                </>
              ),
            },
            {
              label: "Objectives",
              content: (
                <>
                  <SectionTitle sub before="Our 6 core" focus="objectives." />
                  <ol className="mt-6 grid border-t border-line lg:grid-cols-2 lg:gap-x-10">
                    {objectives.map((o, i) => (
                      <li key={o.title} className="flex gap-5 border-b border-line py-5">
                        <span className="font-mono text-base font-bold text-accent-text">0{i + 1}</span>
                        <div className="min-w-0"><h4 className="text-lg font-semibold">{o.title}</h4><p className="mt-1 text-sm">{o.text}</p></div>
                      </li>
                    ))}
                  </ol>
                </>
              ),
            },
            {
              label: "Our journey",
              content: (
                <>
                  <SectionTitle sub before={`From ${site.established} to`} focus="today." />
                  <ol className="mt-6 max-w-3xl border-l-2 border-accent">
                    {timeline.map((e) => (
                      <li key={e.year} className="relative pb-8 pl-7 last:pb-0">
                        <span aria-hidden className="absolute -left-[7px] top-2 size-3 rounded-full bg-accent" />
                        <p className="font-mono text-sm text-accent-text">{e.year}</p><h4 className="h-card mt-1">{e.title}</h4><p className="mt-1">{e.text}</p>
                      </li>
                    ))}
                  </ol>
                </>
              ),
            },
            {
              label: "Mentors",
              content: (
                <>
                  <SectionTitle sub before="Who" focus="teaches." intro="Mentor roles by domain. Individual names and experience will be added here; you can meet the trainer for your course at a free demo." />
                  <StaggerList className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {mentors.map((t) => <StaggerItem key={t.role} className="card p-5"><h4 className="text-lg font-semibold">{t.role}</h4><p className="mt-1 font-mono text-[13px] text-accent-text">{t.teaches}</p><p className="mt-2 text-sm">{t.focus}</p></StaggerItem>)}
                  </StaggerList>
                </>
              ),
            },
            {
              label: "Labs and campus",
              content: (
                <>
                  <SectionTitle sub before="Labs and" focus="classrooms." intro="The photographs are stock images that stand in until campus pictures are added." />
                  <StaggerList className="mt-6 grid gap-5 md:grid-cols-3">
                    {rooms.map((r) => (
                      <StaggerItem key={r.title} className="card min-w-0 overflow-hidden">
                        <div className="relative aspect-[4/3]"><Image src={r.photo} alt={r.alt} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" /></div>
                        <div className="p-4"><h4 className="text-lg font-semibold">{r.title}</h4><p className="mt-1 text-sm">{r.text}</p></div>
                      </StaggerItem>
                    ))}
                  </StaggerList>
                  <div className="mt-12"><SectionTitle sub before="Walkthrough and" focus="student moments." /></div>
                  <VideoGallery items={moments} />
                </>
              ),
            },
          ]} />
        </div>
      </div>
    </section>
  );
}
