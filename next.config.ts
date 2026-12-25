import type { NextConfig } from "next";

// Set only by scripts/dev.mjs, which runs the form functions next to the pages.
const formsApi = process.env.FORMS_API;

// Static export for Cloudflare Pages: `npm run build` writes out/. Security headers live in public/_headers,
// and the /api routes are Pages Functions in functions/. An export cannot have rewrites or redirects, so they are for development only.
// The live redirects are in public/_redirects; these copy the ones for pages that became sections.
const moved = ["about", "contact", "courses", "internships", "placements", "reviews"];
const nextConfig: NextConfig = {
  ...(formsApi ? {
    rewrites: async () => [{ source: "/api/:path*", destination: `${formsApi}/api/:path*` }],
    redirects: async () => moved.map((id) => ({ source: `/${id}`, destination: `/#${id}`, permanent: false })),
  } : { output: "export" }),
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: __dirname },
};

export default nextConfig;
