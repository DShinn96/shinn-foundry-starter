import Script from "next/script";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { siteConfig } from "@/site.config";
import { isDemo } from "@/lib/env";

/**
 * Privacy friendly analytics, chosen in site.config.ts analytics.provider.
 * Loads nothing by default, and never on demo deployments.
 */
export function Analytics() {
  const a = siteConfig.analytics;
  if (!a || a.provider === "none" || isDemo()) return null;
  if (a.provider === "vercel") return <VercelAnalytics />;
  if (a.provider === "plausible" && a.plausibleDomain) {
    return <Script defer data-domain={a.plausibleDomain} src="https://plausible.io/js/script.js" strategy="afterInteractive" />;
  }
  return null;
}
