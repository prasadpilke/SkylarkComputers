"use client";

import { useState } from "react";
import { CourseExplorer } from "../home/CourseExplorer";

const goals = [
  { title: "Start from zero", text: "First code, logic and dry runs.", slugs: ["logic-building", "dsa-with-c", "database"] },
  { title: "Crack coding rounds", text: "Data structures in your language.", slugs: ["dsa-with-c", "dsa-with-cpp", "dsa-with-java", "dsa-with-python"] },
  { title: "Work with data", text: "Analytics, data science and AI/ML.", slugs: ["data-science", "data-analytics", "ai-ml", "database"] },
  { title: "Build websites and apps", text: "Full-stack, Android and IoT.", slugs: ["full-stack-java", "full-stack-python", "full-stack-web-development", "android", "iot"] },
];

export function Catalog() {
  const [goal, setGoal] = useState<number | null>(null);
  return (
    <>
      <section aria-label="Track finder" className="border-b border-line bg-band py-10">
        <div className="wrap">
          <h2 className="h-card">What is your goal?</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {goals.map((g, i) => (
              <button key={g.title} type="button" aria-pressed={goal === i} onClick={() => setGoal(goal === i ? null : i)} className={`cursor-pointer rounded-lg border p-4 text-left transition-colors ${goal === i ? "border-accent bg-card-hover" : "border-line bg-card hover:border-accent/60"}`}>
                <span className="block font-display text-lg font-semibold text-ink">{g.title}</span>
                <span className="mt-1 block text-sm text-muted">{g.text}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section id="catalog" className="section">
        <div className="wrap">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <h2 className="h-section">Every course, <span className="accent">by domain</span></h2>
            {goal !== null && <button type="button" className="btn btn-quiet" onClick={() => setGoal(null)}>Showing: {goals[goal].title}. Show all</button>}
          </div>
          <CourseExplorer only={goal === null ? undefined : goals[goal].slugs} />
        </div>
      </section>
    </>
  );
}
