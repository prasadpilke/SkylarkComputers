import Image from "next/image";
import Link from "next/link";

/** The bird in its box, then the lettering, both redrawn from public/brand/skylark-logo.jpeg. `nameClass` lets the navbar hide the lettering where space is tight. */
export function Logo({ large, nameClass = "" }: { large?: boolean; nameClass?: string }) {
  return (
    <Link href="/" className="flex w-fit shrink-0 items-center gap-3" aria-label="Skylark Computer home">
      <Image src="/brand/skylark-bird.svg" alt="" width={256} height={256} className={`shadow-[0_4px_16px_rgba(6,14,31,0.5)] ring-1 ring-champagne/70 ${large ? "size-20 rounded-2xl sm:size-24" : "size-[58px] rounded-xl lg:size-[70px]"}`} />
      <Image src="/brand/skylark-name.svg" alt="" width={1263} height={328} className={`w-auto ${large ? "h-11 sm:h-14" : "h-9 min-[84rem]:h-[46px]"} ${nameClass}`} />
    </Link>
  );
}
