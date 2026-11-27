import { siteConfig } from "@/site.config";

/** "Oak Grove" -> "oak-grove". URL slugs keep hyphens; they never show as copy. */
export const areaSlug = (area: string) =>
  area
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const areasEnabled = () => Boolean(siteConfig.areaPages?.enabled);

export function getAreas() {
  return siteConfig.serviceAreas.map((name) => ({ name, slug: areaSlug(name) }));
}

export function areaIntro(area: string) {
  const ap = siteConfig.areaPages;
  const text = ap?.overrides?.[area] ?? ap?.intro ?? "";
  return text.replaceAll("{area}", area).replaceAll("{name}", siteConfig.name);
}
