import assert from "node:assert/strict";
import { mkdtemp, readdir, readFile, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import { createLeadHandler } from "../../lib/api/leads/handler.mjs";
import { createNotificationAdapter } from "../../lib/api/leads/notifications.mjs";
import { createIdempotencyStore, createSlidingWindowRateLimiter } from "../../lib/api/leads/security.mjs";
import { createStrapiLead, DuplicateLeadError } from "../../lib/api/leads/strapi.mjs";
import { canModifyLead, canReadLead } from "../../cms/src/api/lead/services/access-control.mjs";

const fixedNow = () => new Date("2026-11-14T07:00:00.000Z");
const validPayload = {
  productSlug: "chu-ky-so-tu-xa",
  companyName: "[MẪU] Công ty An Toàn",
  taxId: "0101234567",
  representativeName: "[MẪU] Nguyễn An",
  city: "Hà Nội",
  phoneNumber: "0912345678",
  email: "demo@example.test",
  preferredContactChannel: "email",
  notes: "[MẪU] Yêu cầu báo giá",
  consent: true,
  consentVersion: "[MẪU]-2026-01",
  sourcePage: "/product/chu-ky-so-tu-xa",
  utm: { source: "[MẪU] test" },
};

function request(payload = validPayload, { headers = {}, idempotencyKey } = {}) {
  return new Request("http://localhost:3000/api/leads", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": "198.51.100.42",
      ...(idempotencyKey ? { "idempotency-key": idempotencyKey } : {}),
      ...headers,
    },
    body: JSON.stringify(payload),
  });
}

function handler(overrides = {}) {
  const environment = {
    STRAPI_URL: "http://127.0.0.1:1337",
    STRAPI_LEAD_API_TOKEN: "[MẪU]-local-token",
    LEAD_IDEMPOTENCY_SECRET: "[MẪU]-idempotency-secret",
    LEAD_RATE_LIMIT_SECRET: "[MẪU]-rate-secret",
    LEAD_ALLOWED_ORIGINS: "http://localhost:3000",
    LEAD_NOTIFICATION_ADAPTER: "console",
    ...overrides.environment,
  };
  return createLeadHandler({
    environment,
    now: fixedNow,
    rateLimiter: overrides.rateLimiter ?? createSlidingWindowRateLimiter({ now: () => fixedNow().getTime(), maxPerIp: 30, maxPerPhone: 30 }),
    idempotencyStore: overrides.idempotencyStore ?? createIdempotencyStore({ now: () => fixedNow().getTime() }),
    route: overrides.route ?? (async () => ({ branch: "ha_noi", assigneeKey: "sample-sales-1", assigneeName: "[MẪU] Sales 1" })),
    createLead: overrides.createLead ?? (async ({ data }) => {
      assert.equal(data.phone, "0912345678");
      assert.equal(data.status, "new");
      assert.equal(data.consentAt, "2026-11-14T07:00:00.000Z");
      assert.equal(data.retentionUntil, "2027-05-13T07:00:00.000Z");
      return { documentId: "[MẪU]-lead-1" };
    }),
    notifier: overrides.notifier ?? { notify: async () => {} },
  });
}

test("accepts a valid consented lead and sends only server-side data to Strapi", async () => {
  const response = await handler().post(request());
  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { success: true, replayed: false, message: "Yêu cầu đã được tiếp nhận." });
});

test("rejects missing consent and invalid Vietnamese contact details", async () => {
  const noConsent = await handler().post(request({ ...validPayload, consent: false }));
  assert.equal(noConsent.status, 400);
  assert.deepEqual((await noConsent.json()).fields, ["consent"]);

  const invalid = await handler().post(request({ ...validPayload, phoneNumber: "0212345678", email: "not-an-email", taxId: "bad" }));
  assert.equal(invalid.status, 400);
  assert.deepEqual((await invalid.json()).fields, ["phone", "email", "taxId"]);
});

test("accepts a honeypot submission without persisting it", async () => {
  let calls = 0;
  const response = await handler({ createLead: async () => { calls += 1; return { documentId: "unexpected" }; } }).post(request({ ...validPayload, website: "https://bot.invalid" }));
  assert.equal(response.status, 202);
  assert.equal(calls, 0);
});

test("enforces rate limits by hashed IP and phone", async () => {
  const limiter = createSlidingWindowRateLimiter({ now: () => fixedNow().getTime(), maxPerIp: 10, maxPerPhone: 2 });
  const local = handler({ rateLimiter: limiter });
  assert.equal((await local.post(request({ ...validPayload, taxId: "0101234568" }, { idempotencyKey: "valid-idempotency-key-0001" }))).status, 201);
  assert.equal((await local.post(request({ ...validPayload, taxId: "0101234569" }, { idempotencyKey: "valid-idempotency-key-0002" }))).status, 201);
  assert.equal((await local.post(request({ ...validPayload, taxId: "0101234570" }, { idempotencyKey: "valid-idempotency-key-0003" }))).status, 429);
});

test("replays duplicate idempotency keys without creating two Strapi records", async () => {
  let calls = 0;
  const local = handler({ createLead: async () => { calls += 1; return { documentId: "[MẪU]-one" }; } });
  const options = { idempotencyKey: "valid-idempotency-key-duplicate" };
  assert.equal((await local.post(request(validPayload, options))).status, 201);
  const replay = await local.post(request(validPayload, options));
  assert.equal(replay.status, 200);
  assert.equal((await replay.json()).replayed, true);
  assert.equal(calls, 1);
});

test("Strapi client sends its server-only token and recognizes a durable idempotency conflict", async () => {
  let captured;
  await assert.rejects(
    createStrapiLead({
      baseUrl: "http://127.0.0.1:1337",
      token: "[MẪU]-server-only-token",
      data: { idempotencyKey: "hashed-key" },
      fetchFn: async (url, options) => {
        captured = { url, options };
        return new Response(JSON.stringify({ error: { details: { errors: [{ path: ["idempotencyKey"] }] } } }), { status: 400 });
      },
    }),
    DuplicateLeadError,
  );
  assert.equal(captured.url, "http://127.0.0.1:1337/api/leads");
  assert.equal(captured.options.headers.Authorization, "Bearer [MẪU]-server-only-token");
});

test("returns a generic error when Strapi is unavailable and never falls back to mock data", async () => {
  const response = await handler({ createLead: async () => { throw new Error("ECONNREFUSED internal endpoint"); } }).post(request());
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { success: false, errorCode: "SERVICE_UNAVAILABLE", message: "Hệ thống đang bận. Vui lòng thử lại sau." });
});

test("CORS permits the configured origin only", async () => {
  const local = handler();
  assert.equal((await local.options(new Request("http://localhost:3000/api/leads", { headers: { origin: "http://localhost:3000" } }))).status, 204);
  assert.equal((await local.post(request(validPayload, { headers: { origin: "https://untrusted.invalid" } }))).status, 403);
});

test("processes 20 distinct valid local requests without leaking rate-limit state across identities", async () => {
  let calls = 0;
  const local = handler({ createLead: async () => ({ documentId: `[MẪU]-${++calls}` }) });
  const responses = await Promise.all(Array.from({ length: 20 }, (_, index) => {
    const phone = `09${String(12000000 + index).padStart(8, "0")}`;
    return local.post(request({ ...validPayload, phoneNumber: phone, taxId: `01012${String(30000 + index).padStart(5, "0")}` }, { idempotencyKey: `valid-idempotency-key-load-${String(index).padStart(3, "0")}` }));
  }));
  assert.deepEqual(responses.map((response) => response.status), Array(20).fill(201));
  assert.equal(calls, 20);
});

test("Sales is scoped to its assigned lead; Admin sees all; Editor and Creator see none", () => {
  const lead = { assignedSalesUserId: "sales-1" };
  assert.equal(canReadLead({ role: "Sales", salesUserId: "sales-1" }, lead), true);
  assert.equal(canModifyLead({ role: "Sales", salesUserId: "sales-2" }, lead), false);
  assert.equal(canReadLead({ role: "Admin" }, lead), true);
  assert.equal(canReadLead({ role: "Editor", salesUserId: "sales-1" }, lead), false);
  assert.equal(canReadLead({ role: "Creator", salesUserId: "sales-1" }, lead), false);
});

test("file adapter writes a redacted local notification only", async () => {
  const dir = await mkdtemp(join(tmpdir(), "nacencomm-lead-outbox-"));
  const adapter = createNotificationAdapter({ mode: "file", outboxDir: dir });
  await adapter.notify({ branch: "ha_noi", assigneeKey: "sample-sales-1", phone: "0912345678" }, { documentId: "[MẪU]-lead-file" });
  const [name] = await readdir(dir);
  const body = await readFile(join(dir, name), "utf8");
  assert.match(body, /\[MẪU\]-lead-file/);
  assert.doesNotMatch(body, /0912345678/);
});

test("privacy export and delete scripts remain dry-run only for fake local input", async () => {
  const dir = await mkdtemp(join(tmpdir(), "nacencomm-lead-privacy-"));
  const file = join(dir, "[MẪU]-leads.json");
  await writeFile(file, JSON.stringify([{ idempotencyKey: "[MẪU]-privacy-key", phone: "0912345678" }]));
  for (const script of ["scripts/export-lead-request.mjs", "scripts/delete-lead-request.mjs"]) {
    const result = spawnSync(process.execPath, [script, "--input", file, "--lead-key", "[MẪU]-privacy-key", "--dry-run"], { encoding: "utf8" });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /DRY RUN/);
    assert.doesNotMatch(result.stdout, /0912345678/);
  }
});
