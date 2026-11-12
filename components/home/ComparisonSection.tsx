import Link from "next/link";
import Image from "next/image";
import { Sparkles, ArrowRight, Smartphone } from "lucide-react";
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
            const renderProductVisual = () => {
              if (index === 0) {
                // Remote Signing: 3D Smartphone Device Mockup
                return (
                  <div className="relative mb-5 h-32 w-full rounded-xl bg-gradient-to-br from-primary-50 via-white to-primary-50/50 border border-primary/20 p-3 overflow-hidden flex items-center justify-between group">
                    <div className="space-y-1 z-10">
                      <span className="text-[10px] font-mono font-bold text-primary uppercase bg-primary-50 px-2 py-0.5 rounded border border-primary/20">
                        Cloud SCAL2
                      </span>
                      <div className="text-xs font-bold text-foreground">Ký số trên Mobile</div>
                      <div className="text-[11px] text-muted-foreground">Không cần cắm USB Token</div>
                    </div>
                    {/* Device frame visual */}
                    <div className="relative h-24 w-14 bg-slate-900 rounded-xl border-2 border-slate-700 shadow-md p-1 flex flex-col justify-between shrink-0 rotate-3 transition-transform group-hover:rotate-0">
                      <div className="h-1 w-3 bg-slate-700 rounded-full mx-auto" />
                      <div className="bg-primary/20 rounded p-1 text-center space-y-0.5">
                        <Smartphone className="h-3.5 w-3.5 text-accent-cyan mx-auto animate-pulse" />
                        <div className="text-[6px] text-white font-mono">FaceID OK</div>
                      </div>
                      <div className="h-1 w-1 bg-slate-600 rounded-full mx-auto" />
                    </div>
                  </div>
                );
              } else if (index === 1) {
                // USB Token: 3D Cryptographic Hardware Dongle Mockup
                return (
                  <div className="relative mb-5 h-32 w-full rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-3 overflow-hidden flex items-center justify-between text-white group">
                    <div className="space-y-1 z-10">
                      <span className="text-[10px] font-mono font-bold text-accent-cyan uppercase bg-blue-950 px-2 py-0.5 rounded border border-blue-800">
                        FIPS 140-2
                      </span>
                      <div className="text-xs font-bold text-white">Thiết bị phần cứng CA2</div>
                      <div className="text-[11px] text-slate-400">Khóa bí mật phần cứng PKI</div>
                    </div>
                    {/* USB Token Hardware Dongle Visual */}
                    <div className="relative h-22 w-12 bg-gradient-to-b from-slate-200 via-slate-400 to-slate-300 rounded-lg shadow-lg border border-slate-400 p-1 flex flex-col justify-between shrink-0 -rotate-3 transition-transform group-hover:rotate-0">
                      <div className="h-3.5 w-6 mx-auto bg-amber-200 border border-amber-400 rounded-t flex items-center justify-center">
                        <div className="h-1.5 w-0.5 bg-amber-600 rounded-xs mx-0.5" />
                        <div className="h-1.5 w-0.5 bg-amber-600 rounded-xs mx-0.5" />
                      </div>
                      <div className="bg-slate-900 rounded py-1.5 text-center">
                        <span className="text-[8px] font-mono font-extrabold text-blue-400 tracking-wider">CA2</span>
                        <div className="h-1 w-1 rounded-full bg-blue-400 mx-auto mt-0.5 animate-ping" />
                      </div>
                      <div className="h-1 w-5 bg-slate-600 rounded-full mx-auto" />
                    </div>
                  </div>
                );
              } else {
                // Server HSM: Enterprise High-Speed Appliance Module
                return (
                  <div className="relative mb-5 h-32 w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-800 group shadow-md">
                    <Image
                      src="/images/products/ca2-hardware-trust-core.png"
                      alt="Minh họa máy chủ ký số tập trung HSM Nacencomm"
                      width={400}
                      height={200}
                      className="h-full w-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                          Enterprise 2U
                        </span>
                        <div className="flex items-center gap-1 text-[9px] font-mono text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Multi-Tenant</span>
                        </div>
                      </div>
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-white">Máy chủ HSM Dedicated</div>
                        <div className="text-[11px] text-slate-300">Công suất hàng triệu lượt ký/ngày</div>
                      </div>
                    </div>
                  </div>
                );
              }
            };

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
                  {/* Visual Product Hardware Showcase Header */}
                  {renderProductVisual()}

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