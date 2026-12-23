import { site } from "@/data/site";
import { socialIcons } from "@/data/social";

/** Circular brand icons. An icon becomes a link once its URL is filled in site.ts. */
export function SocialLinks({ className = "", size = 28 }: { className?: string; size?: number }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socialIcons.map((s) => {
        const url = site.social[s.id];
        const icon = (
          <span className="flex items-center justify-center rounded-full ring-1 ring-white/25" style={{ width: size, height: size, background: s.color }}>
            <svg aria-hidden viewBox="0 0 24 24" width={size / 2} height={size / 2} fill="#fff"><path d={s.path} /></svg>
          </span>
        );
        return (
          <li key={s.id}>
            {url
              ? <a href={url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="block">{icon}</a>
              : <span role="img" aria-label={`${s.name} page not added yet`} title={`${s.name} link coming soon`} className="block">{icon}</span>}
          </li>
        );
      })}
    </ul>
  );
}
