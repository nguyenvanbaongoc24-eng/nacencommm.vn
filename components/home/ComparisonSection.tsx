import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

interface OptionItem {
  name: string;
  tag: string;
  isPopular: boolean;
  features: {
    hardware: string;
    devices: string;
    speed: string;
    security: string;
    target: string;
    storage: string;
  };
  ctaText?: string;
  ctaHref?: string;
}

interface ComparisonData {
  title: string;
  subtitle: string;
  options: OptionItem[];
}

export function ComparisonSection({ data }: { data: ComparisonData }) {
  return (
    <section id="compare-section" className="section py-16 sm:py-20 lg:py-24 bg-white">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="comparison-matrix">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold font-mono">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>BẢNG SO SÁNH CÔNG NGHỆ CHỮ KÝ SỐ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            {data.title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            {data.subtitle}
          </p>
        </div>

        {/* 3 Option Cards Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {data.options.map((opt, index) => {
            const productVisuals = [
              {
                src: "/images/products/remote-signing-1440.webp",
                alt: "Minh họa giải pháp ký số từ xa qua ứng dụng di động",
                badge: "Cloud PKI",
                title: "Ký số trên Mobile",
                desc: "Không cần cắm thiết bị phần cứng",
              },
              {
                src: "/images/official/ca2-usb-token.webp",
                alt: "Thiết bị phần cứng USB Token CA2 vỏ đen chính thức",
                badge: "USB Token CA2",
                title: "Thiết bị phần cứng PKI",
                desc: "Khóa bí mật lưu trữ an toàn trong chip",
              },
              {
                src: "/images/products/hsm-server-1440.webp",
                alt: "Minh họa máy chủ ký số HSM doanh nghiệp tốc độ cao",
                badge: "HSM Server",
                title: "Máy chủ HSM chuyên dụng",
                desc: "Xử lý ký số tập trung tốc độ cao",
              },
            ];

            const visual = productVisuals[index] || productVisuals[0];

            return (
              <div
                key={index}
                className={`flex flex-col justify-between rounded-2xl p-6 sm:p-8 border transition-all duration-200 relative ${
                  opt.isPopular
                    ? "border-primary shadow-xl shadow-primary/10 bg-gradient-to-b from-primary-50/40 to-white ring-2 ring-primary"
                    : "border-border bg-card shadow-sm hover:border-primary/40 hover:shadow-md"
                }`}
              >
                {opt.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                    Khuyên dùng 2026
                  </div>
                )}

                {/* Price Tag: Only display "Từ ..." if approved price exists, otherwise "Liên hệ" */}
                <div className="pt-3 pb-1 flex items-baseline justify-between border-b border-border/80">
                  <span className="text-xs text-muted-foreground font-medium">Chi phí dịch vụ:</span>
                  <span className="text-sm font-mono font-bold text-primary">
                    Liên hệ nhận báo giá
                  </span>
                </div>

                <div className="space-y-5">
                  {/* Clean Visual Header (No embedded text, light background, soft shadow) */}
                  <div className="space-y-3">
                    <div className="relative h-36 w-full rounded-xl overflow-hidden border border-border/80 group shadow-xs bg-gradient-to-b from-white to-surface p-2 flex items-center justify-center">
                      <Image
                        src={visual.src}
                        alt={visual.alt}
                        width={300}
                        height={180}
                        unoptimized
                        loading="lazy"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="text-xs font-bold text-foreground">{visual.title}</div>
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-surface border border-border text-muted-foreground">
                        {visual.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-snug">{visual.desc}</p>
                  </div>

                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">
                      {opt.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-1">
                      {opt.name}
                    </h3>
                  </div>

                  {/* Feature breakdown */}
                  <div className="space-y-4 pt-4 border-t border-border/80 text-xs sm:text-sm">
                  <div>
                    <div className="text-muted-foreground text-xs">Yêu cầu phần cứng</div>
                    <div className="font-semibold text-foreground mt-0.5">{opt.features.hardware}</div>
                  </div>

                  <div>
                    <div className="text-muted-foreground text-xs">Thiết bị hỗ trợ</div>
                    <div className="font-semibold text-foreground mt-0.5">{opt.features.devices}</div>
                  </div>

                  <div>
                    <div className="text-muted-foreground text-xs">Tốc độ & Trải nghiệm</div>
                    <div className="font-semibold text-foreground mt-0.5">{opt.features.speed}</div>
                  </div>

                  <div>
                    <div className="text-muted-foreground text-xs">Cơ chế an toàn</div>
                    <div className="font-semibold text-foreground mt-0.5">{opt.features.security}</div>
                  </div>

                  <div>
                    <div className="text-muted-foreground text-xs">Đối tượng sử dụng tối ưu</div>
                    <div className="font-semibold text-foreground mt-0.5">{opt.features.target}</div>
                  </div>

                  <div>
                    <div className="text-muted-foreground text-xs">Phương thức lưu trữ khóa</div>
                    <div className="font-semibold text-foreground mt-0.5">{opt.features.storage}</div>
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-border/80">
                <Link
                  href={opt.ctaHref || "#consult-form"}
                  className={buttonVariants({
                    variant: opt.isPopular ? "default" : "outline",
                    className: `w-full justify-center gap-2 py-3 font-semibold ${
                      opt.isPopular
                        ? "bg-primary hover:bg-primary-hover text-white shadow-md"
                        : "border-primary text-primary hover:bg-primary-50"
                    }`,
                  })}
                >
                  <span>{opt.ctaText || `Đăng ký ${opt.name}`}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </section>
  );
}