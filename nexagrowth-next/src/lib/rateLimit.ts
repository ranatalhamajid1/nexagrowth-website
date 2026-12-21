/**
 * Lightweight in-memory sliding-window rate limiter for Next.js API Route Handlers.
 * Bounded map prevents unbounded memory growth under burst traffic.
 */

interface RateRecord {
  timestamps: number[];
}

const MAX_TRACKED_CLIENTS = 1000;
const store = new Map<string, RateRecord>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(
  clientKey: string,
  options: { maxRequests?: number; windowMs?: number } = {}
): RateLimitResult {
  const maxRequests = options.maxRequests ?? 10;
  const windowMs = options.windowMs ?? 60_000;
  const now = Date.now();
  const cutoff = now - windowMs;

  // Periodic bounded eviction so memory stays minimal
  if (store.size >= MAX_TRACKED_CLIENTS && !store.has(clientKey)) {
    for (const [key, rec] of store.entries()) {
      const fresh = rec.timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) {
        store.delete(key);
      } else {
        rec.timestamps = fresh;
      }
      if (store.size < MAX_TRACKED_CLIENTS) break;
    }
    if (store.size >= MAX_TRACKED_CLIENTS) {
      const oldestKey = store.keys().next().value;
      if (oldestKey) store.delete(oldestKey);
    }
  }

  const record = store.get(clientKey) ?? { timestamps: [] };
  record.timestamps = record.timestamps.filter((ts) => ts > cutoff);

  if (record.timestamps.length >= maxRequests) {
    const oldest = record.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    store.set(clientKey, record);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  record.timestamps.push(now);
  store.set(clientKey, record);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - record.timestamps.length),
    retryAfterSeconds: 0,
  };
}
