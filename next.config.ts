import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { siteConfig } from "./src/site.config";
import { buildCsp } from "./src/lib/csp";

/**
 * Security headers for every route, including a Content Security Policy built from
 * site.config.ts (see src/lib/csp.ts to allow an extra third party).
 */
const securityHeaders = [
  { key: "Content-Security-Policy", value: buildCsp(siteConfig, { dev: process.env.NODE_ENV === "development" }) },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // Some browsers and crawlers ask for /favicon.ico directly. Serve the generated brand icon instead of a 404.
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/icon" }];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
