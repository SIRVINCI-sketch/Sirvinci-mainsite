import "server-only";

/**
 * Small in-memory sliding-window limiter. On serverless hosting each instance
 * keeps its own memory, so this is a speed bump against bursts, not a hard
 * guarantee. Pair with Vercel's firewall rules if abuse appears.
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    const retryAfter = Math.ceil((windowMs - (now - recent[0]!)) / 1000);
    hits.set(key, recent);
    return { allowed: false, retryAfter };
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  }
  return { allowed: true, retryAfter: 0 };
}
