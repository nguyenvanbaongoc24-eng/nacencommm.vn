import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { leadPayloadSchema, type LeadRecord } from "@/lib/leads/schema";
import { getLeadStore, hashIp, LeadStorageUnavailableError } from "@/lib/leads/store";
import { forwardLeadWebhook, sendLeadEmail } from "@/lib/leads/notifications";

// Next.js 16 (cacheComponents: true) chạy Route Handler mặc định trên Node.js runtime.
// PR #1 (Batch 1 P0): fail-closed 503 khi thiếu DATABASE_URL ở production/preview.

const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 giờ

function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

async function verifyTurnstile(token: string, rawIp: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Chưa cấu hình khóa -> chỉ dùng honeypot + DB rate-limit
  if (!token) return false;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5_000);
  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      remoteip: rawIp,
    });
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: controller.signal,
    });
    if (!res.ok) return false;
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(req: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu gửi lên không đúng định dạng JSON." },
      { status: 400 }
    );
  }

  // 1. Kiểm tra Honeypot
  if (
    rawBody &&
    typeof rawBody === "object" &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json({ ok: false, error: "Yêu cầu không hợp lệ." }, { status: 400 });
  }

  // 2. Xác thực payload bằng zod
  const parsed = leadPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue?.message || "Thông tin chưa hợp lệ. Vui lòng kiểm tra lại.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const rawIp = extractClientIp(req);
  const ipHash = hashIp(rawIp);

  // 3. Kiểm tra lưu trữ sẵn sàng trước (production thiếu DATABASE_URL -> 503, KHÔNG mất dữ liệu)
  let store;
  try {
    store = getLeadStore();
  } catch (err) {
    const code = err instanceof LeadStorageUnavailableError ? err.code : "LEAD_STORE_INIT_ERROR";
    console.error("[leads] STORAGE_UNAVAILABLE", { code });
    return NextResponse.json(
      {
        ok: false,
        error: "Hệ thống tiếp nhận yêu cầu đang tạm bảo trì. Quý khách vui lòng gọi trực tiếp hotline 1900 54 54 07.",
      },
      { status: 503 }
    );
  }

  // 4. Giới hạn tần suất dựa trên bảng leads trong khung 1 giờ (theo ip_hash và theo số điện thoại)
  const ipLimit = Number(process.env.LEAD_RATE_LIMIT_PER_HOUR || 5);
  const phoneLimit = Number(process.env.LEAD_PHONE_RATE_LIMIT_PER_HOUR || 3);
  const sinceIso = new Date(Date.now() - RATE_WINDOW_MS).toISOString();

  try {
    const [ipCount, phoneCount] = await Promise.all([
      store.countRecentByIpHash(ipHash, sinceIso),
      store.countRecentByPhone(data.phone, sinceIso),
    ]);
    if (ipCount >= ipLimit || phoneCount >= phoneLimit) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Quý khách đã gửi quá nhiều yêu cầu trong thời gian ngắn. Vui lòng thử lại sau 1 giờ hoặc gọi hotline 1900 54 54 07.",
        },
        { status: 429, headers: { "Retry-After": "3600" } }
      );
    }
  } catch (err) {
    const code = err && typeof err === "object" && "code" in err ? String(err.code) : "DB_RATE_CHECK_ERROR";
    console.error("[leads] LEAD_RATE_CHECK_FAILED", { code });
    return NextResponse.json(
      {
        ok: false,
        error: "Hệ thống tiếp nhận yêu cầu đang tạm gián đoạn. Quý khách vui lòng gọi hotline 1900 54 54 07.",
      },
      { status: 503 }
    );
  }

  // 5. Xác minh Cloudflare Turnstile (nếu đã cấu hình TURNSTILE_SECRET_KEY)
  const turnstileOk = await verifyTurnstile(data.turnstileToken, rawIp);
  if (!turnstileOk) {
    return NextResponse.json(
      { ok: false, error: "Xác minh chống spam không thành công. Vui lòng thử lại." },
      { status: 400 }
    );
  }

  // 6. Lưu lead vào Postgres/Neon (hoặc FileStore khi NODE_ENV=development)
  const nowIso = new Date().toISOString();
  const id = `LEAD-${nowIso.slice(0, 10).replace(/-/g, "")}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
  const isTestLead = data.name.trim().toUpperCase().startsWith("TEST");

  const record: LeadRecord = {
    id,
    createdAt: data.submittedAt || nowIso,
    name: data.name,
    phone: data.phone,
    email: data.email,
    company: data.company,
    product: data.product,
    message: data.message,
    sourceUrl: data.sourceUrl || req.headers.get("referer") || "",
    utm: data.utm,
    ipHash,
    userAgent: (req.headers.get("user-agent") || "").slice(0, 300),
    consentAt: nowIso,
    consentVersion: data.consentVersion,
    status: isTestLead ? "test" : "new",
  };

  try {
    await store.save(record);
  } catch (err) {
    const code = err && typeof err === "object" && "code" in err ? String(err.code) : "DB_SAVE_ERROR";
    console.error("[leads] LEAD_DB_SAVE_FAILED", { id: record.id, code });
    return NextResponse.json(
      {
        ok: false,
        error: "Không thể lưu yêu cầu lúc này. Quý khách vui lòng thử lại hoặc gọi hotline 1900 54 54 07.",
      },
      { status: 503 }
    );
  }

  // 7. Gửi email Resend & Webhook CRM (chịu lỗi độc lập, không làm mất lead)
  await Promise.allSettled([sendLeadEmail(record), forwardLeadWebhook(record)]);

  return NextResponse.json({ ok: true, id: record.id, createdAt: record.createdAt }, { status: 201 });
}
