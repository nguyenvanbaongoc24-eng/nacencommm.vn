import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SolutionFilterGrid } from "@/components/solution/SolutionFilterGrid";
import { ShieldCheck, ChevronRight } from "lucide-react";
import solutionsData from "@/data/mock/solutions.json";
import { Solution } from "@/types/content";

export const metadata: Metadata = {
  title: "Giải pháp Chữ ký số & An toàn Thông tin Doanh nghiệp | Nacencomm",
  description:
    "Hệ sinh thái giải pháp chữ ký số và xác thực điện tử toàn diện cho kế toán, ban lãnh đạo, doanh nghiệp SME và hệ thống tập đoàn lớn theo chuẩn pháp luật giao dịch điện tử và Bộ TT&TT.",
  alternates: {
    canonical: "/solution",
  },
  openGraph: {
    title: "Giải pháp Chữ ký số & An toàn Thông tin Doanh nghiệp | Nacencomm",
    description: "Giải pháp số hóa ký kết, hóa đơn và bảo mật thông tin phân theo mô hình nghiệp vụ của tổ chức.",
    url: "https://nacencomm.vn/solution",
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/brand/nacencomm-logo.jpg", width: 1200, height: 630, alt: "Nacencomm Solutions" }],
  },
};

export default function SolutionPage() {
  const solutions = solutionsData as Solution[];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb Navigation */}
        <div className="border-b border-border/80 bg-surface/40 py-3">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-primary transition-colors">
                Trang chủ
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span className="font-semibold text-foreground">Giải pháp doanh nghiệp</span>
            </nav>
          </div>
        </div>

        {/* Solution Hero with single clean H1 */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white to-surface py-12 sm:py-16 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>HỆ SINH THÁI GIẢI PHÁP SỐ TOÀN DIỆN</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight max-w-3xl mx-auto leading-tight">
              Giải pháp Chữ ký số & Bảo mật theo Nghiệp vụ
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Thiết kế chuyên biệt cho từng đối tượng nghiệp vụ: Kế toán & Tài chính, Ban Lãnh đạo, Khởi tạo Doanh nghiệp SME và Tích hợp Tự động cho Hệ thống Lớn.
            </p>
          </div>
        </section>

        {/* Solutions Filter & Grid Section */}
        <section className="py-12 sm:py-16 bg-surface">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SolutionFilterGrid solutions={solutions} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
