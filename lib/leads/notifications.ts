import { Resend } from "resend";
import type { LeadRecord } from "./schema";

/**
 * Gửi email thông báo cho đội kinh doanh qua Resend.
 * Lỗi gửi email chỉ ghi log, tuyệt đối không làm mất lead đã lưu.
 */
export async function sendLeadEmail(record: LeadRecord): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const emailTo = process.env.EMAIL_TO;
  if (!apiKey || !emailTo) {
    console.info("[leads] Bỏ qua gửi email: chưa cấu hình RESEND_API_KEY hoặc EMAIL_TO.");
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const from = process.env.EMAIL_FROM || "Nacencomm CA2 <onboarding@resend.dev>";
    const recipients = emailTo
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    await resend.emails.send({
      from,
      to: recipients,
      subject: `[Lead mới] ${record.name} - ${record.product || "Tư vấn chung"}`,
      text: [
        `Mã yêu cầu: ${record.id}`,
        `Thời điểm: ${record.createdAt}`,
        `Họ tên: ${record.name}`,
        `Số điện thoại: ${record.phone}`,
        `Email: ${record.email || "(không cung cấp)"}`,
        `Công ty: ${record.company || "(không cung cấp)"}`,
        `Sản phẩm quan tâm: ${record.product || "(không chọn)"}`,
        `Ghi chú: ${record.message || "(không có)"}`,
        `URL nguồn: ${record.sourceUrl || "(không rõ)"}`,
        `UTM: ${JSON.stringify(record.utm)}`,
        `Đồng ý dữ liệu: ${record.consentAt} (${record.consentVersion})`,
      ].join("\n"),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "unknown error";
    console.error("[leads] Gửi email Resend thất bại (lead vẫn đã lưu):", msg);
  }
}

/**
 * Adapter webhook tùy chọn (LEAD_WEBHOOK_URL) để đẩy sang CRM CA2 sau này.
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
      console.error(`[leads] Webhook phản hồi HTTP ${res.status}`);
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : "unknown error";
    console.error("[leads] Gửi webhook CRM thất bại (lead vẫn đã lưu):", msg);
  } finally {
    clearTimeout(timeout);
  }
}
