import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
import { siteUrl } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  const now = new Date();
  const staticPaths = ["", "/services", "/about", "/contact", "/privacy", "/terms"];
  return [
    ...staticPaths.map((p) => ({ url: `${url}${p}`, lastModified: now, priority: p === "" ? 1 : 0.7 })),
    ...siteConfig.services.map((s) => ({ url: `${url}/services/${s.slug}`, lastModified: now, priority: 0.8 })),
  ];
}
