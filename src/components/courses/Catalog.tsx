"use client";

import { useState } from "react";
import { CourseExplorer } from "../home/CourseExplorer";

const goals = [
  { title: "Start from zero", text: "First code, logic and dry runs.", slugs: ["logic-building-cpp", "core-java-fundamentals", "python-automation", "mysql-database-mastery"] },
  { title: "Get a developer role", text: "Java, Spring Boot and coding rounds.", slugs: ["oops-enterprise-java", "full-stack-java-developer", "spring-boot-backend-api", "data-structures-algorithms"] },
  { title: "Work with data", text: "Python, dashboards and SQL.", slugs: ["python-bi-analytics", "power-bi-tableau", "python-automation", "mysql-database-mastery", "sql-optimization-schema"] },
  { title: "Build websites and apps", text: "Web front ends and Android.", slugs: ["full-stack-web-development", "javascript-react", "frontend-angular", "android-app-development", "android-firebase-rest"] },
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
