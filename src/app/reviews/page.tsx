import Link from "next/link";
import { Callback } from "@/components/home/Callback";
import { SectionTitle } from "@/components/placements/shared";
import { MessageCard } from "@/components/sections/MessageCard";
import { AnimatedCounter, StaggerItem, StaggerList } from "@/components/ui/MotionPrimitives";
import { messageNote, studentMessages } from "@/data/messages";
import { highlights } from "@/data/reviews";
import { site } from "@/data/site";
import { meta } from "@/lib/meta";

export const metadata = meta("/reviews", "Reviews", "What students of Skylark Computer, Nigdi, Pune wrote to their teacher after placements in Birlasoft, Capgemini and more, with her replies.");

export default function ReviewsPage() {
  return (
    <>
      <section className="border-b border-line py-14 md:py-20">
        <div className="wrap">
          <div className="min-w-0">
            <h1 className="h-hero">What students <span className="accent">say about us.</span></h1>
            <p className="mt-5 max-w-xl">Real messages from our students, in one place. You can also sit in a demo class and ask the students next to you.</p>
            <dl className="mt-7 flex flex-wrap gap-8">
              <div className="flex flex-col-reverse"><dt className="text-sm text-muted">Candidates trained</dt><dd className="font-display text-3xl font-bold text-ink"><AnimatedCounter value={10000} suffix="+" /></dd></div>
              <div className="flex flex-col-reverse"><dt className="text-sm text-muted">Years of teaching</dt><dd className="font-display text-3xl font-bold text-ink"><AnimatedCounter value={new Date().getFullYear() - site.established} suffix="+" /></dd></div>
              <div className="flex flex-col-reverse"><dt className="text-sm text-muted">Courses</dt><dd className="font-display text-3xl font-bold text-ink"><AnimatedCounter value={16} /></dd></div>
            </dl>
            <a className="link mt-5 inline-block text-sm" href={site.googleReviewUrl || site.googleSearch} target="_blank" rel="noopener noreferrer">{site.googleReviewUrl ? "Leave a Google review" : "Find us on Google"}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionTitle before="Messages from our" focus="students." intro={messageNote} />
          <StaggerList className="mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {studentMessages.map((m) => <StaggerItem key={m.name} className="card min-w-0 p-5"><MessageCard m={m} /></StaggerItem>)}
          </StaggerList>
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
