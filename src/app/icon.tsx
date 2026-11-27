import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";
import { initials } from "@/lib/brand";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Browser tab icon generated from the business initials and brand colors. Replace with app/icon.png for a real logo. */

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 14,
          background: siteConfig.theme.brand,
          color: siteConfig.theme.accent,
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        {initials}
      </div>
    ),
    size,
  );
}
