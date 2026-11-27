import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/site.config";
import { siteUrl, isDemo } from "@/lib/env";
import { localBusinessSchema } from "@/lib/schema";
import { TopBar } from "@/components/layout/TopBar";
import { DemoBanner } from "@/components/layout/DemoBanner";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/ui/JsonLd";
import { Analytics } from "@/components/layout/Analytics";

// Inter is self hosted (SIL Open Font License, see fonts/Inter-OFL.txt) so builds never depend on
// reaching Google Fonts and no third party request happens at runtime.
const inter = localFont({
  src: "./fonts/InterVariable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: `${siteConfig.name} | ${siteConfig.tagline}`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  // Demo deployments set NEXT_PUBLIC_DEMO_MODE=true so they never compete with real client sites.
  robots: isDemo() ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: siteConfig.theme.brand,
};

const themeVars = {
  "--brand": siteConfig.theme.brand,
  "--brand-contrast": siteConfig.theme.brandContrast,
  "--accent": siteConfig.theme.accent,
  "--ink": siteConfig.theme.ink,
  "--surface": siteConfig.theme.surface,
  "--muted": siteConfig.theme.muted,
} as CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} style={themeVars}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-contrast"
        >
          Skip to content
        </a>
        <DemoBanner />
        <TopBar />
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd data={localBusinessSchema()} />
        <Analytics />
      </body>
    </html>
  );
}
