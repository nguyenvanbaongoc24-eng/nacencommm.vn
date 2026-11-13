import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SolutionAdvisorWizard } from "@/components/solution/SolutionAdvisorWizard";
import { Compass, ShieldCheck, ChevronRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Gợi ý Giải pháp Chữ ký số | Nacencomm CA2",
  description:
    "Công cụ khảo sát nhu cầu nghiệp vụ và gợi ý giải pháp chữ ký số CA2 phù hợp nhất theo quy mô và mô hình hoạt động của tổ chức.",
  alternates: {
    canonical: "https://nacencomm.vn/chon-giai-phap",
  },
  openGraph: {
    title: "Gợi ý Giải pháp Chữ ký số | Nacencomm CA2",
    description:
      "Khảo sát nhanh 4 câu hỏi để tìm kiếm giải pháp chữ ký số và hóa đơn điện tử CA2 tối ưu cho tổ chức của bạn.",
    url: "https://nacencomm.vn/chon-giai-phap",
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
  },
};

export default function ChonGiaiPhapPage() {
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
              <Link href="/solution" className="hover:text-primary transition-colors">
                Giải pháp
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span className="font-semibold text-foreground truncate max-w-[240px]">
                Gợi ý giải pháp
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-12 sm:py-16 bg-gradient-to-b from-white to-surface/60 border-b border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold border border-primary/20">
              <Compass className="h-4 w-4 text-primary" />
              <span>CÔNG CỤ KHẢO SÁT NHU CẦU NGHIỆP VỤ</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Tìm kiếm Giải pháp Chữ ký số Phù hợp
            </h1>

            <p className="max-w-2xl mx-auto text-sm sm:text-base text-muted-foreground leading-relaxed">
              Trả lời 4 câu hỏi thực tế về mô hình hoạt động để tìm ra giải pháp chữ ký số và hóa đơn điện tử tối ưu nhất theo quy mô và thói quen làm việc của đơn vị.
            </p>

            <div className="pt-2 flex items-center justify-center gap-6 flex-wrap text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                <span>Không yêu cầu đăng nhập</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                <span>Quy tắc if-then minh bạch</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                <span>Giấy phép số 414/GP‑BTTTT</span>
              </span>
            </div>
          </div>
        </section>

        {/* Wizard Container */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SolutionAdvisorWizard />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
