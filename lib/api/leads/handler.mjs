import { clientIp, hashIdentifier, sha256 } from "./security.mjs";
import { createNotificationAdapter } from "./notifications.mjs";
import { routeLead } from "./routing.mjs";
import { consentVersion, hasConsentConfiguration } from "./contract.mjs";
import { createLeadStore } from "./stores.mjs";
import { createStrapiLead, DuplicateLeadError, StrapiLeadError } from "./strapi.mjs";
import { verifyTurnstile } from "./turnstile.mjs";
import { isHoneypotFilled, validateLeadPayload } from "./validation.mjs";

const JSON_HEADERS = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };

function json(body, status, headers = {}) {
  return Response.json(body, { status, headers: { ...JSON_HEADERS, ...headers } });
}

function configuredOrigins(environment) {
  return (environment.LEAD_ALLOWED_ORIGINS ?? "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function cors(request, environment) {
  const origin = request.headers.get("origin");
  if (origin && !configuredOrigins(environment).includes(origin)) return { allowed: false, headers: { Vary: "Origin" } };
  return {
    allowed: true,
    headers: origin
      ? {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Idempotency-Key",
          "Access-Control-Max-Age": "600",
          Vary: "Origin",
        }
      : { Vary: "Origin" },
  };
}

function retentionUntil(now, environment) {
  const configuredDays = Number.parseInt(environment.LEAD_RETENTION_DAYS ?? "180", 10);
  const days = Number.isInteger(configuredDays) && configuredDays > 0 && configuredDays <= 3650 ? configuredDays : 180;
  return new Date(now.getTime() + days * 86_400_000).toISOString();
}

function idempotencyKey(request, lead, environment) {
  const supplied = request.headers.get("idempotency-key")?.trim();
  const material = supplied && /^[A-Za-z0-9_-]{16,128}$/.test(supplied)
    ? `header:${supplied}`
    : `fingerprint:${lead.phone}:${lead.taxId}:${lead.productInterests.join(",")}:${lead.consentVersion}`;
  return sha256(`${environment.LEAD_IDEMPOTENCY_SECRET ?? "local-development-only"}:${material}`);
}

export function createLeadHandler({
  environment = process.env,
  now = () => new Date(),
  store = createLeadStore({ environment, now: () => now().getTime() }),
  rateLimiter = store.rateLimiter,
  idempotencyStore = store.idempotencyStore,
  route = routeLead,
  createLead = createStrapiLead,
  turnstileVerifier = verifyTurnstile,
  notifier = createNotificationAdapter({ mode: environment.LEAD_NOTIFICATION_ADAPTER ?? "console", outboxDir: environment.LEAD_NOTIFICATION_OUTBOX_DIR }),
} = {}) {
  async function post(request) {
    const corsResult = cors(request, environment);
    if (!corsResult.allowed) return json({ success: false, errorCode: "FORBIDDEN", message: "Yêu cầu không được chấp nhận." }, 403, corsResult.headers);
    if (store.configurationError || !hasConsentConfiguration(environment)) {
      return json({ success: false, errorCode: "SERVICE_UNAVAILABLE", message: "Hệ thống đang bận. Vui lòng thử lại sau." }, 503, corsResult.headers);
    }

    if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
      return json({ success: false, errorCode: "INVALID_INPUT", message: "Dữ liệu gửi lên không đúng định dạng." }, 400, corsResult.headers);
    }

    let rawPayload;
    try {
      rawPayload = await request.json();
    } catch {
      return json({ success: false, errorCode: "INVALID_INPUT", message: "Dữ liệu gửi lên không đúng định dạng." }, 400, corsResult.headers);
    }

    if (isHoneypotFilled(rawPayload)) {
      // A neutral success response keeps the trap opaque and creates no lead.
      return json({ success: true, message: "Yêu cầu đã được tiếp nhận." }, 202, corsResult.headers);
    }

    const turnstile = await turnstileVerifier({
      token: rawPayload.turnstileToken,
      secret: environment.TURNSTILE_SECRET,
      environment,
    });
    if (!turnstile.ok) {
      const status = turnstile.configurationError || turnstile.serviceUnavailable ? 503 : 400;
      const errorCode = status === 503 ? "SERVICE_UNAVAILABLE" : "TURNSTILE_FAILED";
      return json({ success: false, errorCode, message: status === 503 ? "Hệ thống đang bận. Vui lòng thử lại sau." : "Không thể xác thực yêu cầu. Vui lòng thử lại." }, status, corsResult.headers);
    }

    const currentTime = now();
    const validation = validateLeadPayload(rawPayload, currentTime, consentVersion(environment));
    if (!validation.ok) {
      return json({ success: false, errorCode: "INVALID_INPUT", message: "Dữ liệu gửi lên không đúng định dạng.", fields: validation.fields }, 400, corsResult.headers);
    }

    const lead = validation.value;
    const secret = environment.LEAD_RATE_LIMIT_SECRET ?? environment.LEAD_IDEMPOTENCY_SECRET ?? "local-development-only";
    const ipHash = hashIdentifier(clientIp(request.headers), secret);
    const phoneHash = hashIdentifier(lead.phone, secret);
    let rateAllowed;
    try {
      rateAllowed = await rateLimiter.check({ ipHash, phoneHash });
    } catch {
      return json({ success: false, errorCode: "SERVICE_UNAVAILABLE", message: "Hệ thống đang bận. Vui lòng thử lại sau." }, 503, corsResult.headers);
    }
    if (!rateAllowed) {
      return json({ success: false, errorCode: "RATE_LIMIT_EXCEEDED", message: "Quý khách đã gửi yêu cầu quá nhiều lần. Vui lòng thử lại sau." }, 429, corsResult.headers);
    }

    const key = idempotencyKey(request, lead, environment);
    try {
      const execution = await idempotencyStore.execute(key, async () => {
        const routing = await route(lead);
        const payload = {
          ...lead,
          branch: routing.branch,
          assignedTo: routing.assigneeName,
          assignedSalesUserId: routing.assigneeKey,
          status: "new",
          retentionUntil: retentionUntil(currentTime, environment),
          idempotencyKey: key,
          accessLog: [{ event: "created", at: currentTime.toISOString(), actor: "public-lead-api" }],
        };
        const result = await createLead({
          baseUrl: environment.STRAPI_URL,
          token: environment.STRAPI_LEAD_API_TOKEN,
          data: payload,
        });
        try {
          await notifier.notify({ ...payload, assigneeKey: routing.assigneeKey }, result);
        } catch {
          // Delivery adapters are deliberately non-blocking. Do not log lead data.
        }
        return result;
      });
      if (execution.inProgress) {
        return json({ success: false, errorCode: "REQUEST_IN_PROGRESS", message: "Yêu cầu đang được xử lý. Vui lòng chờ." }, 409, corsResult.headers);
      }
      return json({ success: true, replayed: execution.replayed, message: "Yêu cầu đã được tiếp nhận." }, execution.replayed ? 200 : 201, corsResult.headers);
    } catch (error) {
      if (error instanceof DuplicateLeadError) {
        return json({ success: true, replayed: true, message: "Yêu cầu đã được tiếp nhận." }, 200, corsResult.headers);
      }
      if (error instanceof StrapiLeadError) {
        return json({ success: false, errorCode: "SERVICE_UNAVAILABLE", message: "Hệ thống đang bận. Vui lòng thử lại sau." }, 503, corsResult.headers);
      }
      return json({ success: false, errorCode: "SERVICE_UNAVAILABLE", message: "Hệ thống đang bận. Vui lòng thử lại sau." }, 503, corsResult.headers);
    }
  }

  function options(request) {
    const corsResult = cors(request, environment);
    if (!corsResult.allowed) return new Response(null, { status: 403, headers: corsResult.headers });
    return new Response(null, { status: 204, headers: corsResult.headers });
  }

  return { post, options };
}
