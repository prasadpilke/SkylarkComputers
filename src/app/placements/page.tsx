import { Check, Mail, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FormButton } from "@/components/forms/FormButton";
import { Callback } from "@/components/home/Callback";
import { CompanyMarquee } from "@/components/placements/Companies";
import { Faq } from "@/components/placements/Faq";
import { Records } from "@/components/placements/Records";
import { ReviewCarousel } from "@/components/placements/ReviewCarousel";
import { SectionTitle } from "@/components/placements/shared";
import { Stories } from "@/components/placements/Stories";
import { Wall } from "@/components/placements/Wall";
import { AnimatedCounter, SectionReveal, StaggerItem, StaggerList } from "@/components/ui/MotionPrimitives";
import { commitments, heroRows, philosophy, policy, prep, program, programLast, road, support, team } from "@/data/placements";
import { site } from "@/data/site";
import { meta } from "@/lib/meta";

export const metadata = meta("/placements", "Placements", "Placement assistance at Skylark Computer, Nigdi: mock interviews, CV building, job openings on email, selection drives and a plain placement policy.");

const mosaic = ["classroom", "team", "lab", "group", "mentor", "study"];

export default function PlacementsPage() {
  const years = new Date().getFullYear() - site.established;
  const counts = [
    { value: 10000, suffix: "+", label: "Trained & Placed" },
    { value: site.partners, suffix: "+", label: "Hiring Companies" },
    { value: years, suffix: "+", label: "Years Legacy" },
  ];
  return (
    <>
      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden bg-[#060e1f] text-slate-200">
        <div aria-hidden className="absolute inset-y-0 right-0 -z-20 grid w-full grid-cols-2 opacity-25 md:w-2/3 md:grid-cols-3">
          {mosaic.map((m) => <div key={m} className="relative"><Image src={`/photos/${m}.jpg`} alt="" fill sizes="(min-width: 768px) 22vw, 50vw" className="object-cover" /></div>)}
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-[#060e1f] from-30% via-[#060e1f]/90 to-[#060e1f]/40" />
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:py-24">
          <div className="min-w-0">
            <p className="rise label !text-champagne">10,000+ Candidates Trained · {site.partners}+ Hiring MNCs</p>
            <h1 className="h-hero rise mt-4 !text-white">From Classroom to <span className="font-serif font-semibold italic tracking-normal text-champagne">Career.</span></h1>
            <p className="rise mt-6 max-w-xl">The placement wall shows students by track and month, with the role and company beside each name. Before any of that comes practice: mock rounds, CV workshops and feedback you can act on.</p>
            <p className="rise mt-3 max-w-xl">When you are eligible, openings reach your email and shortlisted students attend selection drives. We help you prepare and apply. The employer decides.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#placement-wall" className="btn border-champagne bg-champagne text-abyss hover:brightness-110">See placed students ↓</a>
              <FormButton formType="enquiry" label="Talk to our placement team" title="Talk to our placement team" className="btn border-champagne text-white hover:bg-white/10" />
            </div>
          </div>
          <SectionReveal className="min-w-0 rounded-2xl border border-[#c89b3c]/30 bg-[#0c1b3a]/90 p-5 sm:p-6">
            <h2 className="h-card !text-white">Placement Assistance</h2>
            <ul className="mt-4 grid gap-2">
              {heroRows.map(([title, text]) => (
                <li key={title} className="flex items-center justify-between gap-3 rounded-lg border border-white/10 px-4 py-3">
                  <span className="min-w-0"><span className="block font-semibold text-white">{title}</span><span className="block text-sm">{text}</span></span>
                  <Check aria-hidden size={18} className="shrink-0 text-champagne" />
                </li>
              ))}
            </ul>
            <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
              {counts.map((c) => (
                <div key={c.label} className="flex min-w-0 flex-col-reverse">
                  <dt className="text-xs">{c.label}</dt>
                  <dd className="font-display text-2xl font-bold text-white sm:text-3xl"><AnimatedCounter value={c.value} suffix={c.suffix} /></dd>
                </div>
              ))}
            </dl>
          </SectionReveal>
        </div>
      </section>

      {/* 2. Wall */}
      <Wall />

      {/* 3. Road */}
      <section className="section border-t border-line bg-band">
        <div className="wrap">
          <SectionTitle center before="Your road to" focus="placement." />
          <StaggerList className="relative mt-10 grid gap-5 lg:grid-cols-4">
            {road.map(([title, text], i) => (
              <StaggerItem key={title} className="relative rounded-xl border border-line bg-card p-5 text-center">
                {i < road.length - 1 && <span aria-hidden className="absolute -right-5 top-11 hidden w-5 border-t-2 border-dashed border-accent lg:block" />}
                <span className="mx-auto flex size-12 items-center justify-center rounded-full border-2 border-accent font-serif text-xl italic text-ink">{i + 1}</span>
                <h3 className="h-card mt-4">{title}</h3>
                <p className="mt-2 text-sm">{text}</p>
              </StaggerItem>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* 4. Preparation */}
      <section className="section">
        <div className="wrap">
          <SectionReveal className="grid gap-8 rounded-2xl border border-line bg-card p-5 sm:p-8 lg:grid-cols-[1fr_1.2fr]">
            <div className="min-w-0 self-center">
              <h2 className="h-section">Interview-ready <span className="accent">before</span> the interview.</h2>
              <p className="mt-4">Each batch gets extra sessions during the course, so you walk into a drive already knowing where you stand.</p>
              <a href="#placement-policy" className="link mt-5 inline-block">Read our placement policy →</a>
            </div>
            <ul className="grid min-w-0 gap-3 sm:grid-cols-2">
              {prep.map(([title, text]) => <li key={title} className="rounded-xl border border-line bg-band p-4"><h3 className="font-display text-lg font-semibold text-ink">{title}</h3><p className="mt-1 text-sm">{text}</p></li>)}
            </ul>
          </SectionReveal>
        </div>
      </section>

      {/* 5. Program */}
      <section className="section border-t border-line bg-band">
        <div className="wrap">
          <SectionTitle center eyebrow="What we provide" before="The Skylark" focus="Placement Assistance" after=" Program." />
          <StaggerList className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {program.map(([title, text], i) => (
              <StaggerItem key={title} className="rounded-xl border border-line bg-card p-5">
                <h3 className="h-card"><span className="accent">{i + 1}.</span> {title}</h3>
                <p className="mt-2 text-sm">{text}</p>
              </StaggerItem>
            ))}
          </StaggerList>
          <SectionReveal className="mt-4 rounded-xl border border-accent bg-card p-5">
            <h3 className="h-card"><span className="accent">7.</span> {programLast[0]}</h3>
            <p className="mt-2 text-sm">{programLast[1]}</p>
          </SectionReveal>
        </div>
      </section>

      {/* 6. Policy */}
      <section id="placement-policy" className="section">
        <div className="wrap">
          <SectionReveal className="rounded-2xl border border-line bg-card p-5 sm:p-8">
            <h2 className="h-section">The rules of our <span className="accent">placement policy.</span></h2>
            <ul className="mt-6 grid gap-x-8 md:grid-cols-2">
              {policy.map((p) => <li key={p} className="flex gap-3 border-t border-line py-3"><Check aria-hidden size={18} className="mt-1 shrink-0 text-accent-text" />{p}</li>)}
            </ul>
            <Link href="/placement-support" className="link mt-4 inline-block">Read the full placement support policy →</Link>
          </SectionReveal>
        </div>
      </section>

      {/* 7, 8. Stories and records */}
      <Stories />
      <Records />

      {/* 9. Team and desks */}
      <section className="section">
        <div className="wrap">
          <SectionTitle center eyebrow="Your placement team" before="The people behind your" focus="placement." />
          <div className="mt-10 grid gap-6">
            {team.map((t, i) => (
              <SectionReveal key={t.title}>
                <article className="grid overflow-hidden rounded-2xl border border-line bg-card md:grid-cols-[1fr_1.5fr]">
                  <div className={`relative min-h-56 ${i % 2 ? "md:order-2" : ""}`}><Image src={t.photo} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" /><span className="absolute bottom-2 left-2 rounded-sm bg-abyss/85 px-2 py-0.5 text-xs text-white">Stock photo</span></div>
                  <div className="min-w-0 p-5 sm:p-7">
                    <h3 className="h-card">{t.title}</h3>
                    <p className="label mt-1">{t.badge}</p>
                    <p className="mt-3">{t.bio}</p>
                    <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{t.focus.map((f) => <li key={f} className="flex items-center gap-2"><Check aria-hidden size={16} className="shrink-0 text-accent-text" />{f}</li>)}</ul>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 rounded-xl border border-line bg-band p-4">
            <a className="link inline-flex min-w-0 items-center gap-2 break-all" href={`mailto:${site.email}`}><Mail aria-hidden size={17} className="shrink-0" />{site.email}</a>
            <a className="link inline-flex items-center gap-2" href={site.phoneHref}><Phone aria-hidden size={17} />{site.phone}</a>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <div className="min-w-0">
              <SectionTitle before="Our placement" focus="success." />
              <p className="mt-4">Skylark has taught in Nigdi since {site.established}, with 10,000+ candidates trained and placed. The placement cell keeps one habit: tell students where they stand, then help them close the gap.</p>
            </div>
            <ul className="grid min-w-0 gap-3 self-end">
              <li className="rounded-xl border border-line bg-card p-4"><h3 className="font-display text-lg font-semibold text-ink">Placement desk</h3><p className="text-sm">Registration, job emails and drives.</p><p className="mt-1 flex gap-4 text-sm"><a className="link" href={`mailto:${site.email}?subject=Placement`}>Email</a><a className="link" href={site.phoneHref}>Call</a></p></li>
              <li className="rounded-xl border border-line bg-card p-4"><h3 className="font-display text-lg font-semibold text-ink">Student support & recruiter desk</h3><p className="text-sm">Course questions, and employers with openings for freshers.</p><p className="mt-1 flex gap-4 text-sm"><a className="link" href={`mailto:${site.email}?subject=${encodeURIComponent("Hiring requirement")}`}>Email a requirement</a><a className="link" href={site.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a></p></li>
            </ul>
          </div>
          <StaggerList className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {support.map(([title, text]) => <StaggerItem key={title} className="rounded-xl border border-line bg-card p-5"><h3 className="h-card">{title}</h3><p className="mt-2 text-sm">{text}</p></StaggerItem>)}
          </StaggerList>
        </div>
      </section>

      {/* 10. At a glance and philosophy */}
      <section className="section border-t border-line bg-band">
        <div className="wrap">
          <SectionTitle center before="Placements" focus="at a glance." />
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {["10,000+ Candidates Trained", `${site.partners}+ Hiring Companies`, `${years}+ Years Legacy`, `${site.googleRating}/5 Student Rating`, "Dedicated Mock Rounds", "Free Communication Coaching"].map((m) => <li key={m} className="rounded-xl border border-line bg-card p-4 text-center font-display font-semibold text-ink">{m}</li>)}
          </ul>
          <SectionReveal className="mt-10 grid items-center gap-8 rounded-2xl border border-line bg-card p-5 sm:p-8 lg:grid-cols-2">
            <blockquote className="min-w-0 font-serif text-2xl italic leading-snug text-ink md:text-3xl">
              Skylark Computer believes every trained student should join a company ready to write clean production code and grow for the long term.
            </blockquote>
            <figure className="min-w-0">
              <div className="grid grid-cols-3 gap-2">{mosaic.map((m) => <div key={m} className="relative aspect-square overflow-hidden rounded-md"><Image src={`/photos/${m}.jpg`} alt="" fill sizes="(min-width: 1024px) 180px, 30vw" className="object-cover" /></div>)}</div>
              <figcaption className="mt-2 text-xs text-muted">Stock photographs, for illustration.</figcaption>
            </figure>
          </SectionReveal>
          <StaggerList className="mt-6 grid gap-4 md:grid-cols-3">
            {philosophy.map(([title, text], i) => <StaggerItem key={title} className="border-t-2 border-accent pt-4"><span className="accent text-2xl">0{i + 1}</span><h3 className="h-card mt-1">{title}</h3><p className="mt-2 text-sm">{text}</p></StaggerItem>)}
          </StaggerList>
        </div>
      </section>

      {/* 11 to 14 */}
      <CompanyMarquee />
      <ReviewCarousel />
      <Faq />
      <Callback title="Invest in your future with" focus="skills that matter." items={commitments} />
    </>
  );
}
