import { ViewTransition } from "react";

/** Fades one page out and the next one in. The keyframes are in globals.css; a browser without view transitions swaps at once. */
export function PageTransition({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div className={className}>{children}</div>
    </ViewTransition>
  );
}
