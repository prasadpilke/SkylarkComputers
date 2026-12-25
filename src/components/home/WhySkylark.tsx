import { Check } from "lucide-react";
import { why } from "@/data/home";
import { site } from "@/data/site";
import { FormButton } from "../forms/FormButton";
import { SectionReveal, StaggerItem, StaggerList } from "../ui/MotionPrimitives";

export function WhySkylark() {
  return (
    <section className="section border-y border-line bg-canvas">
      <div className="wrap">
        <SectionReveal className="text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px]">
            Why <span className="text-champagne underline decoration-gold decoration-4 underline-offset-8">Skylark</span>
          </h2>
          <p className="h-sub mt-5">The two questions every student asks before paying fees.</p>
        </SectionReveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {why.map((block) => (
            <SectionReveal key={block.question} className="rounded-2xl border border-line bg-band p-5 sm:p-7">
              <h3 className="h-card">{block.question}</h3>
              <StaggerList className="mt-4">
                {block.points.map((p) => (
                  <StaggerItem key={p.title} className="flex gap-3 border-t border-line py-4">
                    <Check aria-hidden size={18} className="mt-1 shrink-0 text-champagne" />
                    <div className="min-w-0"><p className="meta">{p.title}</p><p className="mt-1">{p.text}</p></div>
                  </StaggerItem>
                ))}
              </StaggerList>
            </SectionReveal>
          ))}
        </div>
        <SectionReveal className="mt-8 flex flex-wrap justify-center gap-3">
          <FormButton formType="demo" label="Book Free Demo" title="Reserve your free demo seat" className="btn btn-primary px-8" />
          <a href={site.counselorHref} target="_blank" rel="noopener noreferrer" className="btn btn-quiet px-8">Talk to Counselor</a>
        </SectionReveal>
      </div>
    </section>
  );
}
