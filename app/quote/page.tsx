import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { QuoteWizard } from "@/components/quote/QuoteWizard";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Yêu cầu Báo giá Dịch vụ Chữ ký số & Hóa đơn điện tử | Nacencomm",
  description:
    "Đăng ký nhận bảng báo giá chi tiết dịch vụ chữ ký số từ xa, USB Token CA2, Server HSM và hóa đơn điện tử cho tổ chức, doanh nghiệp.",
  alternates: {
    canonical: "/quote",
  },
  openGraph: {
    title: "Yêu cầu Báo giá Dịch vụ Chữ ký số & Hóa đơn điện tử | Nacencomm",
    description: "Nhận báo giá dịch vụ chữ ký số CA2 chính thức từ Bộ TT&TT cấp phép. Hỗ trợ tư vấn tận tình 24/7.",
    url: "https://nacencomm.vn/quote",
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: "Yêu cầu Báo giá Nacencomm CA2" }],
  },
};

function QuoteWizardSkeleton() {
  return (
    <div className="w-full max-w-4xl mx-auto min-h-[560px] rounded-2xl border border-border bg-card p-6 sm:p-8 animate-pulse space-y-6">
      <div className="flex justify-between items-center border-b border-border pb-4">
        <div className="h-6 w-48 bg-muted rounded"></div>
        <div className="h-6 w-24 bg-muted rounded"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="h-32 bg-muted rounded-xl"></div>
        <div className="h-32 bg-muted rounded-xl"></div>
        <div className="h-32 bg-muted rounded-xl"></div>
        <div className="h-32 bg-muted rounded-xl"></div>
      </div>
    </div>
  );
}

export default function QuotePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>DỊCH VỤ CHỨNG THỰC CHỮ KÝ SỐ CÔNG CỘNG CA2</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Yêu cầu Báo giá Dịch vụ
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Hoàn thành 3 bước đơn giản dưới đây để nhận bảng báo giá kèm chính sách ưu đãi trực tiếp từ Nacencomm CA2.
            </p>
          </div>

          <Suspense fallback={<QuoteWizardSkeleton />}>
            <QuoteWizard />
          </Suspense>

          <div className="mt-8 text-center text-xs text-muted-foreground">
            Cần hỗ trợ trực tiếp ngay lập tức? Gọi Hotline 24/7:{" "}
            <a href="tel:1900545407" className="font-bold text-primary hover:underline">
              1900 54 54 07
            </a>{" "}
            • Email: <span className="font-medium text-foreground">support@cavn.vn</span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
