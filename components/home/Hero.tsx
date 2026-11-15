import { CheckCircle2, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { SigningMomentDemo } from "@/components/home/SigningMomentDemo";

interface HeroData {
  badge?: string;
  title?: string;
  description?: string;
  primaryCta?: { text: string; href: string };
  secondaryCta?: { text: string; href: string };
  trustMicro?: string;
}

export function Hero({ data }: { data?: HeroData }) {
  const primaryText = data?.primaryCta?.text || "Nhận tư vấn";
  const primaryHref = data?.primaryCta?.href || "#consult-form";
  const secondaryText = "Xem bảng giá";
  const secondaryHref = "#pricing-section";

  return (
    <section className="section relative overflow-hidden bg-gradient-to-b from-white via-surface to-white min-h-[calc(100svh-4.5rem)] flex items-center pt-8 pb-12 lg:pt-14 lg:pb-16">
      {/* Background Subtle Tech Grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#0B5FFF 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Overline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold tracking-wide border border-primary/20">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span>Dịch vụ chứng thực chữ ký số công cộng CA2</span>
            </div>

            {/* Core H1 Headline: Exactly 2 balanced lines without orphan words */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground leading-[1.2] tracking-tight max-w-xl">
              Chữ ký số hợp pháp
              <span className="text-primary block mt-1.5">cho mọi doanh nghiệp</span>
            </h1>

            {/* Sub-headline: Exactly one sentence, without regulatory clutter */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
              Nền tảng ký số từ xa, USB Token và HSM tích hợp hóa đơn điện tử, hải quan và thuế trong 15 phút.
            </p>

            {/* Dual CTAs: Nhận tư vấn (Primary) & Xem bảng giá (Outlined Border) */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={primaryHref}
                className={buttonVariants({
                  size: "lg",
                  className:
                    "bg-primary hover:bg-primary-hover text-white text-base font-semibold px-6 py-3.5 rounded-lg shadow-sm hover:shadow transition-all inline-flex items-center justify-center",
                })}
              >
                <span>{primaryText}</span>
              </a>
              <a
                href={secondaryHref}
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "border-2 border-primary/30 hover:border-primary hover:bg-primary-50 text-foreground text-base font-semibold px-6 py-3.5 rounded-lg inline-flex items-center justify-center transition-all shadow-xs",
                })}
              >
                {secondaryText}
              </a>
            </div>

            {/* Legal Trust Line: Single line with License 414 */}
            <div className="pt-2 text-xs sm:text-sm text-muted-foreground flex items-center gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4 text-accent-green shrink-0" />
              <span>
                Giấy phép <span className="font-mono font-semibold text-foreground">414/GP-BTTTT</span> cấp bởi Bộ Thông tin và Truyền thông
              </span>
            </div>
          </div>

          {/* Right Column: Signing Moment Interactive Demo */}
          <div className="lg:col-span-6 relative pt-2 lg:pt-0" data-visual="hero-signed-document">
            <SigningMomentDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
