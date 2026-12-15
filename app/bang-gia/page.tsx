import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PricingPageClient } from "@/components/pricing/PricingPageClient";
import { getPricingJsonLd } from "@/data/pricing";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://nacencomm.vn";

export const metadata: Metadata = {
  title: "Bảng giá Chữ ký số CA2 & Hóa đơn điện tử",
  description:
    "Bảng giá niêm yết dịch vụ chữ ký số USB Token, Remote Signing, HSM, hợp đồng điện tử, hóa đơn điện tử CA2-eInvoice và phần mềm bảo hiểm E-BH của Nacencomm.",
  alternates: {
    canonical: "/bang-gia",
  },
  openGraph: {
    title: "Bảng giá Chữ ký số CA2 & Hóa đơn điện tử | Nacencomm CA2",
    description:
      "Biểu giá niêm yết công khai, tách rõ thuế VAT và phí thiết bị cho doanh nghiệp, hộ kinh doanh và cá nhân.",
    url: `${SITE_URL}/bang-gia`,
    type: "website",
    locale: "vi_VN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bảng giá Chữ ký số CA2 & Hóa đơn điện tử | Nacencomm CA2",
    description:
      "Biểu giá niêm yết công khai, tách rõ thuế VAT và phí thiết bị cho doanh nghiệp, hộ kinh doanh và cá nhân.",
  },
};

export default function BangGiaPage() {
  const jsonLd = getPricingJsonLd(SITE_URL);

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <PricingPageClient />
      <Footer />
    </div>
  );
}
