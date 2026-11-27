import "server-only";

/**
 * Small in memory rate limiter for the lead form: stops one visitor (or a bot) from flooding
 * your inbox. Each server instance keeps its own count, which is plenty for a local business
 * site. For a busy site, swap this for a shared store such as Upstash Redis.
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, { limit = 5, windowMs = 10 * 60 * 1000 } = {}) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return { ok: false };
  }
  recent.push(now);
  hits.set(key, recent);
  // Keep memory bounded: drop stale keys now and then.
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return { ok: true };
}
