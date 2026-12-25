"use client";

import { useId, useRef, useState } from "react";

/** Keeps the single page short. Every panel is in the HTML from the start, so search engines read them all. */
export function Tabs({ label, tabs }: { label: string; tabs: { label: string; content: React.ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const show = (i: number) => {
    setActive(i);
    // On a phone the row scrolls sideways, so bring the chosen tab into view.
    buttons.current[i]?.scrollIntoView({ block: "nearest", inline: "center" });
  };
  const move = (i: number) => {
    const next = (i + tabs.length) % tabs.length;
    show(next);
    buttons.current[next]?.focus({ preventScroll: true });
  };
  return (
    <div>
      <div role="tablist" aria-label={label} className="scroll-thin flex overflow-x-auto border-b border-line" onKeyDown={(e) => {
        const to = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: -1 }[e.key];
        if (to === undefined) return;
        e.preventDefault();
        move(to);
      }}>
        {tabs.map((t, i) => (
          <button key={t.label} ref={(el) => { buttons.current[i] = el; }} type="button" role="tab" id={`${id}-t${i}`} aria-selected={i === active} aria-controls={`${id}-p${i}`} tabIndex={i === active ? 0 : -1} onClick={() => show(i)} className={`relative min-h-12 shrink-0 cursor-pointer whitespace-nowrap px-4 text-[15px] font-semibold transition-colors -outline-offset-2 sm:px-5 ${i === active ? "text-accent-text" : "text-body hover:text-ink"}`}>
            {t.label}
            <span aria-hidden className={`absolute inset-x-0 bottom-0 h-[3px] rounded-t-full bg-accent transition-transform duration-300 ease-out ${i === active ? "" : "scale-x-0"}`} />
          </button>
        ))}
      </div>
      {tabs.map((t, i) => <div key={t.label} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== active} className="panel-in pt-9">{t.content}</div>)}
    </div>
  );
}
