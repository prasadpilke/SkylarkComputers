"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, pop } from "./MotionPrimitives";

export type Option = { value: string; label: string };

/** WAI-ARIA select-only combobox with a listbox popup. */
export function CustomSelect({ label, options, value, onChange, placeholder = "Choose one" }: {
  label: string; options: Option[]; value: string; onChange: (v: string) => void; placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const id = useId();
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const show = () => {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Tab") return setOpen(false);
    if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        setOpen(false);
      }
      return;
    }
    if (["ArrowDown", "ArrowUp", "Home", "End", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      if (!open) {
        show();
        if (e.key === "Home") setActive(0);
        if (e.key === "End") setActive(options.length - 1);
        return;
      }
      if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, options.length - 1));
      else if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
      else if (e.key === "Home") setActive(0);
      else if (e.key === "End") setActive(options.length - 1);
      else pick(active);
    } else if (e.key.length === 1) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 600 ? typed.current.text : "") + e.key.toLowerCase(), at: now };
      const i = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (i >= 0) {
        if (!open) show();
        setActive(i);
      }
    }
  };

  return (
    <div ref={root} className="relative min-w-0">
      <span id={`${id}-label`} className="mb-1 block text-[13px] font-semibold text-ink">{label}</span>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`field flex cursor-pointer items-center justify-between gap-2 text-left ${open ? "!border-accent" : ""}`}
      >
        <span className={`truncate ${selected ? "" : "text-muted"}`}>{selected?.label ?? placeholder}</span>
        <ChevronDown aria-hidden size={16} className={`shrink-0 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>{open && <motion.ul {...pop} ref={list} id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className="absolute inset-x-0 top-full z-30 mt-1 max-h-56 overflow-y-auto rounded-sm border border-field bg-card py-1 shadow-xl">
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${id}-${i}`}
            role="option"
            aria-selected={o.value === value}
            onPointerMove={() => setActive(i)}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => pick(i)}
            className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 border-l-2 px-3 py-2 text-sm text-ink ${i === active ? "border-accent bg-band" : "border-transparent"}`}
          >
            {o.label}
            {o.value === value && <Check aria-hidden size={15} className="shrink-0 text-accent-text" />}
          </li>
        ))}
      </motion.ul>}</AnimatePresence>
    </div>
  );
}
