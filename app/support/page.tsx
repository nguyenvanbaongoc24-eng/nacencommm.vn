import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  FileText,
  Phone,
  Mail,
  HelpCircle,
  ExternalLink,
  CheckCircle2,
  Smartphone,
  HardDrive,
  Headphones,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Monitor,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Trung tâm Hỗ trợ Khách hàng & Kỹ thuật",
  description:
    "Cổng hỗ trợ khách hàng Nacencomm CA2: Tra cứu chứng thư số chính thức, hướng dẫn cài đặt USB Token, tải ứng dụng ký số từ xa và thư viện biểu mẫu pháp lý.",
  alternates: {
    canonical: "https://nacencomm.vn/support",
  },
  openGraph: {
    title: "Trung tâm Hỗ trợ Khách hàng & Kỹ thuật | Nacencomm CA2",
    description:
      "4 nhóm dịch vụ hỗ trợ: Tra cứu chứng thư chính thức, Cài đặt phần mềm, Thư viện biểu mẫu và Hotline kỹ thuật 24/7.",
    url: "https://nacencomm.vn/support",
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

      <main className="flex-1">
        {/* Breadcrumb Navigation */}
        <div className="border-b border-border/80 bg-surface/40 py-3">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-primary transition-colors">
                Trang chủ
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span className="font-semibold text-foreground">Hỗ trợ khách hàng</span>
            </nav>
          </div>
        </div>

        {/* Hero Section (Single H1) */}
        <section className="bg-gradient-to-b from-white to-surface/60 py-12 sm:py-16 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>TRUNG TÂM DỊCH VỤ KHÁCH HÀNG & KỸ THUẬT</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Trung tâm Hỗ trợ Khách hàng
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Giải quyết nhanh chóng mọi yêu cầu kỹ thuật: Tra cứu chứng thư trên cổng chính thức, cài đặt phần mềm, tải biểu mẫu pháp lý và liên hệ tổng đài 24/7.
            </p>

            {/* Quick jump anchor tags */}
            <div className="pt-2 flex flex-wrap justify-center gap-2 text-xs font-medium">
              <a
                href="#tra-cuu"
                className="px-3 py-1.5 rounded-full bg-surface border border-border hover:border-primary text-foreground transition-colors"
              >
                1. Tra cứu chứng thư
              </a>
              <a
                href="#cai-dat"
                className="px-3 py-1.5 rounded-full bg-surface border border-border hover:border-primary text-foreground transition-colors"
              >
                2. Cài đặt & Hướng dẫn
              </a>
              <a
                href="#tai-lieu"
                className="px-3 py-1.5 rounded-full bg-surface border border-border hover:border-primary text-foreground transition-colors"
              >
                3. Tài liệu & Biểu mẫu
              </a>
              <a
                href="#lien-he"
                className="px-3 py-1.5 rounded-full bg-surface border border-border hover:border-primary text-foreground transition-colors"
              >
                4. Liên hệ kỹ thuật
              </a>
            </div>
          </div>
        </section>

        {/* 4 Task-Oriented Groups */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
          
          {/* ==================================================== */}
          {/* NHÓM 1: TRA CỨU CHỨNG THƯ SỐ (Chỉ dẫn cổng chính thức) */}
          {/* ==================================================== */}
          <section id="tra-cuu" className="scroll-mt-20 space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-border">
              <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center font-bold text-sm">
                1
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Tra cứu Chứng thư số CA2
                </h2>
                <p className="text-xs text-muted-foreground">
                  Kiểm tra hiệu lực pháp lý và danh sách thu hồi trực tiếp từ cổng xác thực chính thức
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-primary-200 bg-primary-50/50 p-6 sm:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    <span>Cổng Tra cứu Trực tuyến Hợp pháp</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground">
                    Cổng Kiểm tra Trạng thái Chứng thư CA2
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Theo quy chuẩn của Bộ Thông tin & Truyền thông và Trung tâm Chứng thực điện tử Quốc gia (NEAC), mọi chứng thư số công cộng phải được tra cứu và xác thực trực tiếp trên hệ thống máy chủ chứng thực của nhà cung cấp để đảm bảo tính toàn vẹn và giá trị pháp lý.
                  </p>
                </div>

                <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
                  <a
                    href="https://www.ca2.vn/tra-cuu-chung-thu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-sm transition-all"
                  >
                    <span>Mở cổng tra cứu CA2.vn</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href="https://neac.gov.vn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-surface hover:bg-border/60 border border-border text-foreground text-sm font-semibold transition-all"
                  >
                    <span>Cổng NEAC (Bộ TT&TT)</span>
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                  </a>
                </div>
              </div>

              {/* 3 Step Guidance */}
              <div className="pt-6 border-t border-primary-200/60 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-xl bg-white p-4 border border-primary-100 space-y-1.5">
                  <div className="text-xs font-bold text-primary">Bước 1: Chuẩn bị thông tin</div>
                  <div className="text-sm font-semibold text-foreground">Mã số thuế hoặc Serial</div>
                  <p className="text-xs text-muted-foreground">
                    Lấy Mã số thuế (MST) 10-13 chữ số của tổ chức hoặc chuỗi Serial in trên biên bản bàn giao chứng thư số.
                  </p>
                </div>

                <div className="rounded-xl bg-white p-4 border border-primary-100 space-y-1.5">
                  <div className="text-xs font-bold text-primary">Bước 2: Nhập thông tin tra cứu</div>
                  <div className="text-sm font-semibold text-foreground">Truy cập cổng CA2.vn</div>
                  <p className="text-xs text-muted-foreground">
                    Nhập mã số vào ô tra cứu trên cổng chính thức ca2.vn để máy chủ truy vấn chứng thư số X.509 gốc.
                  </p>
                </div>

                <div className="rounded-xl bg-white p-4 border border-primary-100 space-y-1.5">
                  <div className="text-xs font-bold text-primary">Bước 3: Xem kết quả & Tải chứng thư</div>
                  <div className="text-sm font-semibold text-foreground">Kiểm tra hiệu lực & CRL</div>
                  <p className="text-xs text-muted-foreground">
                    Xác nhận ngày hết hạn, danh sách thu hồi (CRL) và tải tệp chứng thư số công cộng định dạng .cer/.crt.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================== */}
          {/* NHÓM 2: CÀI ĐẶT VÀ HƯỚNG DẪN KỸ THUẬT */}
          {/* ==================================================== */}
          <section id="cai-dat" className="scroll-mt-20 space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-border">
              <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center font-bold text-sm">
                2
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Cài đặt Phần mềm & Hướng dẫn Kỹ thuật
                </h2>
                <p className="text-xs text-muted-foreground">
                  Tải driver USB Token, ứng dụng ký số di động và hướng dẫn kết nối hệ thống
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 2.1: USB Token Driver */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                    <HardDrive className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-foreground">Driver USB Token CA2</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Phần mềm quản lý khóa bí mật Token Manager, hỗ trợ đổi mã PIN, mở khóa token và đọc chứng thư số trên máy tính.
                  </p>
                  <ul className="text-xs space-y-1.5 text-muted-foreground">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0" />
                      <span>Windows 10, 11 (32-bit & 64-bit)</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0" />
                      <span>macOS Ventura, Sonoma & Sequoia</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-border/80">
                  <Link
                    href="/support/documents"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Xem hướng dẫn cài đặt & tải về</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Card 2.2: Remote Signing Mobile App */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-foreground">Ký số Từ xa CA2 Mobile</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Ứng dụng ký số trên smartphone qua công nghệ Cloud PKI. Xác thực bằng Face ID/Vân tay và mã OTP theo chuẩn an toàn.
                  </p>
                  <ul className="text-xs space-y-1.5 text-muted-foreground">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0" />
                      <span>iOS (Apple App Store)</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0" />
                      <span>Android (Google Play Store)</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-border/80">
                  <Link
                    href="/product/chu-ky-so-tu-xa"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Tìm hiểu giải pháp Remote Signing</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Card 2.3: Integration & Config */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-xs flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                    <Monitor className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-foreground">Cấu hình Cổng Dịch vụ Công</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Hướng dẫn tích hợp ký số cho Thuế điện tử (eTax), Hải quan trực tuyến (VNACCS/VCIS), Bảo hiểm xã hội và Hóa đơn điện tử.
                  </p>
                  <ul className="text-xs space-y-1.5 text-muted-foreground">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0" />
                      <span>Cài tiện ích ký số trình duyệt Chrome/Edge</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0" />
                      <span>Sửa lỗi Java & kết nối cắm Token</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-2 border-t border-border/80">
                  <Link
                    href="/support/documents"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Xem tài liệu đặc tả kỹ thuật</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* ==================================================== */}
          {/* NHÓM 3: TÀI LIỆU & BIỂU MẪU (Dẫn sang /support/documents) */}
          {/* ==================================================== */}
          <section id="tai-lieu" className="scroll-mt-20 space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-border">
              <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center font-bold text-sm">
                3
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Thư viện Tài liệu, Biểu mẫu & Pháp lý
                </h2>
                <p className="text-xs text-muted-foreground">
                  Kho văn bản niêm yết công khai kèm mã kiểm tra toàn vẹn SHA-256
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-gradient-to-r from-surface to-primary-50/40 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-border text-foreground text-xs font-semibold">
                  <FileText className="h-3.5 w-3.5 text-primary" />
                  <span>KHO VĂN BẢN TRỰC TUYẾN</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-foreground">
                  Khám phá Thư viện Biểu mẫu & Quy chế CP/CPS
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Bao gồm Giấy đề nghị cấp chứng thư số công cộng (BM-01), đề nghị thay đổi thông tin (BM-02), Quy chế vận hành CA2 CP/CPS v1.6, Giấy phép 414/GP‑BTTTT và cẩm nang SDK tích hợp. Mọi tệp đều có mã kiểm tra tính toàn vẹn SHA-256.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  href="/support/documents"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-md transition-all"
                >
                  <FileText className="h-4 w-4" />
                  <span>Mở Thư viện Tài liệu</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>

          {/* ==================================================== */}
          {/* NHÓM 4: LIÊN HỆ HỖ TRỢ KỸ THUẬT (Hotline 1900 54 54 07) */}
          {/* ==================================================== */}
          <section id="lien-he" className="scroll-mt-20 space-y-6">
            <div className="flex items-center gap-2.5 pb-2 border-b border-border">
              <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center font-bold text-sm">
                4
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Kênh Hỗ trợ Kỹ thuật & Tổng đài 24/7
                </h2>
                <p className="text-xs text-muted-foreground">
                  Đội ngũ kỹ sư an ninh số và chuyên viên hỗ trợ luôn sẵn sàng đồng hành
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Hotline 24/7 */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-3">
                <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground">Tổng đài Hotline 24/7</h3>
                <p className="text-xs text-muted-foreground">
                  Tiếp nhận cuộc gọi hỗ trợ khẩn cấp, tra soát giao dịch ký số và giải đáp kỹ thuật mọi lúc.
                </p>
                <div className="pt-2">
                  <a
                    href={SITE_CONFIG.hotlineTel}
                    className="text-lg font-extrabold text-primary hover:underline block"
                  >
                    {SITE_CONFIG.hotline}
                  </a>
                  <span className="text-[11px] text-muted-foreground">Cước phí theo quy định nhà mạng viễn thông</span>
                </div>
              </div>

              {/* Email Support */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-3">
                <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                  <Mail className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground">Hòm thư Hỗ trợ Kỹ thuật</h3>
                <p className="text-xs text-muted-foreground">
                  Gửi ảnh chụp màn hình thông báo lỗi, văn bản cần kiểm chứng hoặc tài liệu tích hợp API.
                </p>
                <div className="pt-2">
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="text-sm font-bold text-primary hover:underline block truncate"
                  >
                    {SITE_CONFIG.supportEmail}
                  </a>
                  <span className="text-[11px] text-muted-foreground">Phản hồi trong vòng 2-4 giờ làm việc</span>
                </div>
              </div>

              {/* Remote Assistance */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-3">
                <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                  <Headphones className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground">Hỗ trợ Trực tuyến Từ xa</h3>
                <p className="text-xs text-muted-foreground">
                  Kỹ thuật viên Nacencomm hỗ trợ điều khiển máy tính trực tiếp qua UltraViewer hoặc TeamViewer để cài driver.
                </p>
                <div className="pt-2">
                  <span className="text-xs font-semibold text-foreground block">UltraViewer / TeamViewer</span>
                  <span className="text-[11px] text-muted-foreground">Áp dụng từ Thứ Hai đến Thứ Bảy</span>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}
