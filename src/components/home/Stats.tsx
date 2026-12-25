import { courses } from "@/data/courses";
import { stats } from "@/data/home";
import { site } from "@/data/site";
import { FormButton } from "../forms/FormButton";
import { AnimatedCounter, SectionReveal } from "../ui/MotionPrimitives";

export function Stats() {
  return (
    <section aria-label="Skylark in numbers" className="relative z-10 -mt-10">
      <div className="wrap">
        <SectionReveal className="bar flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-sm border border-line border-t-2 border-t-accent px-5 py-6 shadow-2xl sm:px-8">
          <dl className="grid min-w-0 flex-1 grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 md:grid-cols-5">
            {stats(new Date().getFullYear() - site.established, site.partners, courses.length).map((s) => (
              <div key={s.label} className="flex min-w-0 flex-col-reverse">
                <dt className="label text-slate-200">{s.label}</dt>
                <dd className="font-display text-3xl font-bold text-ink"><AnimatedCounter value={s.value} suffix={s.suffix} /></dd>
              </div>
            ))}
            <div className="flex min-w-0 flex-col-reverse">
              <dt className="label text-slate-200">Google Rating</dt>
              <dd className="font-display text-3xl font-bold text-ink">{site.googleRating} <span aria-hidden className="text-sm tracking-tight text-champagne">★★★★★</span></dd>
            </div>
          </dl>
          <FormButton formType="demo" label="BOOK DEMO" title="Book a free demo" className="btn btn-primary w-full lg:w-auto" />
        </SectionReveal>
      </div>
    </section>
  );
}
