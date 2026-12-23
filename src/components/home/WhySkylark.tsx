import { BadgeCheck, Briefcase, CalendarClock, Code2, GraduationCap, MessagesSquare, MonitorSmartphone, UserCheck } from "lucide-react";
import { why } from "@/data/home";
import { FormButton } from "../forms/FormButton";
import { SectionReveal, StaggerItem, StaggerList } from "../ui/MotionPrimitives";

const icons = [GraduationCap, Code2, Briefcase, UserCheck, BadgeCheck, MessagesSquare, CalendarClock, MonitorSmartphone];

export function WhySkylark() {
  return (
    <section className="section border-y border-line bg-band">
      <div className="wrap">
        <SectionReveal className="text-center">
          <p className="label">Why Skylark</p>
          <h2 className="h-section mt-2">Your Journey from <span className="accent">Learning</span> to <span className="accent">Earning</span></h2>
        </SectionReveal>
        <StaggerList className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w, i) => {
            const Icon = icons[i];
            return (
              <StaggerItem key={w.title} className="border-t border-line py-5">
                <h3 className="flex items-center gap-2.5 text-lg font-semibold"><Icon aria-hidden size={19} className="shrink-0 text-accent-text" />{w.title}</h3>
                <p className="mt-2 text-sm leading-6">{w.text}</p>
              </StaggerItem>
            );
          })}
        </StaggerList>
        <SectionReveal className="mx-auto mt-10 max-w-2xl rounded-sm border border-accent bg-card px-6 py-8 text-center">
          <p className="text-sm">Ready to Start Your IT Career?</p>
          <p className="mt-1 font-display text-2xl font-semibold text-ink md:text-3xl">Book Your Free Demo Class Today!</p>
          <FormButton formType="demo" label="RESERVE MY SEAT NOW" title="Reserve your free demo seat" className="btn btn-primary mt-5 px-8" />
        </SectionReveal>
      </div>
    </section>
  );
}
