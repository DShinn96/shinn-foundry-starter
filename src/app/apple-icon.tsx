import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";
import { initials } from "@/lib/brand";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home screen icon for iPhone and iPad, generated from the brand colors. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: siteConfig.theme.brand,
          color: siteConfig.theme.accent,
          fontSize: 84,
          fontWeight: 800,
        }}
      >
        {initials}
      </div>
    ),
    size,
  );
}
