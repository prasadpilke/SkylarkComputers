"use client";

import { useEffect } from "react";

/**
 * Links to a section of the open page glide to it. Loading a page, Back and moving to another page jump straight there,
 * so the smooth scrolling is done here and not with `scroll-behavior` in CSS.
 */
export function SectionScroll() {
  useEffect(() => {
    // In case the browser looked for the section before the page had it.
    if (location.hash && scrollY === 0) document.getElementById(location.hash.slice(1))?.scrollIntoView();

    const onClick = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.origin !== location.origin) return;
      if (link.pathname !== location.pathname) {
        // Leaving: forget the section, or Back would go to its top and not to where the reader was. The prototype's
        // method skips Next's own, which would start a second navigation.
        if (location.hash) History.prototype.replaceState.call(history, history.state, "", location.pathname);
        return;
      }
      const section = link.hash ? document.getElementById(link.hash.slice(1)) : document.documentElement;
      if (!section) return;
      e.preventDefault(); // next/link leaves a handled click alone
      if (link.href !== location.href) history.pushState(null, "", link.href);
      section.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      // A click made with the keyboard moves the focus too, so Tab continues inside the section.
      if (!e.detail && link.hash) {
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
      }
    };
    // Before React sees the click.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
