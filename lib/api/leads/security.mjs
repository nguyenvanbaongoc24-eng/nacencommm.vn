import { createHash, timingSafeEqual } from "node:crypto";

export function sha256(value) {
  return createHash("sha256").update(value).digest("hex");
}

export function hashIdentifier(value, secret = "local-development-only") {
  return sha256(`${secret}:${value}`);
}

export function safeEqual(left, right) {
  const leftBuffer = Buffer.from(left ?? "");
  const rightBuffer = Buffer.from(right ?? "");
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function clientIp(headers) {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip")?.trim() || "unknown";
}

export function createSlidingWindowRateLimiter({ now = () => Date.now(), windowMs = 15 * 60_000, maxPerIp = 10, maxPerPhone = 3 } = {}) {
  const attempts = new Map();

  function allowed(key, maximum) {
    const timestamp = now();
    const recent = (attempts.get(key) ?? []).filter((entry) => entry > timestamp - windowMs);
    if (recent.length >= maximum) {
      attempts.set(key, recent);
      return false;
    }
    recent.push(timestamp);
    attempts.set(key, recent);
    return true;
  }

  return {
    check({ ipHash, phoneHash }) {
      return allowed(`ip:${ipHash}`, maxPerIp) && allowed(`phone:${phoneHash}`, maxPerPhone);
    },
  };
}

export function createIdempotencyStore({ now = () => Date.now(), ttlMs = 24 * 60 * 60_000 } = {}) {
  const entries = new Map();

  return {
    async execute(key, operation) {
      const timestamp = now();
      for (const [storedKey, entry] of entries) {
        if (entry.expiresAt <= timestamp) entries.delete(storedKey);
      }
      const existing = entries.get(key);
      if (existing) return { replayed: true, value: await existing.promise };

      const promise = Promise.resolve().then(operation);
      entries.set(key, { expiresAt: timestamp + ttlMs, promise });
      try {
        return { replayed: false, value: await promise };
      } catch (error) {
        entries.delete(key);
        throw error;
      }
    },
  };
}
