import Image from "next/image";

/** Decorative scrolling logo rows. The caller lists the names for screen readers. Resting the mouse on a row stops it. */
export function LogoRows({ companies }: { companies: { name: string; src: string; dark?: boolean }[] }) {
  return (
    <div aria-hidden className="grid gap-4">
      {[0, 1, 2].map((row) => {
        const logos = companies.filter((_, i) => i % 3 === row);
        // Repeated so one half of the track is always wider than the screen.
        const loop = [...logos, ...logos];
        return (
          <div key={row} className="marquee overflow-hidden">
            <ul className="marquee-track" data-reverse={row === 1} style={{ "--speed": `${56 + row * 6}s` } as React.CSSProperties}>
              {[...loop, ...loop].map((c, i) => (
                <li key={i} className="pr-4">
                  <div className="flex h-20 w-44 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white px-5 py-3 shadow-sm">
                    {/* A logo drawn in white sits on a navy panel so it stays visible. */}
                    <span className={c.dark ? "rounded-md bg-[#0A1628] px-2 py-1" : "contents"}>
                      <Image src={c.src} alt="" width={135} height={36} loading="lazy" unoptimized className="h-7 w-auto max-w-[135px] object-contain sm:h-9" />
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
