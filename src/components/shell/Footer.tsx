import Link from "next/link";
import { courses } from "@/data/courses";
import { nav, policyLinks, site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";
import Image from "next/image";

const head = "text-[13px] font-semibold uppercase tracking-widest text-slate-300";
const link = "inline-block py-1 hover:text-champagne";

export function Footer() {
  return (
    <footer className="border-t-2 border-gold bg-abyss pb-24 text-slate-200">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.4fr_1fr]">
        <div className="min-w-0">
          <div className="inline-flex items-center rounded-xl border border-gold/60 bg-gradient-to-r from-[#060E1F] via-[#0C1C3C] to-[#13294F] px-4 py-2.5 shadow-sm"><Image src="/brand/skylark-logo.jpeg" alt="" width={160} height={160} className="h-14 w-auto rounded-lg object-contain ring-1 ring-gold/60 sm:h-16 lg:h-20" /><span className="ml-3 text-xl font-bold leading-tight text-white">Skylark<br />Computer</span></div>
          <p className="mt-4 text-sm"><a className={link} href={site.phoneHref}>{site.phone}</a><br /><a className={`${link} break-all`} href={`mailto:${site.email}`}>{site.email}</a></p>
          <SocialLinks className="mt-4" size={34} />
        </div>
        <nav aria-label="Quick links"><p className={head}>Quick Links</p><ul className="mt-3 text-sm">{[...nav, { href: "/#certificates", label: "Certificates" }].map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul></nav>
        <nav aria-label="Courses"><p className={head}>IT Courses</p><ul className="mt-3 text-sm">{courses.slice(0, 7).map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`} className={link}>{c.title}</Link></li>)}<li><Link href="/courses" className={`${link} font-semibold text-champagne`}>All IT courses</Link></li></ul></nav>
        <div className="min-w-0">
          <p className={head}>Nigdi Campus</p>
          <address className="mt-3 text-sm not-italic leading-6">{site.address}</address>
          <a href={site.directions} target="_blank" rel="noopener noreferrer" className={`${link} mt-2 text-sm font-semibold text-champagne underline underline-offset-4`}>Get directions</a>
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-edge py-5 text-xs text-slate-300">
        <p>© {new Date().getFullYear()} Skylark Computer. Est. {site.established}. Company and product names belong to their owners.</p>
        <ul className="flex flex-wrap gap-4">{policyLinks.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul>
      </div>
    </footer>
  );
}
