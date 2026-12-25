"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { courses, domains } from "@/data/courses";
import { CourseBadge } from "../courses/CourseIcon";
import { MegaMenu } from "../courses/MegaMenu";
import { nav } from "@/data/site";
import { useActiveSection } from "@/lib/useActiveSection";
import { FormButton } from "../forms/FormButton";
import { NavSearch } from "./NavSearch";
import { AnimatePresence, ease, motion, pop } from "../ui/MotionPrimitives";
import { Logo } from "./Logo";

const callback = { formType: "callback", label: "Request Callback", title: "Request a call back" } as const;
const gold = "bg-gradient-to-r from-[#f2d98d] to-gold text-abyss";
const cta = `btn border-champagne ${gold} hover:brightness-110`;

export function Navbar() {
  const pathname = usePathname();
  const active = useActiveSection(pathname);
  const [drawer, setDrawer] = useState(false);
  const [mega, setMega] = useState(false);
  const [path, setPath] = useState(pathname);
  const trigger = useRef<HTMLButtonElement>(null);
  if (path !== pathname) {
    setPath(pathname);
    setDrawer(false);
    setMega(false);
  }
  const item = (id: string) => `relative isolate flex h-10 items-center whitespace-nowrap rounded-full text-[15px] font-semibold transition-colors duration-200 ${active === id ? "text-abyss" : "hover:bg-white/10"}`;
  // One pill that slides to the section on screen.
  const pill = <motion.span aria-hidden layoutId="nav-pill" transition={{ duration: 0.35, ease }} className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#f2d98d] to-gold" />;
  const current = (id: string) => (active === id ? "location" as const : undefined);

  return (
    // `layoutRoot` keeps the pill in place while the page scrolls under the sticky bar.
    <motion.header layoutRoot className="bar vt-header sticky top-0 z-50 border-b-2 border-gold/70 shadow-[0_8px_28px_rgba(6,14,31,0.45)]">
      <div className="mx-auto flex h-[calc(var(--bar-height)-2px)] w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
        <Logo nameClass="max-[299px]:hidden lg:max-xl:hidden" />
        <nav aria-label="Main" className="hidden h-full items-center lg:flex xl:gap-1">
          {nav.map((link) =>
            link.id !== "courses" ? (
              <Link key={link.id} href={link.href} className={`${item(link.id)} px-3`} aria-current={current(link.id)}>{active === link.id && pill}{link.label}</Link>
            ) : (
              <div
                key={link.id}
                className="flex h-full items-center"
                onPointerEnter={(e) => e.pointerType === "mouse" && setMega(true)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setMega(false)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMega(false)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setMega(false);
                    trigger.current?.focus();
                  }
                }}
              >
                <div className={item(link.id)}>
                  {active === link.id && pill}
                  <Link href={link.href} onClick={() => setMega(false)} className="flex h-full items-center rounded-l-full pl-3" aria-current={current(link.id)}>{link.label}</Link>
                  <button ref={trigger} type="button" aria-label="Course menu" aria-expanded={mega} aria-controls="mega-menu" onClick={(e) => setMega((m) => (e.detail && (e.nativeEvent as PointerEvent).pointerType === "mouse" ? true : !m))} className="flex h-full min-w-7 cursor-pointer items-center justify-center rounded-r-full pr-1.5">
                    <ChevronDown aria-hidden size={15} className={`transition-transform duration-150 ${mega ? "rotate-180" : ""}`} />
                  </button>
                </div>
                <AnimatePresence>{mega && <motion.div {...pop} id="mega-menu" className="absolute left-4 top-full w-[min(780px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-line bg-card text-body shadow-2xl xl:left-[calc(50%-520px)]">
                  <MegaMenu onNavigate={() => setMega(false)} />
                </motion.div>}</AnimatePresence>
              </div>
            ),
          )}
        </nav>
        <div className="flex items-center gap-3">
          <NavSearch className="hidden w-44 lg:block xl:w-40 min-[84rem]:w-48 min-[88rem]:w-56" />
          <div className="hidden whitespace-nowrap sm:block lg:hidden xl:block"><FormButton {...callback} className={cta} /></div>
          <button type="button" className="flex size-11 cursor-pointer items-center justify-center rounded-lg text-champagne hover:bg-white/10 lg:hidden" aria-expanded={drawer} aria-label={drawer ? "Close menu" : "Open menu"} onClick={() => setDrawer((m) => !m)}>
            {drawer ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>
      {/* Laid over the page, not in it, so closing it does not move the section being scrolled to. */}
      <AnimatePresence>{drawer && (
        <motion.div {...pop} className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--bar-height))] overflow-y-auto overscroll-contain border-b-2 border-gold/70 bg-[#0c1c3c] shadow-2xl lg:hidden" onKeyDown={(e) => e.key === "Escape" && setDrawer(false)}>
          <div className="wrap pt-3"><NavSearch inline onNavigate={() => setDrawer(false)} /></div>
          <nav aria-label="Mobile" className="wrap pb-10 pt-2">
            {nav.map((link) => (
              <div key={link.id} className="border-b border-edge py-1">
                <Link href={link.href} onClick={() => setDrawer(false)} aria-current={current(link.id)} className={`block rounded-lg px-3 py-3 font-semibold ${active === link.id ? gold : "hover:bg-white/10"}`}>{link.label}</Link>
                {link.id === "courses" && (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold hover:bg-white/10 [&::-webkit-details-marker]:hidden">All {courses.length} courses<ChevronDown aria-hidden size={18} className="transition-transform group-open:rotate-180" /></summary>
                    <div className="pb-2 pl-3">
                      {domains.map((d) => (
                        <div key={d.id} className="pt-2">
                          <p className="text-[13px] font-bold uppercase tracking-widest text-champagne">{d.name}</p>
                          <ul>{courses.filter((c) => c.domain === d.id).map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`} onClick={() => setDrawer(false)} className="flex items-center gap-3 py-1.5 text-sm"><CourseBadge course={c} />{c.title}</Link></li>)}</ul>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            ))}
            <div className="pt-4"><FormButton {...callback} className={`${cta} w-full`} /></div>
          </nav>
        </motion.div>
      )}</AnimatePresence>
    </motion.header>
  );
}
