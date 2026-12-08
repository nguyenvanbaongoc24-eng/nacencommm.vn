import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { leadPayloadSchema, type LeadRecord } from "@/lib/leads/schema";
import { getLeadStore, hashIp } from "@/lib/leads/store";
import { checkLeadRateLimit } from "@/lib/leads/rate-limit";
import { forwardLeadWebhook, sendLeadEmail } from "@/lib/leads/notifications";

// Next.js 16 (cacheComponents: true) chạy Route Handler mặc định trên Node.js runtime.

function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

async function verifyTurnstile(token: string, rawIp: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Chưa cấu hình khóa -> chỉ dùng honeypot + rate-limit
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

  // 1. Kiểm tra Honeypot trước khi xử lý
  if (
    rawBody &&
    typeof rawBody === "object" &&
    "website" in rawBody &&
    typeof (rawBody as { website?: unknown }).website === "string" &&
    (rawBody as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json(
      { ok: false, error: "Yêu cầu không hợp lệ." },
      { status: 400 }
    );
  }

  // 2. Hash IP & kiểm tra giới hạn tần suất (5/giờ)
  const rawIp = extractClientIp(req);
  const ipHash = hashIp(rawIp);
  const rate = checkLeadRateLimit(ipHash);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Quý khách đã gửi quá nhiều yêu cầu trong thời gian ngắn. Vui lòng thử lại sau hoặc gọi hotline 1900 54 54 07.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  // 3. Xác thực payload bằng zod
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

  // 4. Xác minh Cloudflare Turnstile (nếu đã cấu hình TURNSTILE_SECRET_KEY)
  const turnstileOk = await verifyTurnstile(data.turnstileToken, rawIp);
  if (!turnstileOk) {
    return NextResponse.json(
      { ok: false, error: "Xác minh chống spam không thành công. Vui lòng thử lại." },
      { status: 400 }
    );
  }

  // 5. Lưu lead qua LeadStore (Postgres/Neon hoặc FileStore cục bộ)
  const nowIso = new Date().toISOString();
  const id = `LEAD-${nowIso.slice(0, 10).replace(/-/g, "")}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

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
    status: "new",
  };

  try {
    const store = getLeadStore();
    await store.save(record);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "unknown error";
    console.error("[leads] Lỗi lưu trữ lead:", msg);
    return NextResponse.json(
      {
        ok: false,
        error: "Không thể lưu yêu cầu lúc này. Quý khách vui lòng thử lại hoặc gọi 1900 54 54 07.",
      },
      { status: 500 }
    );
  }

  // 6. Gửi email Resend & Webhook CRM (chịu lỗi độc lập, không làm mất lead)
  await Promise.allSettled([sendLeadEmail(record), forwardLeadWebhook(record)]);

  return NextResponse.json({ ok: true, id: record.id, createdAt: record.createdAt }, { status: 201 });
}
