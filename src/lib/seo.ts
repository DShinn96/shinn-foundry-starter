import type { Metadata } from "next";
import { siteConfig } from "@/site.config";

type PageMeta = {
  title?: string;
  description?: string;
  path: string;
  image?: string;
};

/** Per page metadata with canonical URL and Open Graph defaults pulled from site.config.ts. */
export function buildMetadata({ title, description, path, image }: PageMeta): Metadata {
  const fullTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} | ${siteConfig.tagline}`;
  const desc = description ?? siteConfig.description;
  return {
    // absolute: the root layout's title template would otherwise append the business name a second time.
    title: { absolute: fullTitle },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: path,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_US",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc },
  };
}
