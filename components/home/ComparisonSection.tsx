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
                alt: "Minh họa chữ ký số từ xa qua ứng dụng di động",
                badge: "Cloud SCAL2",
                title: "Ký số trên Mobile",
                desc: "Không cần cắm USB Token",
                badgeStyle: "text-primary bg-primary-50 border-primary/20",
              },
              {
                src: "/images/products/usb-token-1440.webp",
                alt: "Minh họa thiết bị phần cứng ký số bảo mật PKI",
                badge: "FIPS 140-2",
                title: "Thiết bị phần cứng PKI",
                desc: "Khóa bí mật phần cứng an toàn",
                badgeStyle: "text-accent-cyan bg-blue-950 border-blue-800",
              },
              {
                src: "/images/products/hsm-server-1440.webp",
                alt: "Minh họa máy chủ ký số HSM doanh nghiệp tốc độ cao",
                badge: "Enterprise 2U",
                title: "Máy chủ HSM Dedicated",
                desc: "Công suất hàng triệu lượt ký/ngày",
                badgeStyle: "text-emerald-400 bg-emerald-950/80 border-emerald-800",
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

                <div className="space-y-5">
                  {/* Dedicated 3D Product Visual Header (Pure visual asset, no embedded text) */}
                  <div className="relative mb-5 h-36 w-full rounded-xl overflow-hidden border border-border group shadow-sm bg-surface">
                    <Image
                      src={visual.src}
                      alt={visual.alt}
                      width={400}
                      height={220}
                      unoptimized
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border ${visual.badgeStyle}`}>
                          {visual.badge}
                        </span>
                        <span className="text-[9px] font-mono text-slate-300 bg-black/60 px-1.5 py-0.5 rounded">
                          3D Visual
                        </span>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{visual.title}</div>
                        <div className="text-[11px] text-slate-300">{visual.desc}</div>
                      </div>
                    </div>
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