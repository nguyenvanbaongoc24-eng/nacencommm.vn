import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-url";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PartnerForm } from "@/components/partner/PartnerForm";
import { Handshake, Award, Users, ShieldCheck, PhoneCall } from "lucide-react";

export const metadata: Metadata = {
  title: "Đăng ký Đại lý & Đối tác Phân phối CA2 | Nacencomm",
  description:
    "Chương trình hợp tác đại lý cung cấp dịch vụ chữ ký số công cộng CA2 và hóa đơn điện tử với chính sách chiết khấu cạnh tranh hàng đầu thị trường.",
  alternates: {
    canonical: "/partner",
  },
  openGraph: {
    title: "Đăng ký Đại lý & Đối tác Phân phối CA2 | Nacencomm",
    description: "Hợp tác phát triển kinh doanh cùng nhà mạng cung cấp dịch vụ chữ ký số uy tín 25+ năm kinh nghiệm.",
    url: `${SITE_URL}/partner`,
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: "Đối tác Đại lý Nacencomm CA2" }],
  },
};

export default function PartnerPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground">
      <Header />

      <main className="flex-1 py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <Handshake className="h-3.5 w-3.5" />
              <span>Chương trình hợp tác kinh doanh 2026</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
              Hợp tác Đại lý & Đối tác Phân phối CA2
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Trở thành đối tác ủy quyền cung cấp chữ ký số và hóa đơn điện tử Nacencomm CA2 với chính sách chiết khấu vượt trội và hỗ trợ kỹ thuật 24/7.
            </p>
          </div>

          {/* Form and Benefits */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start max-w-5xl mx-auto">
            {/* Left: Benefits */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-5">
                <h2 className="text-lg font-bold text-foreground pb-2 border-b border-border">
                  Quyền lợi Đối tác Đại lý
                </h2>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-primary-50 flex items-center justify-center text-primary shrink-0">
                      <Award className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Chiết khấu hấp dẫn</div>
                      <div className="text-xs text-muted-foreground mt-0.5">Chính sách hoa hồng cạnh tranh, thanh toán định kỳ minh bạch.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-primary-50 flex items-center justify-center text-primary shrink-0">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Thương hiệu được cấp phép</div>
                      <div className="text-xs text-muted-foreground mt-0.5">Sản phẩm có đầy đủ giấy phép Bộ TT&TT GP 414, dễ dàng tiếp cận khách hàng.</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-primary-50 flex items-center justify-center text-primary shrink-0">
                      <Users className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">Hỗ trợ kỹ thuật chuyên biệt</div>
                      <div className="text-xs text-muted-foreground mt-0.5">Đội ngũ kỹ thuật hỗ trợ mở khóa, cài đặt từ xa cho khách hàng của đại lý.</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-primary-50 border border-primary/20 p-5 text-xs text-primary-700 space-y-2">
                <div className="font-bold flex items-center gap-1.5">
                  <PhoneCall className="h-4 w-4" />
                  <span>Kênh hỗ trợ phát triển đại lý:</span>
                </div>
                <p>Hotline tiếp nhận đối tác: <strong>1900 54 54 07</strong> (Ext 2)</p>
                <p>Email: <strong>support@cavn.vn</strong></p>
              </div>
            </div>

            {/* Right: Partner Form UI */}
            <div className="lg:col-span-7">
              <PartnerForm />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
