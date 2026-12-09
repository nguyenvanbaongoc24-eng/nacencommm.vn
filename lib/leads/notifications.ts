import { Resend } from "resend";
import type { LeadRecord } from "./schema";

/**
 * Gửi email thông báo cho đội kinh doanh qua Resend (chỉ gồm thông tin cần để gọi lại).
 * Lỗi gửi email chỉ ghi log mã lỗi + lead id (KHÔNG in PII), tuyệt đối không làm mất lead đã lưu.
 */
export async function sendLeadEmail(record: LeadRecord): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const emailTo = process.env.EMAIL_TO;
  if (!apiKey || !emailTo) {
    console.warn("[leads] LEAD_EMAIL_SKIPPED_NO_CONFIG", { id: record.id });
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const from = process.env.EMAIL_FROM || "Nacencomm CA2 <onboarding@resend.dev>";
    const recipients = emailTo
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const subjectPrefix = record.status === "test" ? "[TEST] " : "";
    await resend.emails.send({
      from,
      to: recipients,
      subject: `${subjectPrefix}[Lead mới] ${record.id} - ${record.product || "Tư vấn chung"}`,
      text: [
        `Mã yêu cầu: ${record.id}`,
        `Họ tên: ${record.name}`,
        `Số điện thoại: ${record.phone}`,
        `Email: ${record.email || "(không cung cấp)"}`,
        `Công ty: ${record.company || "(không cung cấp)"}`,
        `Sản phẩm quan tâm: ${record.product || "(không chọn)"}`,
        `Ghi chú: ${record.message || "(không có)"}`,
        `Nguồn trang: ${record.sourceUrl || "(không rõ)"}`,
      ].join("\n"),
    });
  } catch (err) {
    const code = err && typeof err === "object" && "name" in err ? String(err.name) : "RESEND_ERROR";
    console.error("[leads] LEAD_EMAIL_FAILED", { id: record.id, code });
  }
}

/**
 * Adapter webhook tùy chọn (LEAD_WEBHOOK_URL) để đẩy sang CRM CA2 sau này.
 * Log chỉ ghi lead id và mã lỗi/HTTP status, KHÔNG in PII.
 */
export async function forwardLeadWebhook(record: LeadRecord): Promise<void> {
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (!webhookUrl) return;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5_000);
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (process.env.LEAD_WEBHOOK_SECRET) {
      headers["x-webhook-secret"] = process.env.LEAD_WEBHOOK_SECRET;
    }
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(record),
      signal: controller.signal,
    });
    if (!res.ok) {
      console.error("[leads] LEAD_WEBHOOK_HTTP_ERROR", { id: record.id, status: res.status });
    }
  } catch (err) {
    const code = err && typeof err === "object" && "name" in err ? String(err.name) : "WEBHOOK_ERROR";
    console.error("[leads] LEAD_WEBHOOK_FAILED", { id: record.id, code });
  } finally {
    clearTimeout(timeout);
  }
}
