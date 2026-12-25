import { Check, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { heroRows, philosophy, policy, program, programLast, road, support, team } from "@/data/placements";
import { site } from "@/data/site";
import { FormButton } from "../forms/FormButton";
import { Guides } from "../home/Guides";
import { Faq } from "../placements/Faq";
import { Records } from "../placements/Records";
import { SectionTitle } from "../placements/shared";
import { Stories } from "../placements/Stories";
import { Wall } from "../placements/Wall";
import { SectionReveal, StaggerItem, StaggerList } from "../ui/MotionPrimitives";
import { Tabs } from "../ui/Tabs";

const mosaic = ["classroom", "team", "lab", "group", "mentor", "study"];

const roadTab = (
  <>
    <SectionTitle sub before="Your road to" focus="placement." />
    <StaggerList className="mt-8 grid gap-5 lg:grid-cols-4">
      {road.map(([title, text], i) => (
        <StaggerItem key={title} className="relative rounded-xl border border-line bg-card p-5 text-center">
          {i < road.length - 1 && <span aria-hidden className="absolute -right-5 top-11 hidden w-5 border-t-2 border-dashed border-accent lg:block" />}
          <span className="mx-auto flex size-12 items-center justify-center rounded-full border-2 border-accent font-serif text-xl italic text-ink">{i + 1}</span>
          <h4 className="h-card mt-4">{title}</h4>
          <p className="mt-2 text-sm">{text}</p>
        </StaggerItem>
      ))}
    </StaggerList>
  </>
);

const programTab = (
  <>
    <SectionTitle sub before="The Skylark" focus="Placement Assistance" after=" Program." />
    <StaggerList className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {program.map(([title, text], i) => (
        <StaggerItem key={title} className="card rounded-xl p-5">
          <h4 className="h-card"><span className="accent">{i + 1}.</span> {title}</h4>
          <p className="mt-2 text-sm">{text}</p>
        </StaggerItem>
      ))}
    </StaggerList>
    <div className="mt-4 rounded-xl border border-accent bg-card p-5">
      <h4 className="h-card"><span className="accent">7.</span> {programLast[0]}</h4>
      <p className="mt-2 text-sm">{programLast[1]}</p>
    </div>
    <blockquote className="mt-10 max-w-3xl border-l-2 border-accent pl-5 font-serif text-xl italic leading-snug text-ink md:text-2xl">
      Skylark Computer believes every trained student should join a company ready to write clean production code and grow for the long term.
    </blockquote>
    <ul className="mt-8 grid gap-4 md:grid-cols-3">
      {philosophy.map(([title, text], i) => <li key={title} className="border-t-2 border-accent pt-4"><span className="accent text-2xl">0{i + 1}</span><h4 className="h-card mt-1">{title}</h4><p className="mt-2 text-sm">{text}</p></li>)}
    </ul>
  </>
);

const policyTab = (
  <>
    <SectionTitle sub before="The rules of our" focus="placement policy." />
    <ul className="mt-6 grid gap-x-8 md:grid-cols-2">
      {policy.map((p) => <li key={p} className="flex gap-3 border-t border-line py-3"><Check aria-hidden size={18} className="mt-1 shrink-0 text-accent-text" />{p}</li>)}
    </ul>
    <Link href="/placement-support" className="link mt-4 inline-block">Read the full placement support policy →</Link>
  </>
);

const desk = "rounded-xl border border-line bg-card p-4";
const teamTab = (
  <>
    <SectionTitle sub before="The people behind your" focus="placement." />
    <div className="mt-6 grid gap-6">
      {team.map((t, i) => (
        <article key={t.title} className="grid overflow-hidden rounded-2xl border border-line bg-card md:grid-cols-[1fr_1.5fr]">
          <div className={`relative min-h-56 ${i % 2 ? "md:order-2" : ""}`}><Image src={t.photo} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" /><span className="absolute bottom-2 left-2 rounded-sm bg-abyss/85 px-2 py-0.5 text-xs text-white">Stock photo</span></div>
          <div className="min-w-0 p-5 sm:p-7">
            <h4 className="h-card">{t.title}</h4>
            <p className="label mt-1">{t.badge}</p>
            <p className="mt-3">{t.bio}</p>
            <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{t.focus.map((f) => <li key={f} className="flex items-center gap-2"><Check aria-hidden size={16} className="shrink-0 text-accent-text" />{f}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
    <ul className="mt-4 grid gap-4 md:grid-cols-2">
      <li className={desk}><h4 className="text-lg font-semibold">Placement desk</h4><p className="text-sm">Registration, job emails and drives.</p><p className="mt-1 flex gap-4 text-sm"><a className="link" href={`mailto:${site.email}?subject=Placement`}>Email</a><a className="link" href={site.phoneHref}>Call</a></p></li>
      <li className={desk}><h4 className="text-lg font-semibold">Student support & recruiter desk</h4><p className="text-sm">Course questions, and employers with openings for freshers.</p><p className="mt-1 flex gap-4 text-sm"><a className="link" href={`mailto:${site.email}?subject=${encodeURIComponent("Hiring requirement")}`}>Email a requirement</a><a className="link" href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a></p></li>
    </ul>
    <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {support.map(([title, text]) => <li key={title} className="card rounded-xl p-5"><h4 className="h-card">{title}</h4><p className="mt-2 text-sm">{text}</p></li>)}
    </ul>
    <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 rounded-xl border border-line bg-band p-4">
      <a className="link inline-flex min-w-0 items-center gap-2 break-all" href={`mailto:${site.email}`}><Mail aria-hidden size={17} className="shrink-0" />{site.email}</a>
      <a className="link inline-flex items-center gap-2" href={site.phoneHref}><Phone aria-hidden size={17} />{site.phone}</a>
    </div>
  </>
);

export function Placements() {
  return (
    <section id="placements" aria-labelledby="placements-title">
      <div className="relative isolate overflow-hidden border-t border-line bg-abyss text-slate-200">
        <div aria-hidden className="absolute inset-y-0 right-0 -z-20 grid w-full grid-cols-2 opacity-25 md:w-2/3 md:grid-cols-3">
          {mosaic.map((m) => <div key={m} className="relative"><Image src={`/photos/${m}.jpg`} alt="" fill sizes="(min-width: 768px) 22vw, 50vw" className="object-cover" /></div>)}
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-abyss from-30% via-abyss/90 to-abyss/40" />
        <div className="wrap section grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0">
            <SectionTitle id="placements-title" eyebrow="Placement assistance" before="From Classroom to" focus="Career." intro="The placement wall shows students by track and month, with the role and company beside each name. Before any of that comes practice: mock rounds, CV workshops and feedback you can act on." />
            <p className="mt-3 max-w-3xl">When you are eligible, openings reach your email and shortlisted students attend selection drives. We help you prepare and apply. The employer decides.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/#placement-wall" className="btn btn-primary">See placed students ↓</Link>
              <FormButton formType="callback" topic="placement-team" label="Talk to our placement team" title="Talk to our placement team" className="btn btn-quiet" />
            </div>
          </div>
          <SectionReveal className="min-w-0 rounded-2xl border border-gold/30 bg-card/90 p-5 sm:p-6">
            <h3 className="h-card">What the placement cell does</h3>
            <ul className="mt-4 grid gap-2">
              {heroRows.map(([title, text]) => (
                <li key={title} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 px-4 py-3">
                  <span className="min-w-0"><span className="block font-semibold text-white">{title}</span><span className="block text-sm">{text}</span></span>
                  <Check aria-hidden size={18} className="shrink-0 text-champagne" />
                </li>
              ))}
            </ul>
          </SectionReveal>
        </div>
      </div>

      <Wall />

      <div className="section border-t border-line">
        <div className="wrap">
          <Tabs label="More about placements" tabs={[
            { label: "Your road", content: roadTab },
            { label: "What we provide", content: programTab },
            { label: "Records", content: <Records /> },
            { label: "Stories", content: <Stories /> },
            { label: "Policy", content: policyTab },
            { label: "Team", content: teamTab },
            { label: "Questions", content: <Faq /> },
          ]} />
        </div>
      </div>

      <Guides />
    </section>
  );
}
