/**
 * One place to read environment variables.
 * A blank env var is an empty string, not undefined, so `??` will not catch it.
 * Every env lookup goes through readEnv so blanks fall back correctly.
 */
export function readEnv(name: string, fallback = ""): string {
  const value = process.env[name];
  return value && value.trim() !== "" ? value.trim() : fallback;
}

/** Canonical site URL with no trailing slash. Used for metadata, sitemap, schema. */
export function siteUrl(): string {
  const explicit = readEnv("NEXT_PUBLIC_SITE_URL");
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = readEnv("VERCEL_PROJECT_PRODUCTION_URL");
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

/** Demo deployments (live previews on the storefront) are noindexed. */
export function isDemo(): boolean {
  return readEnv("NEXT_PUBLIC_DEMO_MODE") === "true";
}
