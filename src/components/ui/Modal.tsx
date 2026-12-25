"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, pop } from "./MotionPrimitives";

export function Modal({ title, onClose, children, wide, side }: { title: string; onClose: () => void; children: React.ReactNode; wide?: boolean; side?: "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    // On <html>: hiding the overflow of <body> would unstick the navbar.
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    const panel = ref.current!;
    panel.focus({ preventScroll: true });
    window.dispatchEvent(new Event("skylark:modal"));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) close.current();
      if (e.key !== "Tab") return;
      const items = panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([tabindex="-1"]), textarea, [tabindex="0"]');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = overflow;
      previous?.focus({ preventScroll: true });
      queueMicrotask(() => window.dispatchEvent(new Event("skylark:modal")));
    };
  }, []);

  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className={`fixed inset-0 z-[70] flex items-center bg-abyss/75 p-3 sm:p-6 ${side === "right" ? "justify-end" : "justify-center"}`} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div {...pop} ref={ref} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1} data-modal className={`max-h-full w-full ${wide ? "max-w-3xl" : "max-w-[420px]"} overflow-y-auto rounded-sm border border-line border-t-2 border-t-accent bg-card text-left outline-none`}>
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-3">
          <h2 id={id} className="min-w-0 text-xl font-semibold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-m-2 cursor-pointer p-2 text-muted hover:text-ink"><X size={20} /></button>
        </div>
        <div className="p-5">{children}</div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}
