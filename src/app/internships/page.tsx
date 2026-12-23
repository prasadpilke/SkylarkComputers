import Image from "next/image";
import Link from "next/link";
import { FormButton } from "@/components/forms/FormButton";
import { Callback } from "@/components/home/Callback";
import { CertificateFrame } from "@/components/home/Credentials";
import { InternTabs } from "@/components/sections/InternTabs";
import { Accordion } from "@/components/ui/Accordion";
import { Table } from "@/components/ui/Blocks";
import { faqSchema, JsonLd } from "@/components/ui/JsonLd";
import { AnimatedCounter, SectionReveal, StaggerItem, StaggerList } from "@/components/ui/MotionPrimitives";
import { SectionTitle } from "@/components/placements/shared";
import { capstones, certificateChecks, internshipFaqs, rubric, sprints } from "@/data/internships";
import { meta } from "@/lib/meta";

export const metadata = meta("/internships", "Internships", "Supervised domain internships with a certificate, part of every course at Skylark Computer, Nigdi.");

export default function InternshipsPage() {
  return (
    <>
      <JsonLd data={faqSchema(internshipFaqs)} />
      <section className="border-b border-line py-14 md:py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="min-w-0">
            <p className="label !text-accent-text">Industry-exposed training · Verified credentials</p>
            <h1 className="h-hero mt-4">Real Codebases. <span className="accent">Verified Internships.</span></h1>
            <p className="mt-5 max-w-xl">Every Skylark course ends with a supervised internship in your domain at our Nigdi campus. You take a written brief, work in Git, pass sprint reviews and demonstrate what you built.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#tracks" className="btn btn-primary">Explore Internship Tracks ↓</Link>
              <FormButton formType="registration" label="Apply for Internship" title="Apply for internship" className="btn btn-quiet" />
            </div>
          </div>
          <SectionReveal className="min-w-0 rounded-lg border border-line border-t-2 border-t-accent bg-card p-6">
            <h2 className="text-xl font-semibold">Internship at a glance</h2>
            <dl className="mt-4 grid grid-cols-2 gap-px bg-line">
              {([[<AnimatedCounter key="a" value={10000} suffix="+" />, "Projects Delivered"], [<AnimatedCounter key="b" value={6} />, "Core IT Domains"], [<AnimatedCounter key="c" value={100} suffix="%" />, "Code Reviewed"], ["4 to 8", "Weeks Guided Sprints"]] as const).map(([v, label]) => (
                <div key={label} className="flex flex-col-reverse bg-card p-4"><dt className="text-[13px] text-muted">{label}</dt><dd className="font-display text-3xl font-bold text-accent-text">{v}</dd></div>
              ))}
            </dl>
          </SectionReveal>
        </div>
      </section>

      <section id="tracks" className="section">
        <div className="wrap">
          <SectionTitle eyebrow="Domain tracks" before="Pick the work you want to" focus="show." />
          <InternTabs />
        </div>
      </section>

      <section className="section border-y border-line bg-band">
        <div className="wrap">
          <SectionTitle before="Four sprints, from schema to" focus="sign-off." />
          <StaggerList className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sprints.map((s, i) => (
              <StaggerItem key={s.name} className="card p-5">
                <p className="font-mono text-sm text-accent-text">Sprint 0{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-sm">{s.deliver}</p>
                <p className="mt-3 border-t border-line pt-3 text-[13px] text-muted">Checkpoint: {s.check}</p>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <SectionReveal className="min-w-0">
            <CertificateFrame title="Domain Internship Certificate" line="has completed a domain internship" />
            <p className="mt-2 text-[13px] text-muted">Sample design with a placeholder name. It carries no signature and claims no accreditation.</p>
          </SectionReveal>
          <div className="min-w-0">
            <SectionTitle before="What colleges and HR teams can" focus="check." />
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {certificateChecks.map(([t, text]) => <li key={t} className="py-3"><h3 className="text-base font-semibold">{t}</h3><p className="text-sm">{text}</p></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-band">
        <SectionReveal className="wrap">
          <SectionTitle before="How trainers" focus="grade you." />
          <div className="mt-8"><Table caption="Trainer evaluation rubric" head={["Parameter", "Weight", "What earns marks"]} rows={rubric.map(([p, w, t]) => [p, <span key="w" className="font-mono text-accent-text">{w}</span>, t])} /></div>
        </SectionReveal>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionTitle before="Capstone" focus="showcase." intro="Sample project summaries that show the level expected. They are not real students' work, and the photographs are stock images." />
          <StaggerList className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capstones.map((c) => (
              <StaggerItem key={c.title} className="card flex min-w-0 flex-col overflow-hidden">
                <div className="relative aspect-[16/10]"><Image src={c.photo} alt={c.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw" className="object-cover" /></div>
                <div className="p-4">
                  <p className="label !text-[11px]">Sample project</p>
                  <h3 className="mt-1 text-lg font-semibold">{c.title}</h3>
                  <p className="mt-1 font-mono text-[12px] text-accent-text">{c.stack}</p>
                  <p className="mt-2 text-sm">{c.text}</p>
                  <p className="mt-3 border-t border-line pt-3 text-sm text-ink">{c.outcome}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      <section className="section border-t border-line bg-band">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="min-w-0"><SectionTitle before="Internship" focus="questions." /></div>
          <div className="min-w-0"><Accordion defaultOpen={0} items={internshipFaqs.map((f) => ({ title: f.q, body: f.a }))} /></div>
        </div>
      </section>

      <Callback title="Start your" focus="internship track" />
    </>
  );
}
