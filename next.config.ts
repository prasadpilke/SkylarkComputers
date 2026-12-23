import type { NextConfig } from "next";

// Static export for Cloudflare Pages: `npm run build` writes out/. Security headers live in public/_headers,
// and the /api routes are Pages Functions in functions/.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: __dirname },
};

export default nextConfig;
