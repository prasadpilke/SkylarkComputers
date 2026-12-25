import Image from "next/image";
import Link from "next/link";
import { capstones, certificateChecks, internshipFaqs, rubric, sprints } from "@/data/internships";
import { FormButton } from "../forms/FormButton";
import { CertificateFrame, Credentials } from "../home/Credentials";
import { SectionTitle } from "../placements/shared";
import { Accordion } from "../ui/Accordion";
import { Table } from "../ui/Blocks";
import { AnimatedCounter, SectionReveal, StaggerItem, StaggerList } from "../ui/MotionPrimitives";
import { Tabs } from "../ui/Tabs";
import { InternTabs } from "./InternTabs";

const glance = [
  [<AnimatedCounter key="a" value={10000} suffix="+" />, "Projects Delivered"],
  [<AnimatedCounter key="b" value={6} />, "Core IT Domains"],
  [<AnimatedCounter key="c" value={100} suffix="%" />, "Code Reviewed"],
  ["4 to 8", "Weeks Guided Sprints"],
] as const;

export function Internships() {
  return (
    <section id="internships" aria-labelledby="internships-title">
      <div className="section border-t border-line bg-band">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="min-w-0">
            <SectionTitle id="internships-title" eyebrow="Industry-exposed training · Verified credentials" before="Real Codebases." focus="Verified Internships." intro="Every Skylark course ends with a supervised internship in your domain at our Nigdi campus. You take a written brief, work in Git, pass sprint reviews and demonstrate what you built." />
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/#tracks" className="btn btn-primary">Explore Internship Tracks ↓</Link>
              <FormButton formType="registration" topic="internships" label="Apply for Internship" title="Apply for internship" className="btn btn-quiet" />
            </div>
          </div>
          <SectionReveal className="min-w-0 rounded-lg border border-line border-t-2 border-t-accent bg-card p-6">
            <h3 className="text-xl font-semibold">Internship at a glance</h3>
            <dl className="mt-4 grid grid-cols-2 gap-px bg-line">
              {glance.map(([v, label]) => (
                <div key={label} className="flex flex-col-reverse bg-card p-4"><dt className="text-[13px] text-muted">{label}</dt><dd className="font-display text-3xl font-bold text-accent-text">{v}</dd></div>
              ))}
            </dl>
          </SectionReveal>
        </div>
      </div>

      <div id="tracks" data-anchor className="section border-t border-line">
        <div className="wrap">
          <SectionTitle sub eyebrow="Domain tracks" before="Pick the work you want to" focus="show." />
          <InternTabs />
        </div>
      </div>

      <Credentials />

      <div className="section">
        <div className="wrap">
          <Tabs label="More about internships" tabs={[
            {
              label: "Four sprints",
              content: (
                <>
                  <SectionTitle sub before="Four sprints, from schema to" focus="sign-off." />
                  <StaggerList className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {sprints.map((s, i) => (
                      <StaggerItem key={s.name} className="card p-5">
                        <p className="font-mono text-sm text-accent-text">Sprint 0{i + 1}</p>
                        <h4 className="mt-2 text-lg font-semibold">{s.name}</h4>
                        <p className="mt-2 text-sm">{s.deliver}</p>
                        <p className="mt-3 border-t border-line pt-3 text-[13px] text-muted">Checkpoint: {s.check}</p>
                      </StaggerItem>
                    ))}
                  </StaggerList>
                </>
              ),
            },
            {
              label: "Certificate checks",
              content: (
                <div className="grid items-center gap-10 lg:grid-cols-2">
                  <div className="min-w-0">
                    <CertificateFrame title="Domain Internship Certificate" line="has completed a domain internship" />
                    <p className="mt-2 text-[13px] text-muted">Sample design with a placeholder name. It carries no signature and claims no accreditation.</p>
                  </div>
                  <div className="min-w-0">
                    <SectionTitle sub before="What colleges and HR teams can" focus="check." />
                    <ul className="mt-6 divide-y divide-line border-y border-line">
                      {certificateChecks.map(([t, text]) => <li key={t} className="py-3"><h4 className="text-base font-semibold">{t}</h4><p className="text-sm">{text}</p></li>)}
                    </ul>
                  </div>
                </div>
              ),
            },
            {
              label: "Grading",
              content: <><SectionTitle sub before="How trainers" focus="grade you." /><div className="mt-6"><Table caption="Trainer evaluation rubric" head={["Parameter", "Weight", "What earns marks"]} rows={rubric.map(([p, w, t]) => [p, <span key="w" className="font-mono text-accent-text">{w}</span>, t])} /></div></>,
            },
            {
              label: "Capstones",
              content: (
                <>
                  <SectionTitle sub before="Capstone" focus="showcase." intro="Sample project summaries that show the level expected. They are not real students' work, and the photographs are stock images." />
                  <StaggerList className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {capstones.map((c) => (
                      <StaggerItem key={c.title} className="card flex min-w-0 flex-col overflow-hidden">
                        <div className="relative aspect-[16/10]"><Image src={c.photo} alt={c.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw" className="object-cover" /></div>
                        <div className="p-4">
                          <p className="label !text-[11px]">Sample project</p>
                          <h4 className="mt-1 text-lg font-semibold">{c.title}</h4>
                          <p className="mt-1 font-mono text-[12px] text-accent-text">{c.stack}</p>
                          <p className="mt-2 text-sm">{c.text}</p>
                          <p className="mt-3 border-t border-line pt-3 text-sm text-ink">{c.outcome}</p>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerList>
                </>
              ),
            },
            {
              label: "Questions",
              content: (
                <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
                  <div className="min-w-0"><SectionTitle sub before="Internship" focus="questions." /></div>
                  <div className="min-w-0"><Accordion defaultOpen={0} items={internshipFaqs.map((f) => ({ title: f.q, body: f.a }))} /></div>
                </div>
              ),
            },
          ]} />
        </div>
      </div>
    </section>
  );
}
