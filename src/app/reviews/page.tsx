import Link from "next/link";
import { Callback } from "@/components/home/Callback";
import { SectionTitle } from "@/components/placements/shared";
import { ReviewWall } from "@/components/sections/ReviewWall";
import { VideoGallery } from "@/components/sections/VideoGallery";
import { AnimatedCounter, SectionReveal, StaggerItem, StaggerList } from "@/components/ui/MotionPrimitives";
import { stories } from "@/data/placements";
import { highlights, ratingBars } from "@/data/reviews";
import { site } from "@/data/site";
import { meta } from "@/lib/meta";

export const metadata = meta("/reviews", "Reviews", "Student feedback, stories and ratings for Skylark Computer, Nigdi.");

export default function ReviewsPage() {
  return (
    <>
      <section className="border-b border-line py-14 md:py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0">
            <h1 className="h-hero">What students <span className="accent">say about us.</span></h1>
            <p className="mt-5 max-w-xl">Ratings, written feedback and student journeys in one place. You can also sit in a demo class and ask the students next to you.</p>
            <dl className="mt-7 flex flex-wrap gap-8">
              <div className="flex flex-col-reverse"><dt className="text-sm text-muted">Candidates trained</dt><dd className="font-display text-3xl font-bold text-ink"><AnimatedCounter value={10000} suffix="+" /></dd></div>
              <div className="flex flex-col-reverse"><dt className="text-sm text-muted">Years of teaching</dt><dd className="font-display text-3xl font-bold text-ink"><AnimatedCounter value={new Date().getFullYear() - site.established} suffix="+" /></dd></div>
              <div className="flex flex-col-reverse"><dt className="text-sm text-muted">Courses</dt><dd className="font-display text-3xl font-bold text-ink"><AnimatedCounter value={16} /></dd></div>
            </dl>
            <a className="link mt-5 inline-block text-sm" href={site.googleReviewUrl || site.googleSearch} target="_blank" rel="noopener noreferrer">{site.googleReviewUrl ? "Leave a Google review" : "Find us on Google"}</a>
          </div>
          <SectionReveal className="min-w-0 rounded-lg border border-line border-t-2 border-t-accent bg-card p-6">
            <p className="font-display text-5xl font-bold text-ink">{site.googleRating}<span className="text-2xl text-muted">/5</span></p>
            <p className="text-sm text-muted">Overall student rating <span aria-hidden className="text-accent">★★★★★</span></p>
            <ul className="mt-4 space-y-2">
              {ratingBars.map(([star, pct]) => (
                <li key={star} className="grid grid-cols-[3.5rem_1fr_3rem] items-center gap-3 font-mono text-xs">
                  <span>{star} star</span>
                  <span aria-hidden className="h-2 overflow-hidden rounded-full bg-line"><span className="block h-full bg-accent" style={{ width: `${pct}%` }} /></span>
                  <span className="text-right">{pct}%</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[13px] text-muted">The split by star is illustrative.</p>
          </SectionReveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionTitle before="Reviews by" focus="course." intro="These are sample reviews that show how the wall works. They are not real students' words." />
          <div className="mt-8"><ReviewWall /></div>
        </div>
      </section>

      <section className="section border-y border-line bg-band">
        <div className="wrap">
          <SectionTitle before="Student" focus="stories." intro="Sample journeys, ready for recorded interviews." />
          <VideoGallery items={[...stories.map((s) => ({ title: `Sample story: ${s.title}`, photo: s.photo, note: s.summary })), { title: "Sample story: From SQL basics to tuning queries", photo: "/photos/mysql.jpg", note: "A student learns to read execution plans and explain an index." }]} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionTitle before="What students" focus="highlight most." />
          <StaggerList className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => <StaggerItem key={h.title} className="card p-5"><h3 className="text-lg font-semibold">{h.title}</h3><p className="mt-2 text-sm">{h.text}</p></StaggerItem>)}
          </StaggerList>
        </div>
      </section>

      <section className="border-t border-line bg-band py-10">
        <div className="wrap flex flex-wrap items-center justify-between gap-4">
          <p className="h-card">See where the preparation leads: roles, companies and the placement process.</p>
          <Link href="/placements" className="btn btn-primary">Go to Placements</Link>
        </div>
      </section>

      <Callback />
    </>
  );
}
