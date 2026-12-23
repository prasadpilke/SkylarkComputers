import type { Metadata } from "next";

export const meta = (path: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: "Skylark Computer", locale: "en_IN", type: "website", ...(path.startsWith("/courses/") ? {} : { images: ["/opengraph-image"] }) },
});
