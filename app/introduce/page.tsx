import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Building } from "lucide-react";
import { TrustEcosystemSection } from "@/components/trust/TrustEcosystemSection";
import { getPartners, getAwards } from "@/lib/content";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Giới thiệu Công ty Cổ phần Công nghệ Thẻ Nacencomm | CA2",
  description:
    "Tìm hiểu về Nacencomm - Nhà cung cấp dịch vụ chứng thực chữ ký số công cộng CA2 được Bộ TT&TT cấp phép. Lịch sử hình thành và phát triển từ 1996.",
  alternates: {
    canonical: "/introduce",
  },
  openGraph: {
    title: "Giới thiệu Công ty Cổ phần Công nghệ Thẻ Nacencomm | CA2",
    description: "25+ năm xây dựng và phát triển trong lĩnh vực thẻ thông minh, an ninh mật mã và dịch vụ chứng thực chữ ký số.",
    url: `${SITE_URL}/introduce`,
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: "Giới thiệu Nacencomm CA2" }],
  },
};

export default async function IntroducePage() {
  const [allPartners, awards] = await Promise.all([
    getPartners(),
    getAwards(),
  ]);

  const customers = allPartners.filter((p) => p.id.startsWith("customer"));
  const partners = allPartners.filter((p) => p.id.startsWith("partner"));

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Single H1 on page */}
        <section className="bg-gradient-to-b from-white to-surface py-16 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <Building className="h-4 w-4" />
              <span>Hồ sơ năng lực doanh nghiệp</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight max-w-3xl mx-auto leading-tight">
              Giới thiệu Nacencomm CA2
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Tiên phong trong lĩnh vực thẻ thông minh, xác thực mật mã và dịch vụ chứng thực chữ ký số công cộng tại Việt Nam.
            </p>
          </div>
        </section>

        {/* Company Overview & Milestones (H2 hierarchy) */}
        <section className="py-16 bg-white border-b border-border">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Lịch sử Hình thành & Phát triển
              </h2>
              <p>
                Công ty Cổ phần Công nghệ Thẻ Nacencomm có tiền thân từ Trung tâm Ứng dụng Công nghệ Nacencomm thuộc Bộ Khoa học và Công nghệ (thành lập từ năm 1996). Với hơn 25 năm kinh nghiệm trong ngành thẻ thông minh và an toàn thông tin, Nacencomm là một trong những đơn vị đầu tiên tại Việt Nam được Bộ Thông tin và Truyền thông cấp phép cung cấp dịch vụ chứng thực chữ ký số công cộng với thương hiệu CA2.
              </p>
              <p>
                Hiện nay, hệ thống chứng thực CA2 đáp ứng đầy đủ hành lang pháp lý của Nghị định 130/2018/NĐ-CP, Thông tư 16/2019/TT-BTTTT và các chuẩn mực bảo mật tiên tiến quốc tế như TT 16/2019/TT-BTTTT, ETSI và An toàn thông tin CA2.
              </p>
            </div>
          </div>
        </section>

        {/* Khách hàng, Đối tác & Giải thưởng Chứng nhận */}
        <TrustEcosystemSection
          customers={customers}
          partners={partners}
          awards={awards}
          title="Đối tác chiến lược & Giải thưởng chứng nhận"
          subtitle="Hệ sinh thái khách hàng, đối tác công nghệ và các chứng nhận tiêu chuẩn kiểm định độc lập của Nacencomm CA2."
        />
      </main>

      <Footer />
    </div>
  );
}
