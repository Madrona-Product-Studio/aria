// Best-effort in-memory rate limiter. Fluid Compute reuses function instances
// across requests, so this holds within an instance; a determined attacker
// across instances still hits the per-request payload caps in the chat route.
// For hard guarantees, add a WAF rate-limit rule in the Vercel dashboard.

const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 10;
const MAX_TRACKED_IPS = 5_000;

const hits = new Map<string, number[]>();

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - WINDOW_MS;

  if (hits.size > MAX_TRACKED_IPS) {
    for (const [key, times] of hits) {
      if (times.every((t) => t < cutoff)) hits.delete(key);
    }
  }

  const recent = (hits.get(ip) ?? []).filter((t) => t >= cutoff);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}
