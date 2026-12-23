"use client";

import { MessageSquare, Phone, Plus, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { LeadFlow, SENT_KEY } from "../forms/LeadFlow";
import { Modal } from "../ui/Modal";
import { AnimatePresence, motion, pop } from "../ui/MotionPrimitives";

const COUNT_KEY = "skylark:popup-count";
const btn = "flex size-12 items-center justify-center rounded-full border border-gold bg-navy text-champagne shadow-lg hover:bg-abyss";

function blocked() {
  return document.hidden || !!document.querySelector("[data-modal]") || !!document.activeElement?.matches("input, textarea, select, [role=combobox]");
}

export function FloatingStack() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const pathname = usePathname();
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    setOpen(false);
    setMenu(false);
  }

  // Opens on its own after the interval, and again after each close. Skipped while someone is typing or after they have sent a form.
  useEffect(() => {
    if (open || pathname === "/contact") return;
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

  const wa = <svg aria-hidden viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M12 2a10 10 0 00-8.600 15l-1.300 4.800 4.900-1.300A10 10 0 1012 2zm0 18.200c-1.500 0-3-.4-4.200-1.200l-.3-.2-2.900.8.8-2.800-.2-.3A8.200 8.200 0 1112 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.700 6.700 0 01-3.300-2.9c-.2-.4.200-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.200 5 5 0 001.1 2.7 11.500 11.500 0 004.4 3.9c1.6.7 2.3.7 3.1.6.5-.1 1.5-.6 1.7-1.200s.2-1.100.2-1.200z" /></svg>;

  return (
    <aside aria-label="Contact shortcuts">
      <button type="button" onClick={() => setOpen(true)} className="fixed left-0 top-1/2 z-40 hidden -translate-y-1/2 cursor-pointer rounded-r-sm border border-l-0 border-gold bg-navy px-2 py-4 text-xs font-semibold uppercase tracking-widest text-champagne shadow-lg [writing-mode:vertical-rl] hover:bg-abyss min-[1360px]:block">Book Demo</button>

      <div className="fixed bottom-4 right-3 z-[60] flex flex-col items-center gap-2">
        <AnimatePresence>
          {menu && (
            <motion.div {...pop} className="flex flex-col gap-2">
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Skylark" className={btn}>{wa}</a>
              <a href={site.phoneHref} aria-label="Call Skylark" className={btn}><Phone size={19} /></a>
              <button type="button" aria-label="Enquiry form" onClick={() => { setOpen(true); setMenu(false); }} className={`${btn} cursor-pointer`}><MessageSquare size={20} /></button>
            </motion.div>
          )}
        </AnimatePresence>
        <button type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Contact options" className={`${btn} !size-14 cursor-pointer !bg-champagne !text-abyss`}>{menu ? <X size={24} /> : <Plus size={24} />}</button>
      </div>

      <AnimatePresence>
        {open && (
          <Modal title="Request a call back" onClose={() => setOpen(false)}>
            <p className="mb-3 text-[13px] text-muted">Ask about courses, syllabus or a free demo class.</p>
            <LeadFlow formType="enquiry" />
          </Modal>
        )}
      </AnimatePresence>
    </aside>
  );
}
