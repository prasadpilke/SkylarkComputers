import Link from "next/link";
import { courses } from "@/data/courses";
import { nav, policyLinks, site } from "@/data/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const head = "text-[13px] font-bold uppercase tracking-widest text-champagne";
const link = "inline-block py-1 underline-offset-4 hover:text-champagne";

export function Footer() {
  return (
    <footer className="bar border-t-2 border-gold/70">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.4fr_1fr]">
        <div className="min-w-0">
          <Logo large />
          <p className="mt-5 text-sm font-medium"><a className={link} href={site.phoneHref}>{site.phone}</a><br /><a className={`${link} break-all`} href={`mailto:${site.email}`}>{site.email}</a></p>
          <SocialLinks className="mt-4" size={34} />
        </div>
        <nav aria-label="Quick links"><p className={head}>Quick Links</p><ul className="mt-3 text-sm font-medium">{[...nav, { href: "/#certificates", label: "Certificates" }].map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul></nav>
        <nav aria-label="Courses"><p className={head}>IT Courses</p><ul className="mt-3 text-sm font-medium">{courses.slice(0, 7).map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`} className={link}>{c.title}</Link></li>)}<li><Link href="/#courses" className={`${link} font-bold text-champagne underline`}>All IT courses</Link></li></ul></nav>
        <div className="min-w-0">
          <p className={head}>Nigdi Campus</p>
          <address className="mt-3 text-sm font-medium not-italic leading-6">{site.address}</address>
          <a href={site.directions} target="_blank" rel="noopener noreferrer" className={`${link} mt-2 text-sm font-bold text-champagne underline`}>Get directions</a>
        </div>
      </div>
      <div className="bg-abyss pb-20 text-xs text-slate-300 sm:pb-5">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 pt-5 sm:pr-24">
          <p>© {new Date().getFullYear()} Skylark Computer. Est. {site.established}. Company and product names belong to their owners.</p>
          <ul className="flex flex-wrap gap-4">{policyLinks.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
