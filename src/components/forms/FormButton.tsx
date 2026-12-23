"use client";

import { useState } from "react";
import { Modal } from "../ui/Modal";
import { AnimatePresence } from "../ui/MotionPrimitives";
import { LeadFlow } from "./LeadFlow";

type Props = React.ComponentProps<typeof LeadFlow> & { label: React.ReactNode; title: string; className?: string };

export function FormButton({ label, title, className = "btn btn-primary", ...form }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={className} onClick={(e) => { e.stopPropagation(); setOpen(true); }}>{label}</button>
      <AnimatePresence>{open && <Modal title={title} onClose={() => setOpen(false)}><LeadFlow {...form} /></Modal>}</AnimatePresence>
    </>
  );
}
