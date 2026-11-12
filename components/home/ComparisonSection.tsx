import Link from "next/link";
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
          {data.options.map((opt, index) => (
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

              <div className="space-y-6">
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
          ))}
        </div>
      </div>
    </section>
  );
}