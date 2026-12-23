import Image from "next/image";
import Link from "next/link";

export function Logo({ size = 48 }: { size?: number }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Skylark Computer home">
      <Image src="/brand/skylark-logo.jpeg" alt="" width={size} height={size} className="rounded-sm" />
      <span className="leading-tight">
        <span className="block font-display text-lg font-semibold tracking-[-0.03em] text-ink">Skylark Computer</span>
        <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Nigdi, Pune</span>
      </span>
    </Link>
  );
}
