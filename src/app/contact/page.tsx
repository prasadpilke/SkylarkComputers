import { SocialLinks } from "@/components/shell/SocialLinks";
import { LeadFlow } from "@/components/forms/LeadFlow";
import { SectionTitle } from "@/components/placements/shared";
import { Accordion } from "@/components/ui/Accordion";
import { faqSchema, JsonLd } from "@/components/ui/JsonLd";
import { SectionReveal, StaggerItem, StaggerList } from "@/components/ui/MotionPrimitives";
import { admissionSteps, contactFaqs, desks, routes } from "@/data/pages";
import { site } from "@/data/site";
import { meta } from "@/lib/meta";

export const metadata = meta("/contact", "Contact", `Call, WhatsApp or visit Skylark Computer. ${site.address}.`);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={faqSchema(contactFaqs)} />
      <section className="border-b border-line py-8">
        <div className="wrap">
          <h1 className="h-section">Contact and <span className="accent">admissions</span></h1>
          <p className="mt-2 max-w-2xl text-sm">Register for a batch below, or call <a className="link" href={site.phoneHref}>{site.phone}</a>.</p>
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-12">
            <div className="min-w-0 rounded-lg border border-line border-t-2 border-t-accent bg-card p-5 sm:p-6 lg:col-span-7">
              <h2 className="mb-3 text-xl font-semibold">Student Batch Registration</h2>
              <LeadFlow formType="registration" preferences />
            </div>
            <div className="min-w-0 rounded-lg border border-line bg-card p-5 sm:p-6 lg:col-span-5">
              <h2 className="text-xl font-semibold">Skylark Campus</h2>
              <address className="mt-3 not-italic">{site.address}</address>
              <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
                <div className="py-3"><dt className="text-muted">Phone and WhatsApp</dt><dd><a className="font-mono text-accent-text" href={site.phoneHref}>{site.phone}</a></dd></div>
                <div className="py-3"><dt className="text-muted">Email</dt><dd><a className="break-all font-mono text-accent-text" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
                {site.hours.rows.map((r) => <div key={r.days} className="py-3"><dt className="text-muted">Campus timings</dt><dd>{r.days}, {r.time}</dd></div>)}
              </dl>
              <ul className="mt-4 grid gap-1 text-sm">{["Teaching here since 2007", "Email verified enquiries", "Free demo before you enroll"].map((t) => <li key={t}><span aria-hidden className="mr-2 text-accent-text">✓</span>{t}</li>)}</ul>
              <SocialLinks className="mt-5" size={32} />
              <a className="btn btn-primary mt-5" href={site.directions} target="_blank" rel="noopener noreferrer">Get directions</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-band">
        <div className="wrap">
          <SectionTitle before="Admission and free demo in" focus="three steps." />
          <StaggerList className="mt-8 grid gap-4 md:grid-cols-3">
            {admissionSteps.map((s, i) => <StaggerItem key={s.title} className="card p-5"><p className="font-mono text-sm text-accent-text">0{i + 1}</p><h3 className="mt-2 text-lg font-semibold">{s.title}</h3><p className="mt-2 text-sm">{s.text}</p></StaggerItem>)}
          </StaggerList>
        </div>
      </section>

      <section className="section border-y border-line">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="min-w-0">
            <SectionTitle before="Finding the" focus="campus." />
            <ul className="mt-6 divide-y divide-line border-y border-line">{routes.map(([from, text]) => <li key={from} className="py-4"><h3 className="text-base font-semibold">{from}</h3><p className="mt-1 text-sm">{text}</p></li>)}</ul>
          </div>
          <SectionReveal className="min-w-0 rounded-lg border border-line bg-card p-2">
            <iframe title="Map to Skylark Computer in Pradhikaran, Nigdi" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-96 w-full rounded-md border-0" />
          </SectionReveal>
        </div>
      </section>

      <section className="section bg-band">
        <div className="wrap">
          <SectionTitle before="Department" focus="desks." />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {desks.map((d) => (
              <li key={d.name} className="card p-5">
                <h3 className="text-lg font-semibold">{d.name}</h3>
                <p className="mt-1 text-sm">{d.handles}</p>
                <p className="mt-3 flex gap-5 text-sm"><a className="link" href={site.phoneHref}>Call</a><a className="link" href={`mailto:${site.email}?subject=${encodeURIComponent(d.subject)}`}>Email</a></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="min-w-0"><SectionTitle before="Admissions and campus" focus="questions." /></div>
          <div className="min-w-0"><Accordion defaultOpen={0} items={contactFaqs.map((f) => ({ title: f.q, body: f.a }))} /></div>
        </div>
      </section>
    </>
  );
}
