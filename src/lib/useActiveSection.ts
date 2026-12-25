import { useEffect, useState } from "react";
import { nav } from "@/data/site";

/** The menu item to highlight: the section across the middle of the screen, or "courses" on a course page. */
export function useActiveSection(pathname: string) {
  const [active, setActive] = useState("home");
  const home = pathname === "/";
  useEffect(() => {
    if (!home) return;
    const watcher = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
    }, { rootMargin: "-45% 0px -54% 0px" });
    for (const { id } of nav) {
      const section = document.getElementById(id);
      if (section) watcher.observe(section);
    }
    return () => watcher.disconnect();
  }, [home]);
  if (home) return active;
  return pathname.startsWith("/courses/") ? "courses" : "";
}
