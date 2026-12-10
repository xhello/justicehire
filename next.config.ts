import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  turbopack: { root: process.cwd() },
  experimental: {
    // The root layout lives under /[lang], so the 404 page is a standalone document.
    globalNotFound: true,
  },
};
export default nextConfig;
