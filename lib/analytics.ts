"use client";

export type AnalyticsEventName =
  | "pricing_view"
  | "pricing_tab_change"
  | "pricing_estimator_use"
  | "cta_quote_click"
  | "lead_submit";

/**
 * Chỉ cho phép các tham số kỹ thuật phi định danh (không bao giờ chứa tên, SĐT, email, MST).
 */
export interface AnalyticsEventParams {
  page_path?: string;
  group_id?: string;
  tab_name?: string;
  audience?: string;
  vat_mode?: "excl_vat" | "incl_vat";
  product_slug?: string;
  plan_id?: string;
  estimated_volume?: number;
  cta_location?: string;
  form_type?: string;
}

export const ANALYTICS_CONSENT_KEY = "nacencomm_analytics_consent";

export function getGaMeasurementId(): string {
  return (process.env.NEXT_PUBLIC_GA_ID || "").trim();
}

export function getAnalyticsConsent(): "granted" | "denied" | "unset" {
  if (typeof window === "undefined") return "unset";
  try {
    const val = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    if (val === "granted" || val === "denied") return val;
    return "unset";
  } catch {
    return "unset";
  }
}

export function setAnalyticsConsent(value: "granted" | "denied"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
  } catch {
    // Bỏ qua khi trình duyệt chặn storage
  }
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Gửi sự kiện GA4 có điều kiện:
 * - Chỉ chạy khi đã cấu hình NEXT_PUBLIC_GA_ID.
 * - Chỉ chạy khi người dùng đã đồng ý cookie phân tích.
 * - Tuyệt đối không gửi PII.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsEventParams = {}
): void {
  if (typeof window === "undefined") return;
  const gaId = getGaMeasurementId();
  if (!gaId) return;
  if (getAnalyticsConsent() !== "granted") return;

  const safeParams: Record<string, string | number> = {};
  const allowedKeys: (keyof AnalyticsEventParams)[] = [
    "page_path",
    "group_id",
    "tab_name",
    "audience",
    "vat_mode",
    "product_slug",
    "plan_id",
    "estimated_volume",
    "cta_location",
    "form_type",
  ];

  for (const key of allowedKeys) {
    const val = params[key];
    if (typeof val === "string" || typeof val === "number") {
      safeParams[key] = val;
    }
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, safeParams);
  }
}
