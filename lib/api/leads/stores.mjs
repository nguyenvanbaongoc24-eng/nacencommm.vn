import { randomUUID } from "node:crypto";

import { createIdempotencyStore, createSlidingWindowRateLimiter } from "./security.mjs";

const RATE_LIMIT_SCRIPT = `
local function under_limit(key, maximum, cutoff)
  redis.call('ZREMRANGEBYSCORE', key, 0, cutoff)
  return redis.call('ZCARD', key) < tonumber(maximum)
end
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
if not under_limit(KEYS[1], ARGV[3], now - window) then return 0 end
if not under_limit(KEYS[2], ARGV[4], now - window) then return 0 end
redis.call('ZADD', KEYS[1], now, ARGV[5])
redis.call('PEXPIRE', KEYS[1], window)
redis.call('ZADD', KEYS[2], now, ARGV[5])
redis.call('PEXPIRE', KEYS[2], window)
return 1
`;

function production(environment) {
  return environment.NODE_ENV === "production";
}

function numberSetting(value, fallback) {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function unavailable(reason) {
  return {
    configurationError: reason,
    rateLimiter: { async check() { return false; } },
    idempotencyStore: { async execute() { throw new Error(reason); } },
  };
}

function createMemoryStore(environment, now) {
  return {
    rateLimiter: createSlidingWindowRateLimiter({
      now,
      windowMs: numberSetting(environment.LEAD_RATE_LIMIT_WINDOW_MS, 15 * 60_000),
      maxPerIp: numberSetting(environment.LEAD_RATE_LIMIT_IP_MAX, 10),
      maxPerPhone: numberSetting(environment.LEAD_RATE_LIMIT_PHONE_MAX, 3),
    }),
    idempotencyStore: createIdempotencyStore({
      now,
      ttlMs: numberSetting(environment.LEAD_IDEMPOTENCY_TTL_MS, 24 * 60 * 60_000),
    }),
  };
}

function createUpstashCommand({ url, token, fetchFn, timeoutMs = 10_000 }) {
  const baseUrl = url.replace(/\/$/u, "");
  return async function command(payload) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchFn(baseUrl, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Shared lead store is unavailable.");
      const body = await response.json();
      if (body?.error) throw new Error("Shared lead store rejected the operation.");
      return body?.result;
    } finally {
      clearTimeout(timeout);
    }
  };
}

/**
 * Uses Redis REST because serverless request instances do not share process
 * memory. Every key receives a one-way hash before it reaches Redis.
 */
export function createUpstashLeadStore({ environment, fetchFn = fetch, now = () => Date.now() }) {
  const command = createUpstashCommand({
    url: environment.UPSTASH_REDIS_REST_URL,
    token: environment.UPSTASH_REDIS_REST_TOKEN,
    fetchFn,
  });
  const windowMs = numberSetting(environment.LEAD_RATE_LIMIT_WINDOW_MS, 15 * 60_000);
  const maxPerIp = numberSetting(environment.LEAD_RATE_LIMIT_IP_MAX, 10);
  const maxPerPhone = numberSetting(environment.LEAD_RATE_LIMIT_PHONE_MAX, 3);
  const idempotencyTtlMs = numberSetting(environment.LEAD_IDEMPOTENCY_TTL_MS, 24 * 60 * 60_000);

  return {
    rateLimiter: {
      async check({ ipHash, phoneHash }) {
        const result = await command([
          "EVAL",
          RATE_LIMIT_SCRIPT,
          "2",
          `nacencomm:lead:rate:ip:${ipHash}`,
          `nacencomm:lead:rate:phone:${phoneHash}`,
          String(now()),
          String(windowMs),
          String(maxPerIp),
          String(maxPerPhone),
          randomUUID(),
        ]);
        return result === 1 || result === "1";
      },
    },
    idempotencyStore: {
      async execute(key, operation) {
        const redisKey = `nacencomm:lead:idempotency:${key}`;
        const claimed = await command(["SET", redisKey, "pending", "NX", "PX", String(idempotencyTtlMs)]);
        if (claimed !== "OK") {
          const state = await command(["GET", redisKey]);
          return state === "accepted" ? { replayed: true, value: undefined } : { inProgress: true, value: undefined };
        }
        try {
          const value = await operation();
          await command(["SET", redisKey, "accepted", "XX", "PX", String(idempotencyTtlMs)]);
          return { replayed: false, value };
        } catch (error) {
          await command(["DEL", redisKey]).catch(() => undefined);
          throw error;
        }
      },
    },
  };
}

export function createLeadStore({ environment = process.env, fetchFn = fetch, now = () => Date.now() } = {}) {
  const mode = environment.LEAD_STORE ?? (production(environment) ? "unconfigured" : "memory");
  if (mode === "memory") {
    if (production(environment)) return unavailable("Shared lead store is required in production.");
    return createMemoryStore(environment, now);
  }
  if (mode === "upstash") {
    if (!environment.UPSTASH_REDIS_REST_URL || !environment.UPSTASH_REDIS_REST_TOKEN) {
      return unavailable("Upstash lead store is not configured.");
    }
    return createUpstashLeadStore({ environment, fetchFn, now });
  }
  return unavailable("Lead store mode is not configured.");
}
