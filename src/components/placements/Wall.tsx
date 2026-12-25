"use client";

import { Search } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { logoFor, monthGroup, months, placed, tracks, type Placed } from "@/data/placements";
import { FormButton } from "../forms/FormButton";
import { Modal } from "../ui/Modal";
import { AnimatePresence, motion, pop } from "../ui/MotionPrimitives";
import { Avatar, SampleChip, SectionTitle } from "./shared";

const FIRST = 10;

function Tabs({ label, options, value, onChange, count }: { label: string; options: readonly string[]; value: string; onChange: (v: string) => void; count: (v: string) => number }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap justify-center gap-2">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)} className={`cursor-pointer rounded-md border px-3.5 py-2 text-sm font-semibold ${value === o ? "border-transparent bg-linear-to-br from-[#8f6a22] to-[#6d4a0f] text-white" : "border-field bg-card text-ink hover:border-accent"}`}>
          {o} <span className={`font-mono text-xs ${value === o ? "text-white" : "text-muted"}`}>{count(o)}</span>
        </button>
      ))}
    </div>
  );
}

export function Wall() {
  const [query, setQuery] = useState("");
  const [month, setMonth] = useState("All months");
  const [track, setTrack] = useState("All tracks");
  const [limit, setLimit] = useState(FIRST);
  const [open, setOpen] = useState<Placed | null>(null);

  const q = query.trim().toLowerCase();
  const byQuery = placed.filter((p) => !q || `${p.name} ${p.role} ${p.company}`.toLowerCase().includes(q));
  const inMonth = (p: Placed, m: string) => m === "All months" || monthGroup(p.month) === m;
  const inTrack = (p: Placed, t: string) => t === "All tracks" || p.track === t;
  const found = byQuery.filter((p) => inMonth(p, month) && inTrack(p, track));
  const shown = found.slice(0, limit);
  const pick = (set: (v: string) => void) => (v: string) => { set(v); setLimit(FIRST); };

  return (
    <div id="placement-wall" data-anchor className="section border-t border-line bg-band">
      <div className="wrap">
        <SectionTitle sub center eyebrow="Placement wall" before="Our latest" focus="placed" after=" students" intro="Filter by month or career track, or search for a name, role or company." />
        <p className="mx-auto mt-4 max-w-2xl rounded-md border border-dashed border-field bg-card px-4 py-2 text-center text-sm">These profiles are samples that show how the wall works. They are not real students or real offers.</p>
        <label className="relative mx-auto mt-6 block max-w-xl">
          <span className="sr-only">Search placed students</span>
          <Search aria-hidden size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input type="search" className="field !pl-11" placeholder="Search by name, role or company" value={query} onChange={(e) => pick(setQuery)(e.target.value)} />
        </label>
        <div className="mt-5 grid gap-3">
          <Tabs label="Month" options={["All months", ...months]} value={month} onChange={pick(setMonth)} count={(m) => byQuery.filter((p) => inMonth(p, m) && inTrack(p, track)).length} />
          <Tabs label="Career track" options={["All tracks", ...tracks]} value={track} onChange={pick(setTrack)} count={(t) => byQuery.filter((p) => inTrack(p, t) && inMonth(p, month)).length} />
        </div>
        <p role="status" className="mt-5 text-center text-sm">Showing <strong className="text-ink">{shown.length}</strong> of <strong className="text-ink">{found.length}</strong> placed students across <strong className="text-ink">{new Set(found.map((p) => p.company)).size}</strong> companies</p>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.li key={p.id} layout {...pop} className="min-w-0">
                <button type="button" onClick={() => setOpen(p)} className="card relative flex h-full w-full cursor-pointer flex-col items-center rounded-xl px-3 pb-4 pt-9 text-center">
                  <span className="absolute left-2 top-2"><SampleChip /></span>
                  <span className="absolute right-2 top-2 font-mono text-[11px] uppercase text-accent-text">{p.month}</span>
                  <Avatar name={p.name} />
                  <span className="mt-3 font-semibold text-ink">{p.name}</span>
                  <span className="text-sm">{p.role}</span>
                  <span className="mt-auto flex w-full flex-col items-center pt-3">
                    <span className="flex h-12 w-full items-center justify-center rounded-md border border-line bg-white px-3"><Image src={logoFor(p.company)} alt="" width={120} height={32} unoptimized className="max-h-8 w-full object-contain" /></span>
                    <span className="mt-1.5 text-xs text-muted">{p.company}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {!found.length && <p className="mt-6 border border-dashed border-field p-6 text-center text-sm">No profile matches those filters.</p>}
        {found.length > shown.length && (
          <p className="mt-8 text-center"><button type="button" className="btn btn-quiet" onClick={() => setLimit((l) => l + FIRST)}>Show more ({found.length - shown.length} left)</button></p>
        )}
      </div>
      <AnimatePresence>
        {open && (
          <Modal title={open.name} onClose={() => setOpen(null)}>
            <div className="flex flex-wrap items-center gap-4">
              <Avatar name={open.name} size="size-20 text-xl" />
              <div className="min-w-0">
                <p className="font-semibold text-ink">{open.role}, {open.company}</p>
                <p className="text-sm">{open.track} · {open.month}</p>
                <SampleChip text="Sample profile" />
              </div>
            </div>
            <p className="mt-4 text-sm">Want to talk to someone who has been through interviews on this track? Ask us for alumni mentorship.</p>
            <div className="mt-4"><FormButton formType="callback" topic="mentorship" label="Request mentorship" title="Request alumni mentorship" messageLabel="What would you like help with?" /></div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}
