"use client";

import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Modal } from "../ui/Modal";
import { AnimatePresence } from "../ui/MotionPrimitives";

/** Thumbnails that open a dialog. Until a recording exists the dialog says so. */
export function VideoGallery({ items }: { items: { title: string; photo: string; note?: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((v, i) => (
          <li key={v.title} className="min-w-0">
            <button type="button" onClick={() => setOpen(i)} className="card group flex h-full w-full cursor-pointer flex-col overflow-hidden text-left">
              <span className="relative block aspect-video w-full">
                <Image src={v.photo} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                <span className="absolute inset-0 bg-abyss/35 group-hover:bg-abyss/20" />
                <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-champagne text-abyss"><Play aria-hidden size={22} fill="currentColor" /></span>
              </span>
              <span className="block p-4 font-semibold text-ink">{v.title}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[13px] text-muted">Stock thumbnails. Videos are not recorded yet.</p>
      <AnimatePresence>
        {open !== null && (
          <Modal wide title={items[open].title} onClose={() => setOpen(null)}>
            <p>This video is not online yet. {items[open].note ?? "Visit the Nigdi campus to see it in person."}</p>
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
}
