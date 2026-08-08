// Fences a browser-only API route against off-site, cost-driving callers.
// The app's own frontend fetches these routes same-origin, so the browser
// sends `sec-fetch-site: same-origin` (and an Origin matching the host). A bot
// or a plain `curl` hitting the public URL directly has neither and is rejected.
//
// This is a cost/liability fence for a parked proof of concept, not hard auth:
// a determined attacker can spoof the Origin header. For a hard guarantee, add a
// WAF rate-limit rule on the route in the Vercel dashboard.
export function isSameOrigin(req: Request): boolean {
  if (req.headers.get("sec-fetch-site") === "same-origin") return true;

  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }
  return false;
}
