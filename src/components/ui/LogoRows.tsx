import Image from "next/image";

/** Decorative scrolling logo rows. The caller lists the names for screen readers and offers the pause control. */
export function LogoRows({ companies }: { companies: { name: string; src: string }[] }) {
  return (
    <div aria-hidden className="grid gap-4">
      {[0, 1, 2].map((row) => {
        const offset = Math.round((row * companies.length) / 3);
        const logos = [...companies.slice(offset), ...companies.slice(0, offset)];
        const loop = logos.length < 10 ? [...logos, ...logos] : logos;
        return (
          <div key={row} className="marquee overflow-hidden">
            <ul className="marquee-track" data-reverse={row === 1} style={{ "--speed": `${56 + row * 6}s` } as React.CSSProperties}>
              {[...loop, ...loop].map((c, i) => (
                <li key={i} className="pr-4">
                  <div className="flex h-20 w-44 items-center justify-center rounded-md border border-line bg-white px-4">
                    <Image src={c.src} alt="" width={140} height={48} loading="lazy" unoptimized className="max-h-12 w-full object-contain" />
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
