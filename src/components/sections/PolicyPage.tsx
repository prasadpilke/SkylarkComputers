import { policies } from "@/data/policies";
import { site } from "@/data/site";
import { PageTransition } from "../ui/PageTransition";

export function PolicyPage({ id }: { id: keyof typeof policies }) {
  const p = policies[id];
  return (
    <PageTransition className="wrap section">
      <div className="max-w-2xl">
        <h1 className="h-hero">{p.title}</h1>
        <p className="mt-4 text-lg leading-8">{p.intro}</p>
        {p.sections.map((s) => (
          <section key={s.h} className="mt-8 border-t border-line pt-6">
            <h2 className="text-2xl font-semibold">{s.h}</h2>
            {s.p.map((t) => <p key={t} className="mt-3 leading-7">{t}</p>)}
          </section>
        ))}
        <p className="mt-10 text-sm">Questions: <a className="link" href={`mailto:${site.email}`}>{site.email}</a> or {site.phone}.</p>
      </div>
    </PageTransition>
  );
}
