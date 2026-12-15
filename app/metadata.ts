import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Nacencomm — Dịch vụ Chữ ký số & Hóa đơn điện tử CA2",
  description:
    "Nhà cung cấp dịch vụ chứng thực chữ ký số công cộng CA2 theo Giấy phép 414/GP-BTTTT. Ký số từ xa chuẩn TT 16/2019/TT-BTTTT, USB Token và hóa đơn điện tử an toàn cho doanh nghiệp.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nacencomm — Dịch vụ Chữ ký số & Hóa đơn điện tử CA2",
    description:
      "Chữ ký số hợp pháp, an toàn và toàn diện cho mọi giao dịch doanh nghiệp Việt Nam. Tuân thủ Nghị định 130/2018/NĐ-CP và Bộ TT&TT cấp phép.",
    url: SITE_URL,
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/brand/nacencomm-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Nacencomm CA2 Logo & Thương hiệu",
      },
    ],
  },
};
