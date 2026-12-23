import { FormButton } from "../forms/FormButton";
import { SectionReveal } from "../ui/MotionPrimitives";
import TechIconCloud from "./TechIconCloud";

export function Preparation() {
  return (
    <section className="section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <SectionReveal className="min-w-0">
          <h2 className="h-section ">One Institute, <span className="accent">Complete Practical Mastery</span>.</h2>
          <p className="mt-5 max-w-xl leading-8">From day one you write code and check why it works. Logic comes first, then Java and backend services, analytics with Python and Power BI, web and Android apps, and the database underneath them. Every course adds speaking practice and a domain internship, so you can build the work and also explain it.</p>
          <p className="mt-4 font-display text-xl font-semibold text-ink">Your software career starts here.</p>
          <FormButton formType="enquiry" label="Talk to Counselor" title="Talk to a counselor" className="btn btn-primary mt-6" />
        </SectionReveal>
        <SectionReveal className="min-w-0"><TechIconCloud /></SectionReveal>
      </div>
    </section>
  );
}
