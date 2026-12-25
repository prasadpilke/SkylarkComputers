"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { LeadFlow, SENT_KEY } from "../forms/LeadFlow";
import { Modal } from "../ui/Modal";
import { AnimatePresence } from "../ui/MotionPrimitives";

const COUNT_KEY = "skylark:popup-count";

/** The contact section already shows a form. */
function readingContact() {
  const box = document.getElementById("contact")?.getBoundingClientRect();
  return !!box && box.top < window.innerHeight && box.bottom > 0;
}

function blocked() {
  return document.hidden || readingContact() || !!document.querySelector("[data-modal]") || !!document.activeElement?.matches("input, textarea, select, [role=combobox]");
}

export function FloatingStack() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    setOpen(false);
  }

  // Opens on its own after the interval, and again after each close. Skipped while someone is typing or after they have sent a form.
  useEffect(() => {
    if (open) return;
    let timer: number;
    const { intervalMs, maxPerSession } = site.enquiryPopup;
    const tick = () => {
      let count = 0;
      try {
        if (sessionStorage.getItem(SENT_KEY)) return;
        count = Number(sessionStorage.getItem(COUNT_KEY) ?? 0);
      } catch {}
      if (count >= maxPerSession) return;
      if (blocked()) {
        timer = window.setTimeout(tick, 5000);
        return;
      }
      try {
        sessionStorage.setItem(COUNT_KEY, String(count + 1));
      } catch {}
      setOpen(true);
    };
    timer = window.setTimeout(tick, intervalMs);
    return () => window.clearTimeout(timer);
  }, [open, pathname]);

  return (
    <aside aria-label="Contact shortcuts">
      <button type="button" onClick={() => setOpen(true)} className="vt-demo fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 cursor-pointer rounded-r-sm border border-l-0 border-gold bg-navy px-2 py-4 text-xs font-semibold uppercase tracking-widest text-champagne shadow-lg [writing-mode:vertical-rl] hover:bg-abyss min-[1360px]:block">Book Demo</button>

      <AnimatePresence>
        {open && (
          <Modal title="Request a call back" onClose={() => setOpen(false)}>
            <p className="mb-3 text-[13px] text-muted">Ask about courses, syllabus or a free demo class.</p>
            <LeadFlow formType="callback" />
          </Modal>
        )}
      </AnimatePresence>
    </aside>
  );
}
