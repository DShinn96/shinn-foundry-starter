import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";

/** Web app manifest so "Add to Home Screen" uses the business name, colors, and icon. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name.length > 12 ? siteConfig.name.split(" ")[0] : siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "browser",
    background_color: siteConfig.theme.surface,
    theme_color: siteConfig.theme.brand,
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
