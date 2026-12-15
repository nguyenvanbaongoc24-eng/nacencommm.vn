/**
 * Bảng giá dịch vụ Nacencomm CA2 — nguồn duy nhất từ tệp BÁO_GIÁ_SP_CA2.xlsx (Sheet1).
 *
 * Quy tắc dữ liệu:
 * - Mọi dòng giá đều ghi rõ tọa độ ô nguồn (`sourceCell`).
 * - Các mục có sai lệch công thức, lỗi định dạng trong file Excel gốc hoặc tính theo lượng vượt
 *   được gắn cờ `needsConfirmation: true` và hiển thị "Liên hệ" / "Liên hệ tư vấn" trên giao diện
 *   cho tới khi chủ dự án xác nhận.
 * - Nhãn `isPopular: true` CHỈ gắn cho gói EFY Business (theo đúng nội dung file Excel).
 */

export const PRICING_META = {
  sourceFile: "BÁO_GIÁ_SP_CA2.xlsx",
  effectiveFrom: "2026-01-01",
  lastReviewed: "2026-12-15",
  disclaimer:
    "Giá niêm yết, có thể thay đổi; liên hệ để xác nhận trước khi đăng ký.",
} as const;

export type PricingGroupId =
  | "usb-token"
  | "remote-signing"
  | "hsm"
  | "e-contract"
  | "e-invoice"
  | "e-bh";

export interface PricingGroupNav {
  id: PricingGroupId;
  shortLabel: string;
  title: string;
  productSlug: string;
}

export const PRICING_GROUPS: readonly PricingGroupNav[] = [
  {
    id: "usb-token",
    shortLabel: "USB Token",
    title: "Chữ ký số USB Token",
    productSlug: "chu-ky-so-usb-token",
  },
  {
    id: "remote-signing",
    shortLabel: "Remote Signing",
    title: "Chữ ký số từ xa",
    productSlug: "chu-ky-so-tu-xa",
  },
  {
    id: "hsm",
    shortLabel: "HSM",
    title: "Chữ ký số HSM",
    productSlug: "chu-ky-so-hsm-1",
  },
  {
    id: "e-contract",
    shortLabel: "Hợp đồng điện tử",
    title: "Hợp đồng điện tử",
    productSlug: "nen-tang-ky-so",
  },
  {
    id: "e-invoice",
    shortLabel: "Hóa đơn điện tử",
    title: "Hóa đơn điện tử",
    productSlug: "hoa-don-dien-tu",
  },
  {
    id: "e-bh",
    shortLabel: "Bảo hiểm E-BH",
    title: "Phần mềm bảo hiểm E-BH",
    productSlug: "ke-khai-bao-hiem-xa-hoi",
  },
] as const;

/* ------------------------------------------------------------------
 * 1. USB TOKEN (VID Stamp 1024b) — VAT 8%
 * ------------------------------------------------------------------ */

export type UsbTokenAudience = "organization" | "individual";
export type UsbTokenAction = "new" | "renew";

export interface UsbTokenPlan {
  id: string;
  productName: string;
  audience: UsbTokenAudience;
  action: UsbTokenAction;
  durationMonths: 12 | 24 | 36;
  durationLabel: string;
  certPrice: number;
  tokenFee: number;
  freeToken: boolean;
  preTaxTotal: number;
  vatRate: number;
  vatAmount: number;
  totalWithVat: number;
  sourceCell: string;
  needsConfirmation?: boolean;
  confirmationNote?: string;
}

export const USB_TOKEN_PLANS: readonly UsbTokenPlan[] = [
  // 1.1.1 Tổ chức/DN — Cấp mới
  {
    id: "usb-org-new-12m",
    productName: "VID Stamp (1024b)",
    audience: "organization",
    action: "new",
    durationMonths: 12,
    durationLabel: "12 tháng",
    certPrice: 1_161_000,
    tokenFee: 500_000,
    freeToken: false,
    preTaxTotal: 1_661_000,
    vatRate: 0.08,
    vatAmount: 132_880,
    totalWithVat: 1_793_880,
    sourceCell: "Sheet1!A7:F7",
  },
  {
    id: "usb-org-new-24m",
    productName: "VID Stamp (1024b)",
    audience: "organization",
    action: "new",
    durationMonths: 24,
    durationLabel: "24 tháng",
    certPrice: 1_992_000,
    tokenFee: 500_000,
    freeToken: false,
    preTaxTotal: 2_492_000,
    vatRate: 0.08,
    vatAmount: 199_360,
    totalWithVat: 2_691_360,
    sourceCell: "Sheet1!A8:F8",
  },
  {
    id: "usb-org-new-36m",
    productName: "VID Stamp (1024b)",
    audience: "organization",
    action: "new",
    durationMonths: 36,
    durationLabel: "36 tháng",
    certPrice: 2_828_000,
    tokenFee: 0,
    freeToken: true,
    preTaxTotal: 2_828_000,
    vatRate: 0.08,
    vatAmount: 226_240,
    totalWithVat: 3_054_240,
    sourceCell: "Sheet1!A9:F9",
  },
  // 1.1.2 Tổ chức/DN — Gia hạn
  {
    id: "usb-org-renew-12m",
    productName: "VID Stamp (1024b)",
    audience: "organization",
    action: "renew",
    durationMonths: 12,
    durationLabel: "12 tháng",
    certPrice: 1_161_000,
    tokenFee: 0,
    freeToken: false,
    preTaxTotal: 1_161_000,
    vatRate: 0.08,
    vatAmount: 92_880,
    totalWithVat: 1_253_880,
    sourceCell: "Sheet1!A14:E14",
  },
  {
    id: "usb-org-renew-24m",
    productName: "VID Stamp (1024b)",
    audience: "organization",
    action: "renew",
    durationMonths: 24,
    durationLabel: "24 tháng",
    certPrice: 1_992_000,
    tokenFee: 0,
    freeToken: false,
    preTaxTotal: 1_992_000,
    vatRate: 0.08,
    vatAmount: 159_360,
    totalWithVat: 2_151_360,
    sourceCell: "Sheet1!A15:E15",
  },
  {
    id: "usb-org-renew-36m",
    productName: "VID Stamp (1024b)",
    audience: "organization",
    action: "renew",
    durationMonths: 36,
    durationLabel: "36 tháng",
    certPrice: 2_643_000,
    tokenFee: 0,
    freeToken: false,
    preTaxTotal: 2_643_000,
    vatRate: 0.08,
    vatAmount: 211_440,
    totalWithVat: 2_854_440,
    sourceCell: "Sheet1!A16:E16",
  },
  // 1.2.1 Cá nhân, cá nhân thuộc TC/DN, HKD — Cấp mới
  {
    id: "usb-ind-new-12m",
    productName: "VID Stamp (1024b)",
    audience: "individual",
    action: "new",
    durationMonths: 12,
    durationLabel: "12 tháng",
    certPrice: 490_000,
    tokenFee: 500_000,
    freeToken: false,
    preTaxTotal: 990_000,
    vatRate: 0.08,
    vatAmount: 79_200,
    totalWithVat: 1_069_200,
    sourceCell: "Sheet1!A21:F21",
  },
  {
    id: "usb-ind-new-24m",
    productName: "VID Stamp (1024b)",
    audience: "individual",
    action: "new",
    durationMonths: 24,
    durationLabel: "24 tháng",
    certPrice: 890_000,
    tokenFee: 500_000,
    freeToken: false,
    preTaxTotal: 1_390_000,
    vatRate: 0.08,
    vatAmount: 111_200,
    totalWithVat: 1_501_200,
    sourceCell: "Sheet1!A22:F22",
  },
  {
    id: "usb-ind-new-36m",
    productName: "VID Stamp (1024b)",
    audience: "individual",
    action: "new",
    durationMonths: 36,
    durationLabel: "36 tháng",
    certPrice: 1_800_000,
    tokenFee: 0,
    freeToken: true,
    preTaxTotal: 1_800_000,
    vatRate: 0.08,
    vatAmount: 144_000,
    totalWithVat: 1_944_000,
    sourceCell: "Sheet1!A23:F23",
  },
  // 1.2.2 Cá nhân / HKD — Gia hạn
  {
    id: "usb-ind-renew-12m",
    productName: "VID Stamp (1024b)",
    audience: "individual",
    action: "renew",
    durationMonths: 12,
    durationLabel: "12 tháng",
    certPrice: 490_000,
    tokenFee: 0,
    freeToken: false,
    preTaxTotal: 490_000,
    vatRate: 0.08,
    vatAmount: 39_200,
    totalWithVat: 529_200,
    sourceCell: "Sheet1!A27:E27",
  },
  {
    id: "usb-ind-renew-24m",
    productName: "VID Stamp (1024b)",
    audience: "individual",
    action: "renew",
    durationMonths: 24,
    durationLabel: "24 tháng",
    certPrice: 890_000,
    tokenFee: 0,
    freeToken: false,
    preTaxTotal: 890_000,
    vatRate: 0.08,
    vatAmount: 71_200,
    totalWithVat: 961_200,
    sourceCell: "Sheet1!A28:E28",
  },
  {
    id: "usb-ind-renew-36m",
    productName: "VID Stamp (1024b)",
    audience: "individual",
    action: "renew",
    durationMonths: 36,
    durationLabel: "36 tháng",
    certPrice: 1_300_000,
    tokenFee: 0,
    freeToken: false,
    preTaxTotal: 1_300_000,
    vatRate: 0.08,
    vatAmount: 104_000,
    totalWithVat: 1_404_000,
    sourceCell: "Sheet1!A29:E29",
  },
] as const;

/* ------------------------------------------------------------------
 * 2. REMOTE SIGNING (CA2-RS) — VAT 8%, không phí khởi tạo
 * ------------------------------------------------------------------ */

export type RemoteSigningAudience =
  | "individual"
  | "org_individual"
  | "household"
  | "organization";

export interface RemoteSigningPlan {
  id: string;
  code: string;
  audience: RemoteSigningAudience;
  durationLabel: string;
  durationMonths: number;
  serviceFee: number;
  vatRate: number;
  vatAmount: number;
  totalWithVat: number;
  sourceCell: string;
  needsConfirmation?: boolean;
}

export const REMOTE_SIGNING_NOTES = [
  "Không phí khởi tạo.",
  "Không có giá gia hạn riêng — gia hạn mua theo gói niêm yết.",
] as const;

export const REMOTE_SIGNING_PLANS: readonly RemoteSigningPlan[] = [
  // 2.1.1 Cá nhân
  {
    id: "rs-cn-1m",
    code: "RS-CN1m",
    audience: "individual",
    durationLabel: "1 tháng",
    durationMonths: 1,
    serviceFee: 31_800,
    vatRate: 0.08,
    vatAmount: 2_544,
    totalWithVat: 34_344,
    sourceCell: "Sheet1!A36:E36",
  },
  {
    id: "rs-cn-3m",
    code: "RS-CN3m",
    audience: "individual",
    durationLabel: "3 tháng",
    durationMonths: 3,
    serviceFee: 59_000,
    vatRate: 0.08,
    vatAmount: 4_720,
    totalWithVat: 63_720,
    sourceCell: "Sheet1!A37:E37",
  },
  {
    id: "rs-cn-6m",
    code: "RS-CN6m",
    audience: "individual",
    durationLabel: "6 tháng",
    durationMonths: 6,
    serviceFee: 100_000,
    vatRate: 0.08,
    vatAmount: 8_000,
    totalWithVat: 108_000,
    sourceCell: "Sheet1!A38:E38",
  },
  {
    id: "rs-cn-1y",
    code: "RS-CN1y",
    audience: "individual",
    durationLabel: "1 năm",
    durationMonths: 12,
    serviceFee: 181_800,
    vatRate: 0.08,
    vatAmount: 14_544,
    totalWithVat: 196_344,
    sourceCell: "Sheet1!A39:E39",
  },
  {
    id: "rs-cn-2y",
    code: "RS-CN2y",
    audience: "individual",
    durationLabel: "2 năm",
    durationMonths: 24,
    serviceFee: 345_500,
    vatRate: 0.08,
    vatAmount: 27_640,
    totalWithVat: 373_140,
    sourceCell: "Sheet1!A40:E40",
  },
  {
    id: "rs-cn-3y",
    code: "RS-CN3y",
    audience: "individual",
    durationLabel: "3 năm",
    durationMonths: 36,
    serviceFee: 491_000,
    vatRate: 0.08,
    vatAmount: 39_280,
    totalWithVat: 530_280,
    sourceCell: "Sheet1!A41:E41",
  },
  // 2.1.2 Cá nhân thuộc tổ chức
  {
    id: "rs-cntc-1y",
    code: "RS-CNTC1y",
    audience: "org_individual",
    durationLabel: "1 năm",
    durationMonths: 12,
    serviceFee: 318_000,
    vatRate: 0.08,
    vatAmount: 25_440,
    totalWithVat: 343_440,
    sourceCell: "Sheet1!A46:E46",
  },
  {
    id: "rs-cntc-2y",
    code: "RS-CNTC2y",
    audience: "org_individual",
    durationLabel: "2 năm",
    durationMonths: 24,
    serviceFee: 564_000,
    vatRate: 0.08,
    vatAmount: 45_120,
    totalWithVat: 609_120,
    sourceCell: "Sheet1!A47:E47",
  },
  {
    id: "rs-cntc-3y",
    code: "RS-CNTC3y",
    audience: "org_individual",
    durationLabel: "3 năm",
    durationMonths: 36,
    serviceFee: 764_000,
    vatRate: 0.08,
    vatAmount: 61_120,
    totalWithVat: 825_120,
    sourceCell: "Sheet1!A48:E48",
  },
  // 2.1.3 Hộ kinh doanh
  {
    id: "rs-hkd-1y",
    code: "RS-HKD1y",
    audience: "household",
    durationLabel: "1 năm",
    durationMonths: 12,
    serviceFee: 318_000,
    vatRate: 0.08,
    vatAmount: 25_440,
    totalWithVat: 343_440,
    sourceCell: "Sheet1!A53:E53",
  },
  {
    id: "rs-hkd-2y",
    code: "RS-HKD2y",
    audience: "household",
    durationLabel: "2 năm",
    durationMonths: 24,
    serviceFee: 564_000,
    vatRate: 0.08,
    vatAmount: 45_120,
    totalWithVat: 609_120,
    sourceCell: "Sheet1!A54:E54",
  },
  {
    id: "rs-hkd-3y",
    code: "RS-HKD3y",
    audience: "household",
    durationLabel: "3 năm",
    durationMonths: 36,
    serviceFee: 764_000,
    vatRate: 0.08,
    vatAmount: 61_120,
    totalWithVat: 825_120,
    sourceCell: "Sheet1!A55:E55",
  },
  // 2.1.4 Tổ chức/Doanh nghiệp
  {
    id: "rs-dn-1y",
    code: "RS-DN1y",
    audience: "organization",
    durationLabel: "1 năm",
    durationMonths: 12,
    serviceFee: 1_136_000,
    vatRate: 0.08,
    vatAmount: 90_880,
    totalWithVat: 1_226_880,
    sourceCell: "Sheet1!A60:E60",
  },
  {
    id: "rs-dn-2y",
    code: "RS-DN2y",
    audience: "organization",
    durationLabel: "2 năm",
    durationMonths: 24,
    serviceFee: 2_000_000,
    vatRate: 0.08,
    vatAmount: 160_000,
    totalWithVat: 2_160_000,
    sourceCell: "Sheet1!A61:E61",
  },
  {
    id: "rs-dn-3y",
    code: "RS-DN3y",
    audience: "organization",
    durationLabel: "3 năm",
    durationMonths: 36,
    serviceFee: 2_637_000,
    vatRate: 0.08,
    vatAmount: 210_960,
    totalWithVat: 2_847_960,
    sourceCell: "Sheet1!A62:E62",
  },
] as const;

export interface RemoteSigningPerSignPlan {
  id: string;
  code: string;
  description: string;
  audienceNote: string;
  signsCount: number;
  serviceFee: number;
  vatRate: number;
  vatAmount: number;
  totalWithVat: number;
  unitPriceWithVat: number;
  sourceCell: string;
}

export const REMOTE_SIGNING_PER_SIGN: RemoteSigningPerSignPlan = {
  id: "rs-c10",
  code: "RS-C10",
  description: "Ký 10 lần/01 tháng",
  audienceNote: "Chỉ áp dụng khách lẻ cá nhân",
  signsCount: 10,
  serviceFee: 18_000,
  vatRate: 0.08,
  vatAmount: 1_440,
  totalWithVat: 19_440,
  unitPriceWithVat: 1_944,
  sourceCell: "Sheet1!A67:E68",
};

/* ------------------------------------------------------------------
 * 3. CHỮ KÝ SỐ HSM
 * ------------------------------------------------------------------ */

export interface HsmPlan {
  id: string;
  subGroup: "device_rental" | "vid_stamp_pro";
  productName: string;
  subtitle: string;
  durationLabel: string;
  durationYears: 1 | 2 | 3;
  preTaxPrice: number;
  vatRate: number;
  vatAmount: number;
  totalWithVat: number;
  sourceCell: string;
  needsConfirmation?: boolean;
  confirmationNote?: string;
}

/**
 * Cờ sẵn sàng kích hoạt giá mục 3.2 (VID Stamp Pro 2048b, VAT 8%: 185.760đ / 318.720đ / 452.480đ;
 * Thành tiền: 2.507.760đ / 4.302.720đ / 6.108.480đ).
 * ĐANG TẮT (false) — chỉ đổi sang `true` ngay khi chủ dự án xác nhận.
 */
export const VID_STAMP_PRO_CONFIRMED = false;

export const HSM_PLANS: readonly HsmPlan[] = [
  // 3.1 Thuê thiết bị HSM SE12 LAN — VAT 10% theo file Excel
  {
    id: "hsm-se12-1y",
    subGroup: "device_rental",
    productName: "Thuê thiết bị HSM SE12 LAN",
    subtitle: "Thiết bị chuyên dụng HSM SE12 LAN",
    durationLabel: "01 năm",
    durationYears: 1,
    preTaxPrice: 12_400_000,
    vatRate: 0.1,
    vatAmount: 1_240_000,
    totalWithVat: 13_640_000,
    sourceCell: "Sheet1!A73:E73",
  },
  {
    id: "hsm-se12-2y",
    subGroup: "device_rental",
    productName: "Thuê thiết bị HSM SE12 LAN",
    subtitle: "Thiết bị chuyên dụng HSM SE12 LAN",
    durationLabel: "02 năm",
    durationYears: 2,
    preTaxPrice: 18_600_000,
    vatRate: 0.1,
    vatAmount: 1_860_000,
    totalWithVat: 20_460_000,
    sourceCell: "Sheet1!B75:E75",
  },
  {
    id: "hsm-se12-3y",
    subGroup: "device_rental",
    productName: "Thuê thiết bị HSM SE12 LAN",
    subtitle: "Thiết bị chuyên dụng HSM SE12 LAN",
    durationLabel: "03 năm",
    durationYears: 3,
    preTaxPrice: 26_700_000,
    vatRate: 0.1,
    vatAmount: 2_670_000,
    totalWithVat: 29_370_000,
    sourceCell: "Sheet1!B76:E76",
  },
  // 3.2 Chứng thư VID Stamp Pro (2048b, DN, nâng cao) — bật qua VID_STAMP_PRO_CONFIRMED khi user xác nhận
  {
    id: "hsm-vid-pro-1y",
    subGroup: "vid_stamp_pro",
    productName: "VID Stamp Pro (2048b)",
    subtitle: "CTS Doanh nghiệp — Loại nâng cao",
    durationLabel: "01 năm",
    durationYears: 1,
    preTaxPrice: 2_322_000,
    vatRate: 0.08,
    vatAmount: 185_760,
    totalWithVat: 2_507_760,
    sourceCell: "Sheet1!A77:E79",
    needsConfirmation: !VID_STAMP_PRO_CONFIRMED,
    confirmationNote:
      "Mục 3.2 trong Excel trùng tiêu đề mục 3.1 và ô VAT hiển thị 185.76 (thực tế VAT 8% là 185.760đ, tổng 2.507.760đ). Hiển thị 'Liên hệ' tới khi xác nhận.",
  },
  {
    id: "hsm-vid-pro-2y",
    subGroup: "vid_stamp_pro",
    productName: "VID Stamp Pro (2048b)",
    subtitle: "CTS Doanh nghiệp — Loại nâng cao",
    durationLabel: "02 năm",
    durationYears: 2,
    preTaxPrice: 3_984_000,
    vatRate: 0.08,
    vatAmount: 318_720,
    totalWithVat: 4_302_720,
    sourceCell: "Sheet1!B81:E81",
    needsConfirmation: !VID_STAMP_PRO_CONFIRMED,
    confirmationNote:
      "Mục 3.2 trong Excel trùng tiêu đề mục 3.1 và ô VAT hiển thị 318.72 (thực tế VAT 8% là 318.720đ, tổng 4.302.720đ). Hiển thị 'Liên hệ' tới khi xác nhận.",
  },
  {
    id: "hsm-vid-pro-3y",
    subGroup: "vid_stamp_pro",
    productName: "VID Stamp Pro (2048b)",
    subtitle: "CTS Doanh nghiệp — Loại nâng cao",
    durationLabel: "03 năm",
    durationYears: 3,
    preTaxPrice: 5_656_000,
    vatRate: 0.08,
    vatAmount: 452_480,
    totalWithVat: 6_108_480,
    sourceCell: "Sheet1!B83:E83",
    needsConfirmation: !VID_STAMP_PRO_CONFIRMED,
    confirmationNote:
      "Mục 3.2 trong Excel trùng tiêu đề mục 3.1 và ô VAT hiển thị 452.48 (thực tế VAT 8% là 452.480đ, tổng 6.108.480đ). Hiển thị 'Liên hệ' tới khi xác nhận.",
  },
] as const;

/* ------------------------------------------------------------------
 * 4. HỢP ĐỒNG ĐIỆN TỬ (CA2 Sign Platform + EFY)
 * ------------------------------------------------------------------ */

export interface Ca2SpPlan {
  id: string;
  name: string;
  quantity: number | null; // null cho gói >= 10.000
  quantityLabel: string;
  unitPrice: number;
  totalPrice: number | null; // null cho SP-MAX tính theo vượt ngưỡng
  vatExempt: true;
  note?: string;
  sourceCell: string;
  needsConfirmation?: boolean;
  confirmationNote?: string;
  contactLabel?: string;
}

export const CA2_SP_NOTES = [
  "Không áp dụng cho khách lẻ.",
  "Phần mềm không chịu thuế VAT.",
  "SP-Lite miễn phí 10 HĐ, dùng vĩnh viễn; khi cần thêm hợp đồng, nâng lên các gói trả phí theo năm.",
  "Các gói theo số lượng (SP-100 đến SP-5000): khi vượt ngưỡng, tính theo đơn giá bậc đó hoặc nâng gói.",
] as const;

export const CA2_SP_PLANS: readonly Ca2SpPlan[] = [
  {
    id: "sp-lite",
    name: "SP-Lite",
    quantity: 10,
    quantityLabel: "10 HĐ",
    unitPrice: 0,
    totalPrice: 0,
    vatExempt: true,
    note: "Miễn phí 10 HĐ, dùng vĩnh viễn; cần thêm thì nâng gói",
    sourceCell: "Sheet1!A90:F90",
  },
  {
    id: "sp-100",
    name: "SP-100",
    quantity: 100,
    quantityLabel: "100 HĐ",
    unitPrice: 2_500,
    totalPrice: 250_000,
    vatExempt: true,
    sourceCell: "Sheet1!A91:E91",
  },
  {
    id: "sp-300",
    name: "SP-300",
    quantity: 300,
    quantityLabel: "300 HĐ",
    unitPrice: 2_300,
    totalPrice: 690_000,
    vatExempt: true,
    sourceCell: "Sheet1!A92:E92",
  },
  {
    id: "sp-500",
    name: "SP-500",
    quantity: 500,
    quantityLabel: "500 HĐ",
    unitPrice: 2_200,
    totalPrice: 1_110_000,
    vatExempt: true,
    sourceCell: "Sheet1!A93:E93",
    needsConfirmation: true,
    confirmationNote:
      "File Excel ghi 500 × 2.200đ nhưng Thành tiền tại E93 là 1.110.000đ (lệch 10.000đ so với 1.100.000đ). Hiển thị 'Liên hệ' tới khi xác nhận.",
    contactLabel: "Liên hệ",
  },
  {
    id: "sp-1000",
    name: "SP-1000",
    quantity: 1_000,
    quantityLabel: "1.000 HĐ",
    unitPrice: 2_100,
    totalPrice: 2_100_000,
    vatExempt: true,
    sourceCell: "Sheet1!A94:E94",
  },
  {
    id: "sp-2000",
    name: "SP-2000",
    quantity: 2_000,
    quantityLabel: "2.000 HĐ",
    unitPrice: 2_000,
    totalPrice: 4_000_000,
    vatExempt: true,
    sourceCell: "Sheet1!A95:E95",
  },
  {
    id: "sp-5000",
    name: "SP-5000",
    quantity: 5_000,
    quantityLabel: "5.000 HĐ",
    unitPrice: 1_900,
    totalPrice: 9_500_000,
    vatExempt: true,
    sourceCell: "Sheet1!A96:E96",
  },
  {
    id: "sp-max",
    name: "SP-MAX",
    quantity: null,
    quantityLabel: "≥ 10.000 HĐ",
    unitPrice: 1_500,
    totalPrice: null,
    vatExempt: true,
    note: "Tính theo số lượng hợp đồng vượt (1.500đ/HĐ)",
    sourceCell: "Sheet1!A97:E97",
    needsConfirmation: true,
    confirmationNote:
      "Gói SP-MAX ≥ 10.000 HĐ tính theo số lượng vượt ngưỡng — hiển thị 'Liên hệ tư vấn'.",
    contactLabel: "Liên hệ tư vấn",
  },
] as const;

export type EfyContractType = "labor" | "commercial";

export interface EfyPlan {
  id: string;
  contractType: EfyContractType;
  name: string;
  quantity: number | null;
  quantityLabel: string;
  listPrice: number | null; // null cho Enterprise Custom
  isPopular?: boolean; // Chỉ gắn cho Business theo đúng file Excel
  sourceCell: string;
}

export const EFY_SETUP_FEE = 2_000_000; // Thu 01 lần (Sheet1!A99, Sheet1!A108)

export const EFY_PLANS: readonly EfyPlan[] = [
  // 5.1 Hợp đồng lao động điện tử
  {
    id: "efy-labor-starter",
    contractType: "labor",
    name: "Starter",
    quantity: 100,
    quantityLabel: "100 Hợp đồng lao động",
    listPrice: 1_650_000,
    sourceCell: "Sheet1!A101:C101",
  },
  {
    id: "efy-labor-standard",
    contractType: "labor",
    name: "Standard",
    quantity: 200,
    quantityLabel: "200 Hợp đồng lao động",
    listPrice: 3_200_000,
    sourceCell: "Sheet1!A102:C102",
  },
  {
    id: "efy-labor-business",
    contractType: "labor",
    name: "Business",
    quantity: 500,
    quantityLabel: "500 Hợp đồng lao động",
    listPrice: 7_750_000,
    isPopular: true,
    sourceCell: "Sheet1!A103:C103",
  },
  {
    id: "efy-labor-professional",
    contractType: "labor",
    name: "Professional",
    quantity: 1_000,
    quantityLabel: "1.000 Hợp đồng lao động",
    listPrice: 15_000_000,
    sourceCell: "Sheet1!A104:C104",
  },
  {
    id: "efy-labor-enterprise",
    contractType: "labor",
    name: "Enterprise",
    quantity: 2_000,
    quantityLabel: "2.000 Hợp đồng lao động",
    listPrice: 29_000_000,
    sourceCell: "Sheet1!A105:C105",
  },
  {
    id: "efy-labor-enterprise-plus",
    contractType: "labor",
    name: "Enterprise Plus",
    quantity: 5_000,
    quantityLabel: "5.000 Hợp đồng lao động",
    listPrice: 67_500_000,
    sourceCell: "Sheet1!A106:C106",
  },
  {
    id: "efy-labor-custom",
    contractType: "labor",
    name: "Enterprise Custom",
    quantity: null,
    quantityLabel: "Theo nhu cầu",
    listPrice: null,
    sourceCell: "Sheet1!A107:C107",
  },
  // 5.2 Hợp đồng thương mại điện tử
  {
    id: "efy-comm-starter",
    contractType: "commercial",
    name: "Starter",
    quantity: 100,
    quantityLabel: "100 Hợp đồng thương mại",
    listPrice: 1_700_000,
    sourceCell: "Sheet1!A110:C110",
  },
  {
    id: "efy-comm-standard",
    contractType: "commercial",
    name: "Standard",
    quantity: 200,
    quantityLabel: "200 Hợp đồng thương mại",
    listPrice: 3_300_000,
    sourceCell: "Sheet1!A111:C111",
  },
  {
    id: "efy-comm-business",
    contractType: "commercial",
    name: "Business",
    quantity: 500,
    quantityLabel: "500 Hợp đồng thương mại",
    listPrice: 8_000_000,
    isPopular: true,
    sourceCell: "Sheet1!A112:C112",
  },
  {
    id: "efy-comm-professional",
    contractType: "commercial",
    name: "Professional",
    quantity: 1_000,
    quantityLabel: "1.000 Hợp đồng thương mại",
    listPrice: 15_500_000,
    sourceCell: "Sheet1!A113:C113",
  },
  {
    id: "efy-comm-enterprise",
    contractType: "commercial",
    name: "Enterprise",
    quantity: 2_000,
    quantityLabel: "2.000 Hợp đồng thương mại",
    listPrice: 30_000_000,
    sourceCell: "Sheet1!A114:C114",
  },
  {
    id: "efy-comm-enterprise-plus",
    contractType: "commercial",
    name: "Enterprise Plus",
    quantity: 5_000,
    quantityLabel: "5.000 Hợp đồng thương mại",
    listPrice: 70_000_000,
    sourceCell: "Sheet1!A115:C115",
  },
  {
    id: "efy-comm-custom",
    contractType: "commercial",
    name: "Enterprise Custom",
    quantity: null,
    quantityLabel: "Theo nhu cầu",
    listPrice: null,
    sourceCell: "Sheet1!A116:C116",
  },
] as const;

/* ------------------------------------------------------------------
 * 5. HÓA ĐƠN ĐIỆN TỬ (CA2-eInvoice, MTT, CA2-IVM) — KHÔNG CHỊU VAT
 * ------------------------------------------------------------------ */

export type EInvoiceLine = "einvoice" | "mtt" | "ivm";

export interface EInvoicePlan {
  id: string;
  line: EInvoiceLine;
  name: string;
  setupFee: number;
  quantity: number | null;
  quantityLabel: string;
  unitPrice: number;
  packageAmount: number | null;
  totalPayment: number | null;
  vatExempt: true;
  sourceCell: string;
  needsConfirmation?: boolean;
  confirmationNote?: string;
  contactLabel?: string;
}

export const EINVOICE_SETUP_FEE = 500_000;

export const EINVOICE_PLANS: readonly EInvoicePlan[] = [
  // 6.1 CA2-eInvoice (đã bao gồm phí khởi tạo 500.000đ lần đầu, không chịu VAT)
  {
    id: "ei-300",
    line: "einvoice",
    name: "CA2-eI300",
    setupFee: 500_000,
    quantity: 300,
    quantityLabel: "300 tờ",
    unitPrice: 1_000,
    packageAmount: 300_000,
    totalPayment: 800_000,
    vatExempt: true,
    sourceCell: "Sheet1!A120:F120",
  },
  {
    id: "ei-500",
    line: "einvoice",
    name: "CA2-eI500",
    setupFee: 500_000,
    quantity: 500,
    quantityLabel: "500 tờ",
    unitPrice: 850,
    packageAmount: 425_000,
    totalPayment: 925_000,
    vatExempt: true,
    sourceCell: "Sheet1!A121:F121",
  },
  {
    id: "ei-1000",
    line: "einvoice",
    name: "CA2-eI1.000",
    setupFee: 500_000,
    quantity: 1_000,
    quantityLabel: "1.000 tờ",
    unitPrice: 675,
    packageAmount: 675_000,
    totalPayment: 1_175_000,
    vatExempt: true,
    sourceCell: "Sheet1!A122:F122",
  },
  {
    id: "ei-2000",
    line: "einvoice",
    name: "CA2-eI2.000",
    setupFee: 500_000,
    quantity: 2_000,
    quantityLabel: "2.000 tờ",
    unitPrice: 550,
    packageAmount: 1_100_000,
    totalPayment: 1_600_000,
    vatExempt: true,
    sourceCell: "Sheet1!A123:F123",
  },
  {
    id: "ei-5000",
    line: "einvoice",
    name: "CA2-eI5.000",
    setupFee: 500_000,
    quantity: 5_000,
    quantityLabel: "5.000 tờ",
    unitPrice: 450,
    packageAmount: 2_250_000,
    totalPayment: 2_750_000,
    vatExempt: true,
    sourceCell: "Sheet1!A124:F124",
  },
  {
    id: "ei-10000",
    line: "einvoice",
    name: "CA2-eI10.000",
    setupFee: 500_000,
    quantity: 10_000,
    quantityLabel: "10.000 tờ",
    unitPrice: 350,
    packageAmount: 3_500_000,
    totalPayment: 4_000_000,
    vatExempt: true,
    sourceCell: "Sheet1!A125:F125",
  },
  {
    id: "ei-extra",
    line: "einvoice",
    name: "CA2-eIExtra",
    setupFee: 500_000,
    quantity: null,
    quantityLabel: "> 10.000 tờ",
    unitPrice: 300,
    packageAmount: null,
    totalPayment: null,
    vatExempt: true,
    sourceCell: "Sheet1!A126:F126",
    needsConfirmation: true,
    confirmationNote:
      "Gói CA2-eIExtra (> 10.000 tờ) tính theo số lượng hóa đơn vượt — hiển thị 'Liên hệ tư vấn'.",
    contactLabel: "Liên hệ tư vấn",
  },
  // 6.2 Hóa đơn điện tử khởi tạo từ máy tính tiền (MTT)
  {
    id: "mtt-5000",
    line: "mtt",
    name: "CA2eI-MTT 5.000",
    setupFee: 500_000,
    quantity: 5_000,
    quantityLabel: "5.000 tờ",
    unitPrice: 100,
    packageAmount: 500_000,
    totalPayment: 1_000_000,
    vatExempt: true,
    sourceCell: "Sheet1!A130:F130",
  },
  {
    id: "mtt-10000",
    line: "mtt",
    name: "CA2eI-MTT 10.000",
    setupFee: 500_000,
    quantity: 10_000,
    quantityLabel: "10.000 tờ",
    unitPrice: 80,
    packageAmount: 800_000,
    totalPayment: 1_300_000,
    vatExempt: true,
    sourceCell: "Sheet1!A131:F131",
  },
  {
    id: "mtt-20000",
    line: "mtt",
    name: "CA2eI-MTT 20.000",
    setupFee: 500_000,
    quantity: 20_000,
    quantityLabel: "20.000 tờ",
    unitPrice: 70,
    packageAmount: 1_400_000,
    totalPayment: 1_900_000,
    vatExempt: true,
    sourceCell: "Sheet1!A132:F132",
  },
  {
    id: "mtt-50000",
    line: "mtt",
    name: "CA2eI-MTT 50.000",
    setupFee: 500_000,
    quantity: 50_000,
    quantityLabel: "50.000 tờ",
    unitPrice: 50,
    packageAmount: 3_000_000,
    totalPayment: 3_500_000,
    vatExempt: true,
    sourceCell: "Sheet1!A133:F133",
    needsConfirmation: true,
    confirmationNote:
      "File Excel ghi 50.000 × 50đ nhưng Thành tiền tại E133 là 3.000.000đ (lệch 500.000đ so với 2.500.000đ), Tổng F133 = 3.500.000đ. Hiển thị 'Liên hệ' tới khi xác nhận.",
    contactLabel: "Liên hệ",
  },
  {
    id: "mtt-extra",
    line: "mtt",
    name: "CA2eI-MTT Extra",
    setupFee: 500_000,
    quantity: null,
    quantityLabel: "> 50.000 tờ",
    unitPrice: 50,
    packageAmount: null,
    totalPayment: null,
    vatExempt: true,
    sourceCell: "Sheet1!A134:F134",
    needsConfirmation: true,
    confirmationNote:
      "Gói CA2eI-MTT Extra (> 50.000 tờ) tính theo số lượng vượt — hiển thị 'Liên hệ tư vấn'.",
    contactLabel: "Liên hệ tư vấn",
  },
  // VII. CA2-IVM quản lý hóa đơn điện tử đầu vào (theo năm, không phí khởi tạo, không chịu VAT)
  {
    id: "ivm-100",
    line: "ivm",
    name: "IVM-100",
    setupFee: 0,
    quantity: 100,
    quantityLabel: "100 HĐ/năm",
    unitPrice: 1_000,
    packageAmount: 100_000,
    totalPayment: 100_000,
    vatExempt: true,
    sourceCell: "Sheet1!A138:F138",
  },
  {
    id: "ivm-300",
    line: "ivm",
    name: "IVM-300",
    setupFee: 0,
    quantity: 300,
    quantityLabel: "300 HĐ/năm",
    unitPrice: 667,
    packageAmount: 200_000,
    totalPayment: 200_000,
    vatExempt: true,
    sourceCell: "Sheet1!A139:E139",
  },
  {
    id: "ivm-500",
    line: "ivm",
    name: "IVM-500",
    setupFee: 0,
    quantity: 500,
    quantityLabel: "500 HĐ/năm",
    unitPrice: 580,
    packageAmount: 290_000,
    totalPayment: 290_000,
    vatExempt: true,
    sourceCell: "Sheet1!A140:E140",
  },
  {
    id: "ivm-700",
    line: "ivm",
    name: "IVM-700",
    setupFee: 0,
    quantity: 700,
    quantityLabel: "700 HĐ/năm",
    unitPrice: 543,
    packageAmount: 380_000,
    totalPayment: 380_000,
    vatExempt: true,
    sourceCell: "Sheet1!A141:E141",
  },
  {
    id: "ivm-1000",
    line: "ivm",
    name: "IVM-1000",
    setupFee: 0,
    quantity: 1_000,
    quantityLabel: "1.000 HĐ/năm",
    unitPrice: 500,
    packageAmount: 500_000,
    totalPayment: 500_000,
    vatExempt: true,
    sourceCell: "Sheet1!A142:E142",
  },
  {
    id: "ivm-3000",
    line: "ivm",
    name: "IVM-3000",
    setupFee: 0,
    quantity: 3_000,
    quantityLabel: "3.000 HĐ/năm",
    unitPrice: 330,
    packageAmount: 990_000,
    totalPayment: 990_000,
    vatExempt: true,
    sourceCell: "Sheet1!A143:E143",
  },
  {
    id: "ivm-5000",
    line: "ivm",
    name: "IVM-5000",
    setupFee: 0,
    quantity: 5_000,
    quantityLabel: "5.000 HĐ/năm",
    unitPrice: 240,
    packageAmount: 1_200_000,
    totalPayment: 1_200_000,
    vatExempt: true,
    sourceCell: "Sheet1!A144:E144",
  },
  {
    id: "ivm-10000",
    line: "ivm",
    name: "IVM-10.000",
    setupFee: 0,
    quantity: 10_000,
    quantityLabel: "10.000 HĐ/năm",
    unitPrice: 200,
    packageAmount: 1_999_000,
    totalPayment: 1_999_000,
    vatExempt: true,
    sourceCell: "Sheet1!A145:E145",
    needsConfirmation: true,
    confirmationNote:
      "File Excel ghi 10.000 × 200đ nhưng Thành tiền tại E145 là 1.999.000đ (lệch 1.000đ so với 2.000.000đ). Hiển thị 'Liên hệ' tới khi xác nhận.",
    contactLabel: "Liên hệ",
  },
] as const;

/* ------------------------------------------------------------------
 * 6. PHẦN MỀM BẢO HIỂM E-BH BASIC (< 100 lao động)
 * ------------------------------------------------------------------ */

export interface EbhPlan {
  id: string;
  code: string;
  durationLabel: string;
  durationYears: 1 | 2 | 3;
  listPrice: number;
  inclusions: readonly string[];
  sourceCell: string;
}

export const EBH_INCLUSIONS = [
  "Dịch vụ hỗ trợ từ xa",
  "Dịch vụ đào tạo sử dụng",
  "Dịch vụ hỗ trợ trực tiếp",
  "Áp dụng đơn vị dưới 100 lao động",
] as const;

export const EBH_PLANS: readonly EbhPlan[] = [
  {
    id: "ebh-1y",
    code: "E-BHBasic1-01",
    durationLabel: "1 năm",
    durationYears: 1,
    listPrice: 500_000,
    inclusions: EBH_INCLUSIONS,
    sourceCell: "Sheet1!A148:D148",
  },
  {
    id: "ebh-2y",
    code: "E-BHBasic1-02",
    durationLabel: "2 năm",
    durationYears: 2,
    listPrice: 800_000,
    inclusions: EBH_INCLUSIONS,
    sourceCell: "Sheet1!A149:C149",
  },
  {
    id: "ebh-3y",
    code: "E-BHBasic1-03",
    durationLabel: "3 năm",
    durationYears: 3,
    listPrice: 1_100_000,
    inclusions: EBH_INCLUSIONS,
    sourceCell: "Sheet1!A150:C150",
  },
] as const;

/* ------------------------------------------------------------------
 * HELPERS: FORMAT TIỀN TỆ, ƯỚC TÍNH GÓI, JSON-LD
 * ------------------------------------------------------------------ */

export function formatVnd(amount: number): string {
  return `${Math.round(amount).toLocaleString("vi-VN")}đ`;
}

/**
 * Ước tính gói CA2 Sign Platform phù hợp theo số lượng hợp đồng/năm.
 * Bỏ qua gói cần xác nhận hoặc vượt ngưỡng thì chuyển về SP-MAX (Liên hệ tư vấn).
 */
export function estimateCa2SpPlan(contractsPerYear: number): {
  plan: Ca2SpPlan;
  effectiveUnitPrice: number | null;
  requiresContact: boolean;
} {
  const safeCount = Math.max(1, Math.floor(contractsPerYear));
  for (const plan of CA2_SP_PLANS) {
    if (plan.quantity !== null && safeCount <= plan.quantity) {
      if (plan.needsConfirmation) {
        return { plan, effectiveUnitPrice: null, requiresContact: true };
      }
      const effectiveUnitPrice =
        plan.totalPrice !== null && plan.quantity > 0
          ? Math.round(plan.totalPrice / plan.quantity)
          : 0;
      return { plan, effectiveUnitPrice, requiresContact: false };
    }
  }
  const maxPlan = CA2_SP_PLANS[CA2_SP_PLANS.length - 1];
  return { plan: maxPlan, effectiveUnitPrice: maxPlan.unitPrice, requiresContact: true };
}

/**
 * Ước tính gói Hóa đơn điện tử (CA2-eInvoice / MTT / CA2-IVM) phù hợp theo số hóa đơn/năm.
 */
export function estimateEInvoicePlan(
  line: EInvoiceLine,
  invoicesPerYear: number
): {
  plan: EInvoicePlan;
  effectiveUnitPrice: number | null;
  requiresContact: boolean;
} {
  const safeCount = Math.max(1, Math.floor(invoicesPerYear));
  const linePlans = EINVOICE_PLANS.filter((p) => p.line === line);
  for (const plan of linePlans) {
    if (plan.quantity !== null && safeCount <= plan.quantity) {
      if (plan.needsConfirmation) {
        return { plan, effectiveUnitPrice: null, requiresContact: true };
      }
      return {
        plan,
        effectiveUnitPrice: plan.unitPrice,
        requiresContact: false,
      };
    }
  }
  const lastPlan = linePlans[linePlans.length - 1];
  return {
    plan: lastPlan,
    effectiveUnitPrice: lastPlan.unitPrice,
    requiresContact: true,
  };
}

/**
 * Danh sách các mục có cờ needsConfirmation để phục vụ kiểm thử & báo cáo.
 */
export function getItemsNeedingConfirmation() {
  return [
    ...HSM_PLANS.filter((p) => p.needsConfirmation).map((p) => ({
      id: p.id,
      name: `${p.productName} (${p.durationLabel})`,
      sourceCell: p.sourceCell,
      reason: p.confirmationNote || "",
    })),
    ...CA2_SP_PLANS.filter((p) => p.needsConfirmation).map((p) => ({
      id: p.id,
      name: p.name,
      sourceCell: p.sourceCell,
      reason: p.confirmationNote || "",
    })),
    ...EINVOICE_PLANS.filter((p) => p.needsConfirmation).map((p) => ({
      id: p.id,
      name: p.name,
      sourceCell: p.sourceCell,
      reason: p.confirmationNote || "",
    })),
  ];
}

/**
 * Tạo JSON-LD Product / Offer chỉ gồm các gói ĐÃ XÁC NHẬN giá.
 */
export function getPricingJsonLd(siteUrl: string) {
  const confirmedUsbOrg = USB_TOKEN_PLANS.filter(
    (p) => p.audience === "organization" && !p.needsConfirmation
  );
  const confirmedRs = REMOTE_SIGNING_PLANS.filter((p) => !p.needsConfirmation);
  const confirmedHsm = HSM_PLANS.filter((p) => !p.needsConfirmation);
  const confirmedEinvoice = EINVOICE_PLANS.filter(
    (p) => p.line === "einvoice" && !p.needsConfirmation && p.totalPayment !== null
  );

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Bảng giá dịch vụ chữ ký số và hóa đơn điện tử Nacencomm CA2",
    url: `${siteUrl}/bang-gia`,
    inLanguage: "vi-VN",
    mainEntity: [
      {
        "@type": "Product",
        name: "Chữ ký số USB Token CA2 (VID Stamp 1024b)",
        brand: { "@type": "Brand", name: "Nacencomm CA2" },
        offers: confirmedUsbOrg.map((p) => ({
          "@type": "Offer",
          name: `${p.productName} Tổ chức/DN ${p.action === "new" ? "Cấp mới" : "Gia hạn"} ${p.durationLabel}`,
          priceCurrency: "VND",
          price: p.totalWithVat,
          availability: "https://schema.org/InStock",
          url: `${siteUrl}/bang-gia#usb-token`,
        })),
      },
      {
        "@type": "Product",
        name: "Chữ ký số từ xa CA2 Remote Signing",
        brand: { "@type": "Brand", name: "Nacencomm CA2" },
        offers: confirmedRs.map((p) => ({
          "@type": "Offer",
          name: `${p.code} (${p.durationLabel})`,
          priceCurrency: "VND",
          price: p.totalWithVat,
          availability: "https://schema.org/InStock",
          url: `${siteUrl}/bang-gia#remote-signing`,
        })),
      },
      {
        "@type": "Product",
        name: "Thuê thiết bị chuyên dụng HSM SE12 LAN",
        brand: { "@type": "Brand", name: "Nacencomm CA2" },
        offers: confirmedHsm.map((p) => ({
          "@type": "Offer",
          name: `${p.productName} (${p.durationLabel})`,
          priceCurrency: "VND",
          price: p.totalWithVat,
          availability: "https://schema.org/InStock",
          url: `${siteUrl}/bang-gia#hsm`,
        })),
      },
      {
        "@type": "Product",
        name: "Hóa đơn điện tử CA2-eInvoice",
        brand: { "@type": "Brand", name: "Nacencomm CA2" },
        offers: confirmedEinvoice.map((p) => ({
          "@type": "Offer",
          name: `${p.name} (${p.quantityLabel})`,
          priceCurrency: "VND",
          price: p.totalPayment,
          availability: "https://schema.org/InStock",
          url: `${siteUrl}/bang-gia#e-invoice`,
        })),
      },
    ],
  };
}
