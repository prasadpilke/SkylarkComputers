"use client";

import { useState } from "react";
import { downloadIfVerified } from "@/lib/student";
import { Modal } from "../ui/Modal";
import { AnimatePresence } from "../ui/MotionPrimitives";
import { LeadFlow } from "./LeadFlow";

type Props = React.ComponentProps<typeof LeadFlow> & { label: React.ReactNode; title: string; className?: string };

export function FormButton({ label, title, className = "btn btn-primary", ...form }: Props) {
  const [open, setOpen] = useState(false);
  const [starting, setStarting] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  async function press() {
    // A verified student gets the PDF straight away. The box then only says so, and lets someone else use their own email.
    if (form.formType === "syllabus") {
      setStarting(true);
      setDownloaded(await downloadIfVerified(form.defaultCourse ?? ""));
      setStarting(false);
    }
    setOpen(true);
  }

  return (
    <>
      <button type="button" className={className} disabled={starting} onClick={(e) => { e.stopPropagation(); void press(); }}>{starting ? "Please wait..." : label}</button>
      <AnimatePresence>{open && <Modal title={title} onClose={() => setOpen(false)}><LeadFlow {...form} downloaded={downloaded} /></Modal>}</AnimatePresence>
    </>
  );
}
