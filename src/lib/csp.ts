/**
 * Content Security Policy, built from site.config.ts.
 *
 * A CSP tells the browser exactly which outside services this site may load, so an
 * injected script has nowhere to send data. It is generated from your config, so turning
 * on Plausible, Vercel Analytics, or a Calendly, Square, or Vagaro booking embed adds the
 * right sources automatically. Embedding something else? Add its origin to extraSources.
 *
 * This file has no "@/" imports on purpose: next.config.ts loads it before path aliases exist.
 */
import type { SiteConfigShape } from "./config-types";

type Directive =
  | "default-src"
  | "script-src"
  | "style-src"
  | "img-src"
  | "font-src"
  | "connect-src"
  | "frame-src"
  | "form-action"
  | "frame-ancestors"
  | "base-uri"
  | "object-src"
  | "manifest-src"
  | "worker-src";

/** Add origins here for any third party you embed that the config doesn't know about. */
export const extraSources: Partial<Record<Directive, string[]>> = {};

const BOOKING_ORIGINS: Record<string, string[]> = {
  calendly: ["https://calendly.com", "https://*.calendly.com"],
  square: ["https://squareup.com", "https://*.squareup.com", "https://*.square.site"],
  vagaro: ["https://www.vagaro.com", "https://*.vagaro.com"],
};

function originOf(url?: string) {
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

export function buildCsp(config: SiteConfigShape, { dev = false } = {}) {
  const d: Record<Directive, string[]> = {
    "default-src": ["'self'"],
    // Next.js streams small inline scripts for hydration and the JSON LD schema blocks.
    // React needs eval only in development for fast refresh.
    "script-src": ["'self'", "'unsafe-inline'", ...(dev ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    "img-src": ["'self'", "data:", "blob:"],
    "font-src": ["'self'"],
    "connect-src": ["'self'", ...(dev ? ["ws:", "wss:"] : [])],
    // The click to load map on the contact page.
    "frame-src": ["https://www.google.com", "https://maps.google.com"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'self'"],
    "base-uri": ["'self'"],
    "object-src": ["'none'"],
    "manifest-src": ["'self'"],
    "worker-src": ["'self'", "blob:"],
  };

  const analytics = config.analytics?.provider;
  if (analytics === "vercel") {
    d["script-src"].push("https://va.vercel-scripts.com");
    d["connect-src"].push("https://va.vercel-scripts.com");
  }
  if (analytics === "plausible") {
    d["script-src"].push("https://plausible.io");
    d["connect-src"].push("https://plausible.io");
  }

  const booking = config.booking;
  if (booking.provider in BOOKING_ORIGINS) {
    d["frame-src"].push(...BOOKING_ORIGINS[booking.provider]);
  }
  const bookingOrigin = booking.provider !== "none" && booking.provider !== "wizard" ? originOf(booking.url) : null;
  if (bookingOrigin) d["frame-src"].push(bookingOrigin);

  for (const [key, values] of Object.entries(extraSources) as [Directive, string[]][]) {
    d[key].push(...values);
  }

  const parts = Object.entries(d).map(([k, v]) => `${k} ${[...new Set(v)].join(" ")}`);
  if (!dev) parts.push("upgrade-insecure-requests");
  return parts.join("; ");
}
