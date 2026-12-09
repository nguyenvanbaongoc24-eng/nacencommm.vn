import { z } from "zod";
import { ALL_PRODUCTS } from "@/data/products";

export const CONSENT_VERSION = "2026-12-08-v1";
export const CONSENT_LABEL_TEXT =
  "Tôi đồng ý để Nacencomm xử lý thông tin liên hệ để tư vấn theo Chính sách bảo vệ dữ liệu cá nhân";

export const VALID_PRODUCT_SLUGS: ReadonlySet<string> = new Set(
  ALL_PRODUCTS.map((p) => p.slug)
);

/**
 * Chuẩn hóa số điện thoại Việt Nam: bỏ khoảng trắng/dấu gạch, đổi +84 -> 0
 */
export function normalizeVnPhone(raw: string): string {
  const cleaned = raw.replace(/[\s.\-()]/g, "");
  if (cleaned.startsWith("+84")) return "0" + cleaned.slice(3);
  if (cleaned.startsWith("84") && cleaned.length >= 10) return "0" + cleaned.slice(2);
  return cleaned;
}

const VN_PHONE_RE = /^0(3|5|7|8|9|2)\d{8,9}$/;

export const leadPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập họ và tên (tối thiểu 2 ký tự).")
    .max(120, "Họ và tên tối đa 120 ký tự."),
  phone: z
    .string()
    .trim()
    .transform(normalizeVnPhone)
    .refine((v) => VN_PHONE_RE.test(v), {
      message: "Vui lòng nhập số điện thoại Việt Nam hợp lệ (10–11 số, bắt đầu bằng 0 hoặc +84).",
    }),
  email: z
    .string()
    .trim()
    .optional()
    .default("")
    .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
      message: "Địa chỉ email không đúng định dạng.",
    }),
  company: z.string().trim().max(160, "Tên công ty tối đa 160 ký tự.").optional().default(""),
  product: z.string().trim().max(100).optional().default(""),
  message: z.string().trim().max(2000, "Ghi chú tối đa 2000 ký tự.").optional().default(""),
  sourceUrl: z.string().trim().max(500).optional().default(""),
  utm: z.record(z.string(), z.string().max(200)).optional().default({}),
  submittedAt: z.string().datetime().optional(),
  consentAccepted: z.literal(true, {
    error: "Quý khách vui lòng tích đồng ý để Nacencomm xử lý thông tin liên hệ.",
  }),
  consentVersion: z.string().trim().max(40).optional().default(CONSENT_VERSION),
  formType: z.enum(["consult", "quote", "partner", "product"]).optional().default("consult"),
  website: z.string().optional().default(""), // Honeypot: phải rỗng
  turnstileToken: z.string().optional().default(""),
});

export type LeadPayload = z.infer<typeof leadPayloadSchema>;

export interface LeadRecord {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  product: string;
  message: string;
  sourceUrl: string;
  utm: Record<string, string>;
  ipHash: string;
  userAgent: string;
  consentAt: string;
  consentVersion: string;
  status: "new" | "test";
}
