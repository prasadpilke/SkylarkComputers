"use client";

import { ArrowRight, LayoutGrid, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { courses, domains, type Course, type DomainId } from "@/data/courses";
import { coursePhoto } from "@/data/media";
import { site } from "@/data/site";
import { CourseBadge, domainIcons } from "../courses/CourseIcon";
import { FormButton } from "../forms/FormButton";
import { AnimatePresence, motion, pop } from "../ui/MotionPrimitives";

const tabs: { id: DomainId | "all"; name: string }[] = [{ id: "all", name: "All Popular IT Courses" }, ...domains];

export function CourseCard({ course: c }: { course: Course }) {
  return (
    <article className="card group relative flex h-full min-w-0 flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden"><Image src={coursePhoto[c.slug].src} alt={coursePhoto[c.slug].alt} fill sizes="(min-width: 1280px) 320px, (min-width: 640px) 45vw, 90vw" className="object-cover transition-transform duration-300 group-hover:scale-105" /></div>
      <div className="flex flex-1 flex-col p-4">
        <CourseBadge course={c} className="mb-3" />
        <h3 className="h-card">
          {/* The stretched link makes the whole card clickable. */}
          <Link href={`/courses/${c.slug}`} className="after:absolute after:inset-0">{c.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6">{c.shortSummary}</p>
        <p className="mt-3 font-mono text-[11px] uppercase leading-5 tracking-wide text-muted">{c.duration} (indicative) | Classroom &amp; Hybrid | Internship &amp; Soft Skills Included</p>
        <p className="mt-2 text-sm"><span aria-hidden className="text-accent">★★★★★</span> <span className="font-semibold text-ink">{site.googleRating}</span> <span className="text-muted">institute rating</span></p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
          <div className="relative z-10"><FormButton formType="syllabus" defaultCourse={c.slug} label="Download Syllabus" title={`Syllabus: ${c.title}`} className="btn btn-quiet !px-3" /></div>
          <span aria-hidden className="flex items-center gap-1 text-sm font-semibold text-accent-text">View Details <ArrowRight size={15} /></span>
        </div>
      </div>
    </article>
  );
}

export function CourseExplorer({ only }: { only?: string[] }) {
  const [tab, setTab] = useState<DomainId | "all">("all");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const found = courses.filter((c) =>
    (!only || only.includes(c.slug)) && (tab === "all" || c.domain === tab) && (!q || [c.title, c.covers, c.shortSummary, ...c.toolsAndIDEs].join(" ").toLowerCase().includes(q)),
  );

  return (
    <div>
      <label className="relative mx-auto block max-w-xl">
        <span className="sr-only">Search courses</span>
        <Search aria-hidden size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search courses: C++, Java, Spring Boot, Python, React, MySQL..." className="field !pl-11" />
      </label>
      <div className="mt-8 grid gap-6 lg:grid-cols-[17rem_1fr]">
        <div role="group" aria-label="Course categories" className="flex min-w-0 gap-2 overflow-x-auto pb-1 lg:sticky lg:top-24 lg:flex-col lg:self-start">
          {tabs.map((t) => {
            const Icon = t.id === "all" ? LayoutGrid : domainIcons[t.id];
            return (
            <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)} className={`flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-white lg:whitespace-normal ${tab === t.id ? "bg-linear-to-br from-[#8f6a22] to-[#6d4a0f]" : "bg-[#0c1b3a] hover:bg-[#132855]"}`}>
              <Icon aria-hidden size={18} className="shrink-0" />{t.name}
            </button>
            );
          })}
        </div>
        <div className="min-w-0">
          <p role="status" className="sr-only">{found.length} courses shown</p>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {found.map((c) => (
                <motion.li key={c.slug} layout {...pop} className="min-w-0">
                  <CourseCard course={c} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          {!found.length && <p className="border border-dashed border-field p-6 text-sm">No course matches that search. Try Java, Python or MySQL, or call {site.phone}.</p>}
        </div>
      </div>
    </div>
  );
}
