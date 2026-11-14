import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { OfficialAssetSlot } from "@/components/ui/OfficialAssetSlot";
import { Building, ShieldCheck } from "lucide-react";
import certificatesData from "@/data/mock/certificates.json";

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
    url: "https://nacencomm.vn/introduce",
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: "Giới thiệu Nacencomm CA2" }],
  },
};

export default function IntroducePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Single H1 on page */}
        <section className="bg-gradient-to-b from-white to-surface py-16 sm:py-20 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <Building className="h-4 w-4" />
              <span>HỒ SƠ NĂNG LỰC DOANH NGHIỆP</span>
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
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Lịch sử Hình thành & Phát triển
              </h2>
              <p>
                Công ty Cổ phần Công nghệ Thẻ Nacencomm có tiền thân từ Trung tâm Ứng dụng Công nghệ Nacencomm thuộc Bộ Khoa học và Công nghệ (thành lập từ năm 1996). Với hơn 25 năm kinh nghiệm trong ngành thẻ thông minh và an toàn thông tin, Nacencomm là một trong những đơn vị đầu tiên tại Việt Nam được Bộ Thông tin và Truyền thông cấp phép cung cấp dịch vụ chứng thực chữ ký số công cộng với thương hiệu CA2.
              </p>
              <p>
                Hiện nay, hệ thống chứng thực CA2 đáp ứng đầy đủ hành lang pháp lý của Nghị định 130/2018/NĐ‑CP, Thông tư 16/2019/TT‑BTTTT và các chuẩn mực bảo mật tiên tiến quốc tế như Nghị định 130, ETSI và ISO/IEC 27001:2013.
              </p>

              {/* Slot for official headquarters photo */}
              <div className="pt-4 max-w-2xl">
                <OfficialAssetSlot
                  title="Ảnh chụp trụ sở tòa nhà văn phòng làm việc Nacencomm"
                  category="person"
                  aspectRatio="16/9"
                  recommendedSize="1600 x 1000 px"
                  description="Ảnh chụp tòa nhà văn phòng chính thức của Công ty Cổ phần Công nghệ Thẻ Nacencomm tại Hà Nội"
                />
              </div>
            </div>

            {/* Legal Certificates Section (H2 hierarchy) */}
            <div className="space-y-6 pt-6 border-t border-border">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Giấy phép & Chứng nhận Tiêu chuẩn
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {certificatesData.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl border border-border bg-surface/50 p-6 space-y-3"
                  >
                    <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-foreground">
                      {cert.name}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {cert.description}
                    </p>
                    <div className="text-xs font-mono text-primary font-semibold">
                      {cert.standardCode}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
