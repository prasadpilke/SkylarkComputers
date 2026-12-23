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
import { AnimatePresence, motion, pop } from "../ui/MotionPrimitives";
import { Logo } from "./Logo";

const callback = { formType: "enquiry", label: "Request Callback", title: "Request a call back" } as const;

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
    `flex h-full items-center whitespace-nowrap border-b-2 text-[15px] font-medium ${isActive(href) ? "border-accent text-ink" : "border-transparent text-body hover:text-ink"}`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-card/90 backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Main" className="hidden h-full items-center gap-4 xl:gap-7 lg:flex">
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
        <div className="flex items-center gap-1">
          <div className="hidden whitespace-nowrap sm:block lg:hidden xl:block"><FormButton {...callback} /></div>
          <button type="button" className="flex size-11 cursor-pointer items-center justify-center text-ink lg:hidden" aria-expanded={drawer} aria-label={drawer ? "Close menu" : "Open menu"} onClick={() => setDrawer((m) => !m)}>
            {drawer ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      <AnimatePresence>{drawer && (
        <motion.div {...pop} className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-card lg:hidden" onKeyDown={(e) => e.key === "Escape" && setDrawer(false)}>
          <nav aria-label="Mobile" className="wrap divide-y divide-line pb-24">
            {nav.map((link) => (
              <div key={link.href}>
                <Link href={link.href} onClick={() => setDrawer(false)} className={`block border-l-2 py-3 pl-3 font-semibold ${isActive(link.href) ? "border-accent text-ink" : "border-transparent text-body"}`}>{link.label}</Link>
                {link.href === "/courses" && (
                  <div className="pb-2 pl-3">
                    {domains.map((d) => (
                      <div key={d.id} className="pt-2">
                        <p className="label">{d.name}</p>
                        <ul>{courses.filter((c) => c.domain === d.id).map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`} onClick={() => setDrawer(false)} className="flex items-center gap-3 py-1.5 text-sm"><CourseBadge course={c} />{c.title}</Link></li>)}</ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4"><FormButton {...callback} className="btn btn-primary w-full" /></div>
          </nav>
        </motion.div>
      )}</AnimatePresence>
    </header>
  );
}
