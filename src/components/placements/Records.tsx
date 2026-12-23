"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { records } from "@/data/placements";
import { SectionTitle } from "./shared";

const years = [2026, 2025, 2024];
const verified = records.every((r) => !r.sample);

export function Records() {
  const [year, setYear] = useState(2026);
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(10);
  const q = query.trim().toLowerCase();
  const found = records.filter((r) => r.year === year && (!q || `${r.name} ${r.role} ${r.company}`.toLowerCase().includes(q)));
  const shown = found.slice(0, limit);

  return (
    <section className="section border-t border-line bg-band">
      <div className="wrap">
        <SectionTitle before="Placed students:" focus={verified ? "Verified Records" : "Records"} intro={verified ? undefined : "Sample rows that show the ledger layout. Real records will replace them after they are checked."} />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Year" className="flex gap-2">
            {years.map((y) => <button key={y} type="button" aria-pressed={year === y} onClick={() => { setYear(y); setLimit(10); }} className={`btn ${year === y ? "btn-primary" : "btn-quiet"}`}>{y}</button>)}
          </div>
          <label className="relative block w-full max-w-md">
            <span className="sr-only">Search records</span>
            <Search aria-hidden size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input type="search" className="field !pl-11" placeholder="Search records by name, role, or company" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(10); }} />
          </label>
        </div>
        <p role="status" className="mt-4 text-sm">Showing {shown.length} of {found.length} records for {year}{!verified && " (sample)"}</p>
        <table className="mt-3 w-full border-collapse rounded-xl border border-line bg-card text-left text-[15px] max-sm:block md:text-[16px]">
          <caption className="sr-only">Placement records for {year}</caption>
          <thead className="bg-navy text-white max-sm:sr-only">
            <tr>{["Candidate", "Designation", "Company", "Month"].map((h) => <th key={h} scope="col" className="px-4 py-3 font-mono text-xs uppercase tracking-[0.14em]">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line max-sm:block">
            {shown.map((r) => (
              <tr key={`${r.year}-${r.name}`} className="hover:bg-band max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:gap-x-3 max-sm:px-4 max-sm:py-3">
                <th scope="row" className="font-semibold text-ink sm:px-4 sm:py-3">{r.name}</th>
                <td className="max-sm:col-start-1 sm:px-4 sm:py-3">{r.role}</td>
                <td className="max-sm:col-start-1 sm:px-4 sm:py-3">{r.company}</td>
                <td className="font-mono text-sm text-muted max-sm:col-start-2 max-sm:row-start-1 sm:px-4 sm:py-3">{r.month}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {found.length > shown.length && <p className="mt-6 text-center"><button type="button" className="btn btn-quiet" onClick={() => setLimit((l) => l + 10)}>Show more</button></p>}
      </div>
    </section>
  );
}
