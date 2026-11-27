import type { MetadataRoute } from "next";
import { siteUrl, isDemo } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  // Demo deployments block all crawlers so they never compete with real client sites.
  if (isDemo()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl()}/sitemap.xml` };
}
