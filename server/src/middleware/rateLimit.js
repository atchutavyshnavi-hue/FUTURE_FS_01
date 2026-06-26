// Minimal in-memory rate limiter — no extra dependency needed for a
// single-endpoint portfolio backend. Limits each IP to N requests per
// window. Resets on server restart, which is fine at this scale.
//
// If you later run multiple server instances behind a load balancer,
// swap this for a shared store (Redis) or the `express-rate-limit` package.

const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS = 5;

const hits = new Map(); // ip -> { count, windowStart }

export function contactRateLimit(req, res, next) {
  const ip = req.ip;
  const now = Date.now();
  const entry = hits.get(ip);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    hits.set(ip, { count: 1, windowStart: now });
    return next();
  }

  if (entry.count >= MAX_REQUESTS) {
    const retryAfterSec = Math.ceil((entry.windowStart + WINDOW_MS - now) / 1000);
    res.set("Retry-After", String(retryAfterSec));
    return res.status(429).json({
      error: "Too many messages sent. Please try again later.",
    });
  }

  entry.count += 1;
  return next();
}