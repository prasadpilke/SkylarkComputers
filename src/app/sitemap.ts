import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";
import { nav, policyLinks, site } from "@/data/site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...nav.map((n) => n.href), ...courses.map((c) => `/courses/${c.slug}`), ...policyLinks.map((p) => p.href)].map((p) => ({ url: `${site.url}${p}` }));
}
