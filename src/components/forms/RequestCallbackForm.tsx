import { LeadFlow } from "./LeadFlow";

/** The compact card used at the foot of pages. The same fields appear in the modals and the popup. */
export function RequestCallbackForm({ title = "Request Call Back", defaultCourse }: { title?: string; defaultCourse?: string }) {
  return (
    <div className="mx-auto w-full max-w-[420px] rounded-lg border border-line border-t-2 border-t-accent bg-card p-5 sm:p-6 lg:ml-auto lg:mr-0">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mb-3 mt-1 text-[13px] text-muted">We email a code to check your address, then call your mobile.</p>
      <LeadFlow formType="enquiry" defaultCourse={defaultCourse} />
    </div>
  );
}
