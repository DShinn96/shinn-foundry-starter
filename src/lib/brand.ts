import { siteConfig } from "@/site.config";

/** Up to two initials from the business name, used by the generated app icons. */
export const initials = siteConfig.name
  .replace(/[^A-Za-z ]/g, "")
  .split(" ")
  .filter(Boolean)
  .slice(0, 2)
  .map((w) => w[0])
  .join("")
  .toUpperCase();
