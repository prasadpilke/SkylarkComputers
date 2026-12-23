"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { courses, domains, type DomainId } from "@/data/courses";
import { AnimatePresence, motion } from "../ui/MotionPrimitives";
import { CourseBadge, domainIcons } from "./CourseIcon";

export function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const [domain, setDomain] = useState<DomainId>("programming");
  return (
    <div>
      <div className="grid max-h-[min(30rem,calc(100dvh-11rem))] grid-cols-[17rem_1fr] grid-rows-[minmax(0,1fr)]">
        <div className="scroll-thin min-h-0 overflow-y-auto border-r border-line p-3">
          <p className="label mb-2 px-1">Domains</p>
          <ul className="grid gap-1.5">
            {domains.map((d) => {
              const Icon = domainIcons[d.id];
              const on = d.id === domain;
              return (
                <li key={d.id}>
                  <button type="button" aria-pressed={on} onClick={() => setDomain(d.id)} onPointerEnter={(e) => e.pointerType === "mouse" && setDomain(d.id)} onFocus={() => setDomain(d.id)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold leading-snug text-white ${on ? "bg-linear-to-br from-[#8f6a22] to-[#6d4a0f]" : "bg-[#0c1b3a] hover:bg-[#132855]"}`}>
                    <Icon aria-hidden size={18} className="shrink-0" />{d.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="scroll-thin min-h-0 overflow-y-auto p-3">
          <p className="label mb-2 px-1">Courses</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul key={domain} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -6 }} transition={{ duration: 0.14 }} className="grid gap-2">
              {courses.filter((c) => c.domain === domain).map((c) => (
                <li key={c.slug}>
                  <Link href={`/courses/${c.slug}`} onClick={onNavigate} className="flex items-center gap-3 rounded-xl border border-line bg-card p-2.5 text-sm font-semibold uppercase leading-snug text-ink hover:border-accent">
                    <CourseBadge course={c} />{c.title}
                  </Link>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
      <p className="border-t border-line px-5 py-2 text-xs text-muted">Every course includes Communication Skills and a Domain Internship with Verified Certificate.</p>
      <Link href="/courses" onClick={onNavigate} className="flex items-center justify-between border-t border-line bg-band px-5 py-3 text-sm font-semibold text-ink hover:text-accent-text">
        Explore All IT Courses <ArrowRight aria-hidden size={16} />
      </Link>
    </div>
  );
}
