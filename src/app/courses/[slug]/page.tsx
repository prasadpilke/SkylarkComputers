import { Download, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Syllabus } from "@/components/courses/Syllabus";
import { FormButton } from "@/components/forms/FormButton";
import { Callback } from "@/components/home/Callback";
import { CourseCard } from "@/components/home/CourseExplorer";
import { Accordion } from "@/components/ui/Accordion";
import { Heading, Table } from "@/components/ui/Blocks";
import { faqSchema, JsonLd } from "@/components/ui/JsonLd";
import { SectionReveal } from "@/components/ui/MotionPrimitives";
import { PageTransition } from "@/components/ui/PageTransition";
import { courses, domainName, getCourse } from "@/data/courses";
import { site } from "@/data/site";
import { meta } from "@/lib/meta";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Params) {
  const c = getCourse((await params).slug);
  return c ? meta(`/courses/${c.slug}`, `${c.title} in Nigdi, Pune`, c.shortSummary) : {};
}

const careerPack = [
  ["Communication and GD workshops", "Explain your project, write clear updates and take part in group discussions."],
  ["Domain internship", "A supervised project in your domain with sprint reviews and a demo."],
  ["Verified certificate", "Issued when the internship project is completed and reviewed."],
  ["Placement drive access", "Eligible students receive openings by email and attend drives. No job is guaranteed."],
];

export default async function CoursePage({ params }: Params) {
  const course = getCourse((await params).slug);
  if (!course) notFound();
  const related = [...courses.filter((c) => c.slug !== course.slug && c.domain === course.domain), ...courses.filter((c) => c.domain !== course.domain)].slice(0, 3);
  const url = `${site.url}/courses/${course.slug}`;
  const syllabus = { formType: "syllabus", defaultCourse: course.slug, title: "Download syllabus" } as const;

  return (
    <PageTransition>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Course", name: course.title, description: course.shortSummary, url, provider: { "@type": "EducationalOrganization", name: site.name, url: site.url } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", site.url], ["IT Courses", `${site.url}/#courses`], [course.title, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) }} />
      <JsonLd data={faqSchema(course.faqs)} />

      <section className="relative isolate overflow-hidden border-b border-line">
        <Image src={course.thumbnail.src} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-abyss/90" />
        <div className="wrap py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm"><Link href="/#courses" className="link">All Courses</Link> <span className="text-muted">/ {domainName(course.domain)}</span></nav>
          <h1 className="h-hero max-w-3xl">{course.title}</h1>
          <p className="mt-4 max-w-2xl text-lg">{course.shortSummary}</p>
          <p className="mt-5 font-mono text-[13px] uppercase tracking-wide text-slate-300">{course.duration} (indicative) | {course.mode} | Communication + Internship Included</p>
        </div>
      </section>

      <div className="wrap grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <aside aria-label="Enrol" className="min-w-0 lg:order-2">
          <div className="rounded-lg border border-line border-t-2 border-t-accent bg-card p-5 lg:sticky lg:top-28">
            <p className="font-display text-lg font-semibold text-ink">{course.covers}</p>
            <div className="mt-4 grid gap-3">
              <FormButton {...syllabus} label={<><Download aria-hidden size={15} /> Download Full Syllabus</>} />
              <FormButton formType="demo" defaultCourse={course.slug} label="Book Free Demo" title="Book a free demo" className="btn btn-quiet" />
            </div>
            <a href={site.phoneHref} className="mt-4 flex items-center gap-2 font-mono text-sm text-accent-text"><Phone aria-hidden size={15} />{site.phone}</a>
          </div>
        </aside>

        <div className="min-w-0 space-y-14">
          <SectionReveal>
            <Heading title={<>Course <span className="accent">overview</span></>} intro={course.longOverview} />
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">{course.highlights.map((h) => <li key={h} className="border-l-2 border-accent bg-card px-4 py-3 text-sm">{h}</li>)}</ul>
            <p className="mt-4 text-sm text-muted">Before you join: {course.prerequisites.join(". ")}.</p>
            <div className="mt-8"><Table caption="Skills before and after" head={["Where you start", "What you can do after"]} rows={course.beforeAfterOutcomes.map((o) => [<span key="b" className="font-normal text-muted">{o.before}</span>, <span key="a" className="text-ink">{o.after}</span>])} /></div>
          </SectionReveal>

          <SectionReveal>
            <Heading title={<>Syllabus, <span className="accent">module by module</span></>} />
            <div className="mt-6"><Syllabus modules={course.syllabusModules} /></div>
            <div className="mt-5"><FormButton {...syllabus} label="Download Detailed PDF Syllabus" className="btn btn-quiet" /></div>
          </SectionReveal>

          <SectionReveal>
            <Heading title={<>Three capstone <span className="accent">projects</span></>} />
            <ol className="mt-6 grid gap-4">
              {course.capstoneProjects.map((p, i) => (
                <li key={p.title} className="card p-5">
                  <h3 className="h-card"><span className="mr-3 font-mono text-sm text-accent-text">0{i + 1}</span>{p.title}</h3>
                  <dl className="mt-3 grid gap-2 text-sm">
                    {[["Problem", p.problem], ["Features", p.features], ["Data and API", p.deliverable]].map(([k, v]) => (
                      <div key={k} className="grid gap-x-4 sm:grid-cols-[7rem_1fr]"><dt className="font-semibold text-muted">{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                </li>
              ))}
            </ol>
          </SectionReveal>

          <SectionReveal>
            <Heading title={<>Tools and <span className="accent">lab setup</span></>} />
            <ul className="mt-6 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3">
              {course.toolsAndIDEs.map((t) => <li key={t} className="bg-card px-4 py-4 font-mono text-sm text-ink">{t}</li>)}
              {/* Fills the last row so the hairline grid has no bare patch. */}
              {Array.from({ length: (6 - (course.toolsAndIDEs.length % 6)) % 6 }, (_, i) => <li key={i} aria-hidden className={`bg-card ${i >= (2 - (course.toolsAndIDEs.length % 2)) % 2 ? "max-sm:hidden" : ""} ${i >= (3 - (course.toolsAndIDEs.length % 3)) % 3 ? "sm:hidden" : ""}`} />)}
            </ul>
          </SectionReveal>

          <SectionReveal>
            <Heading title={<>Career pack, <span className="accent">included</span></>} />
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">{careerPack.map(([t, text]) => <li key={t} className="card p-5"><h3 className="text-lg font-semibold">{t}</h3><p className="mt-1 text-sm">{text}</p></li>)}</ul>
          </SectionReveal>

          <div id="batches" data-anchor>
          <SectionReveal>
            <Heading title={<>Job roles and <span className="accent">batch timings</span></>} />
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">{course.targetJobRoles.map((r) => <li key={r} className="border-b border-accent font-semibold text-ink">{r}</li>)}</ul>
            <p className="mt-4 text-sm text-muted">These are roles to apply for, not promised jobs. Timings are indicative and confirmed at the demo.</p>
            <div className="mt-4"><Table caption="Batch timings" head={["Batch", "Days", "Time", "Demo"]} rows={course.batchSchedule.map((b) => [b.batch, b.days, b.time, <FormButton key="d" formType="demo" defaultCourse={course.slug} label="Reserve Demo" title={`Demo: ${b.batch}`} className="btn btn-quiet !px-3" />])} /></div>
          </SectionReveal>
          </div>

          <SectionReveal>
            <Heading title={<>Course <span className="accent">questions</span></>} />
            <div className="mt-6"><Accordion items={course.faqs.map((f) => ({ title: f.q, body: f.a }))} /></div>
          </SectionReveal>
        </div>
      </div>

      <section className="section border-t border-line bg-band">
        <div className="wrap">
          <Heading title={<>Related <span className="accent">courses</span></>} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((c) => <CourseCard key={c.slug} course={c} />)}</div>
        </div>
      </section>
      <Callback title="Talk to us about" focus="this course" course={course.slug} />
    </PageTransition>
  );
}
