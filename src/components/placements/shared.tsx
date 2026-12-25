import { SectionReveal } from "../ui/MotionPrimitives";

/** The heading of a section, or with `sub` of a block inside one. */
export function SectionTitle({ id, eyebrow, before, focus, after, intro, center, sub }: { id?: string; eyebrow?: string; before: string; focus: string; after?: string; intro?: string; center?: boolean; sub?: boolean }) {
  const Tag = sub ? "h3" : "h2";
  return (
    <SectionReveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="label mb-3">{eyebrow}</p>}
      <Tag id={id} className={sub ? "h-block" : "h-section"}>{before} <span className="accent">{focus}</span>{after}</Tag>
      {intro && <p className={sub ? "mt-2" : "mt-4"}>{intro}</p>}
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
