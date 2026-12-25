import Image from "next/image";
import Link from "next/link";

/** `nameClass` lets the navbar hide the wordmark where space is tight. */
export function Logo({ nameClass = "" }: { nameClass?: string }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-3 py-1" aria-label="Skylark Computer home">
      <Image src="/brand/skylark-logo.jpeg" alt="" width={160} height={160} className="h-12 w-auto rounded-lg object-contain ring-1 ring-gold/60 sm:h-14 lg:h-16" />
      <span className={`leading-tight ${nameClass}`}>
        <span className="block whitespace-nowrap text-lg font-bold tracking-[-0.02em] text-white">Skylark Computer</span>
        <span className="block text-[11px] font-semibold uppercase tracking-widest text-champagne">Nigdi, Pune</span>
      </span>
    </Link>
  );
}
