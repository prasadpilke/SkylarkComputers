import { SectionReveal } from "../ui/MotionPrimitives";

export function SectionTitle({ eyebrow, before, focus, after, intro, center }: { eyebrow?: string; before: string; focus: string; after?: string; intro?: string; center?: boolean }) {
  return (
    <SectionReveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="label mb-3">{eyebrow}</p>}
      <h2 className="h-section">{before} <span className="accent">{focus}</span>{after}</h2>
      {intro && <p className="mt-4">{intro}</p>}
    </SectionReveal>
  );
}

/** Drawn initials, so no real person's photograph stands in for a sample student. */
export function Avatar({ name, size = "size-24 text-2xl" }: { name: string; size?: string }) {
  return (
    <span aria-hidden className={`flex shrink-0 items-center justify-center rounded-full border-2 border-accent bg-navy font-display font-semibold text-champagne ${size}`}>
      {name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
    </span>
  );
}

export const SampleChip = ({ text = "Sample" }: { text?: string }) => (
  <span className="rounded-sm border border-dashed border-field px-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{text}</span>
);
