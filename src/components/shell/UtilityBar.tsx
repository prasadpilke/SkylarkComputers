import { Phone } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { FormButton } from "../forms/FormButton";
import { SocialLinks } from "./SocialLinks";

const link = "whitespace-nowrap py-2 hover:text-champagne";

export function UtilityBar() {
  return (
    <div className="border-b border-edge bg-abyss text-xs text-slate-200">
      <div className="wrap flex min-h-10 items-center justify-between gap-3">
        <nav aria-label="Quick links" className="flex min-w-0 items-center gap-4">
          <Link href="/#certificates" className={`${link} max-lg:hidden`}>Certificates</Link>
          <FormButton formType="demo" label="Free Demo" title="Book a free demo" className={`${link} cursor-pointer font-semibold text-champagne`} />
          <Link href="/reviews" className={`${link} max-lg:hidden`}>Student Reviews</Link>
          <Link href="/internships" className={`${link} max-lg:hidden`}>Internships</Link>
          <Link href="/contact" className={`${link} max-sm:hidden`}>Contact Us</Link>
        </nav>
        <div className="flex items-center gap-4">
          <a href={site.phoneHref} className={`${link} flex items-center gap-1.5 font-mono`}><Phone aria-hidden size={13} />{site.phone}</a>
          <SocialLinks className="max-md:hidden" size={24} />
        </div>
      </div>
    </div>
  );
}
