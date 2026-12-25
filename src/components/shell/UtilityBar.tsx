import { Phone } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";

const link = "whitespace-nowrap py-2 hover:text-champagne";

export function UtilityBar() {
  const items = [
    { show: "", node: <a href={site.phoneHref} className={`${link} flex items-center gap-1.5 font-semibold`}><Phone aria-hidden size={13} />Call: {site.phone}</a> },
    { show: "max-lg:hidden", node: <a href={`mailto:${site.email}`} className={link}>{site.email}</a> },
    { show: "max-xl:hidden", node: <span className="whitespace-nowrap py-2">Est. {site.established} · Nigdi, Pune</span> },
    { show: "max-sm:hidden", node: <Link href="/internships" className={link}>Internships</Link> },
    { show: "max-md:hidden", node: <Link href="/placements" className={link}>Placements</Link> },
    { show: "max-md:hidden", node: <Link href="/reviews" className={link}>Reviews</Link> },
    { show: "", node: <Link href="/contact" className={link}>Contact</Link> },
  ];
  return (
    <div className="border-b border-edge bg-abyss text-[13px] text-slate-200">
      <div className="wrap flex min-h-10 items-center justify-between gap-3">
        <nav aria-label="Quick links" className="min-w-0">
          <ul className="flex items-center">
            {items.map((item, i) => (
              <li key={i} className={`flex items-center ${item.show}`}>
                {i > 0 && <span aria-hidden className="px-2.5 text-slate-500">|</span>}
                {item.node}
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks className="shrink-0 !flex-nowrap !gap-1.5 max-md:hidden" size={22} />
      </div>
    </div>
  );
}
