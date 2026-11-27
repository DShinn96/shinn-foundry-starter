import { ImageResponse } from "next/og";
import { siteConfig } from "@/site.config";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image generated from the config. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: siteConfig.theme.brand,
          color: siteConfig.theme.brandContrast,
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 36, marginTop: 24, opacity: 0.9 }}>{siteConfig.tagline}</div>
        <div style={{ fontSize: 28, marginTop: 48, opacity: 0.8 }}>
          {/* One text node: Satori needs flex on any div with several children. */}
          {`${siteConfig.address.city}, ${siteConfig.address.region} \u00b7 ${siteConfig.phone}`}
        </div>
      </div>
    ),
    size,
  );
}
