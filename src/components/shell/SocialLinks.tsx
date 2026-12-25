import { site } from "@/data/site";
import { socialIcons } from "@/data/social";

/** Circular brand icons. Only pages with an address in site.ts are shown, so every button works. */
export function SocialLinks({ className = "", size = 28 }: { className?: string; size?: number }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socialIcons.filter((s) => site.social[s.id]).map((s) => (
        <li key={s.id}>
          <a href={site.social[s.id]} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name} className="flex items-center justify-center rounded-full ring-1 ring-white/25 transition hover:brightness-125" style={{ width: size, height: size, background: s.color }}>
            <svg aria-hidden viewBox="0 0 24 24" width={size / 2} height={size / 2} fill="#fff"><path d={s.path} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
