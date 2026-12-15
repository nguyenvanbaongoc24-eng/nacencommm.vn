import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-url";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CertificateLookup } from "@/components/support/CertificateLookup";
import { Search, Download, FileText, Phone, Mail, HelpCircle, ExternalLink, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Trung tâm Hỗ trợ & Tra cứu Chứng thư số CA2 | Nacencomm",
  description:
    "Tra cứu tình trạng chứng thư số CA2, tải phần mềm ký số từ xa, driver USB Token CA2 và các mẫu biểu đề nghị dịch vụ chính thức.",
  alternates: {
    canonical: "/support",
  },
  openGraph: {
    title: "Trung tâm Hỗ trợ & Tra cứu Chứng thư số CA2 | Nacencomm",
    description: "Cung cấp công cụ tra cứu chứng thư số công cộng, tải bộ cài đặt driver và tài liệu hướng dẫn kỹ thuật 24/7.",
    url: `${SITE_URL}/support`,
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: "Trung tâm Hỗ trợ Nacencomm CA2" }],
  },
};

export default function SupportPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header with single clean H1 */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Dịch vụ khách hàng & kỹ thuật</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
              Trung tâm Hỗ trợ & Tra cứu
            </h1>
            <p className="text-base text-muted-foreground">
              Tra cứu thông tin chứng thư số CA2, tải bộ cài đặt driver phần mềm và tài liệu hướng dẫn
            </p>
          </div>

          {/* Official Certificate Lookup Guidance & Links */}
          <div className="rounded-2xl border border-primary-200 bg-primary-50/60 p-6 sm:p-8 space-y-4 max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>Cổng Tra cứu Chính thức</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">
                  Tra cứu Chứng thư số CA2 Hợp pháp
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Tra cứu tình trạng hiệu lực và danh sách thu hồi chứng thư số (CRL) trên hệ thống máy chủ chứng thực quốc gia
                </p>
              </div>
              <a
                href="https://www.ca2.vn/tra-cuu-chung-thu/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-sm transition-all shrink-0"
              >
                <span>Mở cổng tra cứu chính thức (ca2.vn)</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="pt-4 border-t border-primary-200/60 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-muted-foreground">
              <div className="space-y-1">
                <strong className="text-foreground block font-bold">1. Chuẩn bị thông tin</strong>
                Lấy Mã số thuế doanh nghiệp (10 hoặc 13 chữ số) hoặc Số Serial chứng thư in trên hợp đồng/token.
              </div>
              <div className="space-y-1">
                <strong className="text-foreground block font-bold">2. Mở cổng tra cứu CA2.vn</strong>
                Truy cập cổng tra cứu trực tuyến chính thức tại ca2.vn theo đường dẫn được cấp phép.
              </div>
              <div className="space-y-1">
                <strong className="text-foreground block font-bold">3. Xác minh trạng thái</strong>
                Kiểm tra thời hạn hiệu lực, trạng thái thu hồi và tải file chứng thư số công cộng X.509.
              </div>
            </div>
          </div>

          {/* Interactive Certificate Lookup (Demo UI Prototype with clear label) */}
          <div className="max-w-4xl mx-auto">
            <CertificateLookup />
          </div>

          {/* Quick Utility Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
              <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                <Search className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-foreground">Tra cứu Chứng thư số</h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Kiểm tra thời hạn hiệu lực, tình trạng thu hồi hoặc tạm dừng của chứng thư số doanh nghiệp và cá nhân.
              </p>
              <div className="pt-2">
                <span className="text-xs text-primary font-semibold">Hệ thống tra cứu trực tuyến khả dụng 24/7</span>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
              <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                <Download className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-foreground">Tải Driver & Bộ cài</h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Tải phần mềm CA2 Token Manager, ứng dụng Ký số từ xa trên iOS/Android và chứng thư số gốc CA2 Root CA.
              </p>
              <div className="pt-2">
                <span className="text-xs text-primary font-semibold">Tương thích Windows 10, 11 & macOS</span>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
              <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-foreground">Biểu mẫu & Hướng dẫn</h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Tải văn bản thỏa thuận sử dụng dịch vụ, giấy đề nghị cấp chứng thư số và quy chế chứng thực CP/CPS.
              </p>
              <div className="pt-2">
                <span className="text-xs text-primary font-semibold">Cập nhật phiên bản mới nhất</span>
              </div>
            </div>
          </div>

          {/* Contact Box */}
          <div className="rounded-2xl bg-surface border border-border p-8 text-center max-w-2xl mx-auto space-y-4">
            <h3 className="text-xl font-bold text-foreground">Kênh liên hệ hỗ trợ kỹ thuật</h3>
            <p className="text-sm text-muted-foreground">
              Đội ngũ kỹ thuật viên Nacencomm sẵn sàng trợ giúp xử lý lỗi token, kích hoạt phần mềm qua hotline và kết nối từ xa.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row justify-center items-center gap-4 text-sm font-semibold">
              <a href="tel:1900545407" className="text-primary hover:underline flex items-center gap-1.5">
                <Phone className="h-4 w-4" />
                <span>Tổng đài 24/7: 1900 54 54 07</span>
              </a>
              <span className="hidden sm:inline text-border">•</span>
              <a href="mailto:support@cavn.vn" className="text-primary hover:underline flex items-center gap-1.5">
                <Mail className="h-4 w-4" />
                <span>Email: support@cavn.vn</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
