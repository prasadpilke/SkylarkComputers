import { admissionSteps, contactFaqs, desks, routes } from "@/data/pages";
import { site } from "@/data/site";
import { LeadFlow } from "../forms/LeadFlow";
import { SectionTitle } from "../placements/shared";
import { SocialLinks } from "../shell/SocialLinks";
import { Accordion } from "../ui/Accordion";
import { StaggerItem, StaggerList } from "../ui/MotionPrimitives";
import { Tabs } from "../ui/Tabs";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section border-t border-line bg-band">
      <div className="wrap">
        <SectionTitle id="contact-title" eyebrow="Free demo before you enroll" before="Contact and" focus="admissions." />
        <p className="mt-4">Register for a batch below, or call <a className="link" href={site.phoneHref}>{site.phone}</a>.</p>
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 rounded-lg border border-line border-t-2 border-t-accent bg-card p-5 sm:p-6 lg:col-span-7">
            <h3 className="mb-3 text-xl font-semibold">Student Batch Registration</h3>
            <LeadFlow formType="registration" preferences topic="contact" />
          </div>
          <div className="min-w-0 rounded-lg border border-line bg-card p-5 sm:p-6 lg:col-span-5">
            <h3 className="text-xl font-semibold">Skylark Campus</h3>
            <address className="mt-3 not-italic">{site.address}</address>
            <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
              <div className="py-3"><dt className="text-muted">Phone and WhatsApp</dt><dd><a className="font-mono text-accent-text" href={site.phoneHref}>{site.phone}</a></dd></div>
              <div className="py-3"><dt className="text-muted">Email</dt><dd><a className="break-all font-mono text-accent-text" href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              {site.hours.rows.map((r) => <div key={r.days} className="py-3"><dt className="text-muted">Campus timings</dt><dd>{r.days}, {r.time}</dd></div>)}
            </dl>
            <SocialLinks className="mt-5" size={32} />
            <a className="btn btn-primary mt-5" href={site.directions} target="_blank" rel="noopener noreferrer">Get directions</a>
          </div>
        </div>

        <div className="mt-14">
          <Tabs label="Visiting and admissions" tabs={[
            {
              label: "Find the campus",
              content: (
                <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
                  <ul className="min-w-0 divide-y divide-line border-y border-line">{routes.map(([from, text]) => <li key={from} className="py-4"><h4 className="text-base font-semibold">{from}</h4><p className="mt-1 text-sm">{text}</p></li>)}</ul>
                  <div className="min-w-0 rounded-lg border border-line bg-card p-2">
                    <iframe title="Map to Skylark Computer in Pradhikaran, Nigdi" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full rounded-md border-0" />
                  </div>
                </div>
              ),
            },
            {
              label: "How to join",
              content: (
                <>
                  <SectionTitle sub before="Admission and free demo in" focus="three steps." />
                  <StaggerList className="mt-6 grid gap-4 md:grid-cols-3">
                    {admissionSteps.map((s, i) => <StaggerItem key={s.title} className="card p-5"><p className="font-mono text-sm text-accent-text">0{i + 1}</p><h4 className="mt-2 text-lg font-semibold">{s.title}</h4><p className="mt-2 text-sm">{s.text}</p></StaggerItem>)}
                  </StaggerList>
                </>
              ),
            },
            {
              label: "Department desks",
              content: (
                <ul className="grid gap-4 md:grid-cols-3">
                  {desks.map((d) => (
                    <li key={d.name} className="card p-5">
                      <h4 className="text-lg font-semibold">{d.name}</h4>
                      <p className="mt-1 text-sm">{d.handles}</p>
                      <p className="mt-3 flex gap-5 text-sm"><a className="link" href={site.phoneHref}>Call</a><a className="link" href={`mailto:${site.email}?subject=${encodeURIComponent(d.subject)}`}>Email</a></p>
                    </li>
                  ))}
                </ul>
              ),
            },
            {
              label: "Questions",
              content: (
                <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr]">
                  <div className="min-w-0"><SectionTitle sub before="Admissions and campus" focus="questions." /></div>
                  <div className="min-w-0"><Accordion defaultOpen={0} items={contactFaqs.map((f) => ({ title: f.q, body: f.a }))} /></div>
                </div>
              ),
            },
          ]} />
        </div>
      </div>
    </section>
  );
}
