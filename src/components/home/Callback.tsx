import { commitments } from "@/data/home";
import { RequestCallbackForm } from "../forms/RequestCallbackForm";
import { SectionReveal } from "../ui/MotionPrimitives";

export function Callback({ title = "Invest in", focus = "skills that matter", items = commitments, course }: { title?: string; focus?: string; items?: { title: string; text: string }[]; course?: string }) {
  return (
    <section id="callback" className="section border-t border-line bg-band">
      <div className="wrap grid items-center gap-8 lg:grid-cols-12">
        <SectionReveal className="min-w-0 lg:col-span-7">
          <h2 className="h-section">{title} <span className="accent">{focus}</span></h2>
          <ul className="mt-6 border-t border-line">
            {items.map((c) => (
              <li key={c.title} className="border-b border-line py-4">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm">{c.text}</p>
              </li>
            ))}
          </ul>
        </SectionReveal>
        <SectionReveal className="min-w-0 lg:col-span-5">
          <RequestCallbackForm defaultCourse={course} />
        </SectionReveal>
      </div>
    </section>
  );
}
