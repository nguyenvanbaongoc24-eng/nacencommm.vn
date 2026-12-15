import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  isPopular?: boolean;
  price: string;
  period: string;
  target: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: "usb-token",
    name: "USB Token Doanh nghiệp",
    price: "1.290.000",
    period: "VNĐ / năm",
    target: "Kế toán viên & Khai thuế",
    description: "Giải pháp truyền thống an toàn tối đa cho nhu cầu kê khai thuế, hải quan và nộp BHXH định kỳ.",
    features: [
      "Bao gồm thiết bị USB Token phần cứng PKI",
      "Chứng thư số CA2 hợp lệ 01 năm",
      "Kê khai thuế điện tử, BHXH, Hải quan VNACCS",
      "Xuất hóa đơn điện tử chuẩn Thông tư 78",
      "Hỗ trợ cài đặt kỹ thuật từ xa 24/7",
    ],
    ctaText: "Đăng ký gói USB Token",
    ctaHref: "#consult-form",
  },
  {
    id: "remote-signing",
    name: "Ký số từ xa (Remote)",
    badge: "GÓI KHUYÊN DÙNG",
    isPopular: true,
    price: "1.590.000",
    period: "VNĐ / năm",
    target: "Lãnh đạo & Quản trị di động",
    description: "Ký số hợp đồng và văn bản mọi lúc trên smartphone hoặc tablet với xác thực sinh trắc học Face ID.",
    features: [
      "Không cần thiết bị phần cứng USB Token",
      "Xác thực Face ID / PIN chuẩn TT 16/2019/TT-BTTTT",
      "Ký duyệt hợp đồng trên ứng dụng iOS & Android",
      "Tích hợp ký số PDF, Office, eContract",
      "Lưu trữ khóa bảo mật trong hạ tầng Cloud HSM",
      "Hỗ trợ kích hoạt online nhanh trong 15 phút",
    ],
    ctaText: "Đăng ký Remote Signing",
    ctaHref: "#consult-form",
  },
  {
    id: "hsm-server",
    name: "Máy chủ Ký số HSM",
    price: "Liên hệ",
    period: "Theo giải pháp",
    target: "Hệ thống lớn & Tập đoàn",
    description: "Hạ tầng ký số tập trung tốc độ cao phục vụ phát hành số lượng lớn hóa đơn và giao dịch tự động.",
    features: [
      "Thiết bị phần cứng bảo mật chuyên dụng HSM",
      "Tốc độ ký từ 1.000 đến 10.000+ chứng từ/giây",
      "Tích hợp API REST/SOAP cho hệ thống Core/ERP",
      "Hỗ trợ dấu thời gian TSA RFC 3161 chuẩn quốc tế",
      "Dịch vụ triển khai và giám sát kỹ thuật chuyên trách",
    ],
    ctaText: "Nhận báo giá giải pháp HSM",
    ctaHref: "#consult-form",
  },
];

export function PublicPricing() {
  return (
    <section id="pricing-section" className="section py-16 sm:py-20 lg:py-24 bg-surface scroll-mt-24">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="public-pricing-grid">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            Bảng giá minh bạch
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
            Bảng giá dịch vụ chữ ký số Nacencomm CA2
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Chi phí công khai, minh bạch, không phát sinh phụ phí ẩn. Hỗ trợ kỹ thuật 24/7 trong suốt thời gian sử dụng.
          </p>

          {/* Placeholder Notice for Business Confirmation */}
          <div className="inline-block mt-2 px-3 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-xs font-mono font-medium">
            [Lưu ý: Bảng giá tham khảo minh họa — Liên hệ để nhận chính sách chiết khấu gói nhiều năm & đại lý]
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 relative ${
                tier.isPopular
                  ? "border-2 border-primary bg-white shadow-xl shadow-primary/10 ring-1 ring-primary"
                  : "border border-border bg-white shadow-sm hover:border-slate-300"
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold tracking-wider uppercase font-mono shadow-sm">
                  {tier.badge}
                </div>
              )}

              <div>
                {/* Header */}
                <div className="border-b border-border/80 pb-6 mb-6">
                  <div className="text-xs font-semibold text-primary">
                    {tier.target}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mt-1">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {tier.description}
                  </p>
                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="font-heading text-3xl sm:text-4xl font-black text-foreground">
                      {tier.price}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      {tier.period}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground">
                      <div className="h-4 w-4 rounded-full bg-primary-50 text-primary flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="h-3 w-3" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-border/80">
                <a
                  href={tier.ctaHref}
                  className={buttonVariants({
                    size: "lg",
                    className: `w-full text-sm font-semibold justify-center rounded-lg transition-all ${
                      tier.isPopular
                        ? "bg-primary hover:bg-primary-hover text-white shadow-sm"
                        : "border-2 border-primary/30 hover:border-primary hover:bg-primary-50 text-foreground"
                    }`,
                  })}
                >
                  <span>{tier.ctaText}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
