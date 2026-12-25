import type { NextConfig } from "next";

// Set only by scripts/dev.mjs, which runs the form functions next to the pages.
const formsApi = process.env.FORMS_API;

// Static export for Cloudflare Pages: `npm run build` writes out/. Security headers live in public/_headers,
// and the /api routes are Pages Functions in functions/. An export cannot have rewrites, so they are for development only.
const nextConfig: NextConfig = {
  ...(formsApi ? { rewrites: async () => [{ source: "/api/:path*", destination: `${formsApi}/api/:path*` }] } : { output: "export" }),
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: __dirname },
};

export default nextConfig;
