import { randomUUID } from "node:crypto";

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
let developmentBypassWarned = false;

function isProduction(environment) {
  return environment.NODE_ENV === "production";
}

/** Server-only validation. A widget token is never trusted without Siteverify. */
export async function verifyTurnstile({ token, secret, environment = process.env, fetchFn = fetch }) {
  if (!secret) {
    if (isProduction(environment)) return { ok: false, configurationError: true };
    if (!developmentBypassWarned) {
      console.warn("[lead-turnstile] TURNSTILE_SECRET is absent; verification is bypassed only outside production.");
      developmentBypassWarned = true;
    }
    return { ok: true, bypassed: true };
  }
  if (typeof token !== "string" || token.length < 1 || token.length > 2048) return { ok: false };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    const body = new URLSearchParams({ secret, response: token, idempotency_key: randomUUID() });
    const response = await fetchFn(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) return { ok: false, serviceUnavailable: true };
    const result = await response.json();
    return result?.success === true ? { ok: true } : { ok: false };
  } catch {
    return { ok: false, serviceUnavailable: true };
  } finally {
    clearTimeout(timeout);
  }
}
