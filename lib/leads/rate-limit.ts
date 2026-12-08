/**
 * Giới hạn tần suất gửi lead theo ipHash (mặc định 5 yêu cầu / giờ).
 */
const WINDOW_MS = 60 * 60 * 1000; // 1 giờ
const hits = new Map<string, number[]>();

export function checkLeadRateLimit(ipHash: string): { allowed: boolean; retryAfterSec: number } {
  const maxPerHour = Number(process.env.LEAD_RATE_LIMIT_PER_HOUR || 5);
  const now = Date.now();
  const recent = (hits.get(ipHash) ?? []).filter((ts) => now - ts < WINDOW_MS);

  if (recent.length >= maxPerHour) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
    hits.set(ipHash, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  hits.set(ipHash, recent);
  return { allowed: true, retryAfterSec: 0 };
}
