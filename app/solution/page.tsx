import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-url";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { buttonVariants } from "@/components/ui/button";
import { ShieldCheck, Building2, Landmark, ArrowRight, CheckCircle2 } from "lucide-react";
import solutionsData from "@/data/mock/solutions.json";

export const metadata: Metadata = {
  title: "Giải pháp Chữ ký số & An toàn Thông tin Doanh nghiệp | Nacencomm",
  description:
    "Hệ sinh thái giải pháp chữ ký số và xác thực điện tử toàn diện cho doanh nghiệp SME, tập đoàn, ngân hàng và hộ kinh doanh theo chuẩn TT 16/2019/TT-BTTTT và Bộ TT&TT.",
  alternates: {
    canonical: "/solution",
  },
  openGraph: {
    title: "Giải pháp Chữ ký số & An toàn Thông tin Doanh nghiệp | Nacencomm",
    description: "Giải pháp số hóa ký kết, hóa đơn và bảo mật thông tin dành riêng cho từng quy mô tổ chức.",
    url: `${SITE_URL}/solution`,
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/brand/nacencomm-logo.jpg", width: 1200, height: 630, alt: "Nacencomm Solutions" }],
  },
};

export default function SolutionPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Solution Hero with single clean H1 */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white to-surface py-16 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>Hệ sinh thái giải pháp số toàn diện</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight max-w-3xl mx-auto leading-tight">
              Giải pháp Chữ ký số & Bảo mật cho Doanh nghiệp
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Thiết kế chuyên biệt cho từng mô hình: từ hộ kinh doanh, doanh nghiệp SME đến các tập đoàn và định chế tài chính lớn.
            </p>

            <div className="pt-2 flex justify-center gap-3">
              <Link
                href="/quote"
                className={buttonVariants({
                  size: "lg",
                  className: "bg-primary hover:bg-primary-hover text-white font-semibold px-6 py-2.5 rounded-lg inline-flex items-center gap-2",
                })}
              >
                <span>Yêu cầu tư vấn giải pháp</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Solutions Grid */}
        <section className="py-16 bg-surface">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {solutionsData.map((sol) => (
                <div
                  key={sol.id}
                  className="rounded-2xl border border-border bg-card p-8 shadow-sm hover:border-primary/40 hover:shadow-md transition-all space-y-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary">
                      {sol.slug.includes("sme") ? <Building2 className="h-6 w-6" /> : <Landmark className="h-6 w-6" />}
                    </div>

                    <h2 className="text-2xl font-bold text-foreground">
                      {sol.title}
                    </h2>

                    <p className="text-sm font-medium text-primary">
                      {sol.subtitle}
                    </p>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {sol.summary}
                    </p>

                    {/* Challenges vs Benefits */}
                    <div className="pt-4 border-t border-border space-y-3">
                      <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Lợi ích giải pháp mang lại:
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm">
                        {sol.solutionBenefits.map((b, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                            <span className="text-foreground">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Tư vấn miễn phí 24/7</span>
                    <Link
                      href={`/quote?solution=${sol.slug}`}
                      className={buttonVariants({
                        size: "sm",
                        className: "bg-primary hover:bg-primary-hover text-white font-medium",
                      })}
                    >
                      Nhận báo giá giải pháp
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
