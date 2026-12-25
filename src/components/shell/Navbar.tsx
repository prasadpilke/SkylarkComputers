"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { courses, domains } from "@/data/courses";
import { CourseBadge } from "../courses/CourseIcon";
import { MegaMenu } from "../courses/MegaMenu";
import { nav } from "@/data/site";
import { FormButton } from "../forms/FormButton";
import { NavSearch } from "./NavSearch";
import { AnimatePresence, motion, pop } from "../ui/MotionPrimitives";
import { Logo } from "./Logo";

const callback = { formType: "callback", label: "Request Callback", title: "Request a call back" } as const;
const cta = "btn border-champagne bg-gradient-to-r from-[#F2D98D] to-gold text-abyss hover:brightness-110";

export function Navbar() {
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [mega, setMega] = useState(false);
  const [path, setPath] = useState(pathname);
  const trigger = useRef<HTMLButtonElement>(null);
  if (path !== pathname) {
    setPath(pathname);
    setDrawer(false);
    setMega(false);
  }
  const isActive = (href: string) => pathname.startsWith(href);
  const linkClass = (href: string) =>
    `flex h-full items-center whitespace-nowrap border-b-2 text-[15px] font-semibold transition-colors ${isActive(href) ? "border-champagne text-champagne" : "border-transparent text-[#F8F1DE] hover:border-champagne hover:text-champagne"}`;

  return (
    <header className="sticky top-0 z-50 border-b-2 border-gold/60 bg-gradient-to-r from-[#060E1F] via-[#0C1C3C] to-[#13294F] shadow-[0_8px_28px_rgba(6,14,31,0.5)]">
      <div className="mx-auto flex h-[72px] w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-[84px]">
        <Logo nameClass="max-[359px]:hidden lg:max-xl:hidden" />
        <nav aria-label="Main" className="hidden h-full items-center gap-4 lg:flex xl:gap-5 min-[85rem]:gap-7">
          {nav.map((link) =>
            link.href !== "/courses" ? (
              <Link key={link.href} href={link.href} className={linkClass(link.href)} aria-current={isActive(link.href) ? "page" : undefined}>{link.label}</Link>
            ) : (
              <div
                key={link.href}
                className="h-full"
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
                <button ref={trigger} type="button" aria-expanded={mega} aria-controls="mega-menu" onClick={(e) => setMega((m) => (e.detail && (e.nativeEvent as PointerEvent).pointerType === "mouse" ? true : !m))} className={`${linkClass(link.href)} cursor-pointer gap-1`}>
                  {link.label}
                  <ChevronDown aria-hidden size={15} className={`transition-transform duration-150 ${mega ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>{mega && <motion.div {...pop} id="mega-menu" className="absolute left-4 top-full w-[min(780px,calc(100vw-2rem))] overflow-hidden rounded-xl border border-line bg-card shadow-2xl xl:left-[calc(50%-520px)]">
                  <MegaMenu onNavigate={() => setMega(false)} />
                </motion.div>}</AnimatePresence>
              </div>
            ),
          )}
        </nav>
        <div className="flex items-center gap-3">
          <NavSearch className="hidden w-48 lg:block min-[85rem]:w-64" />
          <div className="hidden whitespace-nowrap sm:block lg:hidden xl:block"><FormButton {...callback} className={cta} /></div>
          <button type="button" className="flex size-11 cursor-pointer items-center justify-center text-champagne lg:hidden" aria-expanded={drawer} aria-label={drawer ? "Close menu" : "Open menu"} onClick={() => setDrawer((m) => !m)}>
            {drawer ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <AnimatePresence>{drawer && (
        <motion.div {...pop} className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-edge bg-[#0C1C3C] text-[#F8F1DE] lg:hidden" onKeyDown={(e) => e.key === "Escape" && setDrawer(false)}>
          <div className="wrap pt-3"><NavSearch inline onNavigate={() => setDrawer(false)} /></div>
          <nav aria-label="Mobile" className="wrap divide-y divide-edge pb-24">
            {nav.map((link) => (
              <div key={link.href}>
                <Link href={link.href} onClick={() => setDrawer(false)} className={`block border-l-2 py-3 pl-3 font-semibold ${isActive(link.href) ? "border-champagne text-champagne" : "border-transparent"}`}>{link.label}</Link>
                {link.href === "/courses" && (
                  <div className="pb-2 pl-3">
                    {domains.map((d) => (
                      <div key={d.id} className="pt-2">
                        <p className="text-[13px] font-bold uppercase tracking-widest text-champagne">{d.name}</p>
                        <ul>{courses.filter((c) => c.domain === d.id).map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`} onClick={() => setDrawer(false)} className="flex items-center gap-3 py-1.5 text-sm"><CourseBadge course={c} />{c.title}</Link></li>)}</ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4"><FormButton {...callback} className={`${cta} w-full`} /></div>
          </nav>
        </motion.div>
      )}</AnimatePresence>
    </header>
  );
}
