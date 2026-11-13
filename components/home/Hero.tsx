import { CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { HeroProductShowcase } from "@/components/home/HeroProductShowcase";

interface HeroData {
  badge: string;
  title: string;
  description: string;
  primaryCta: { text: string; href: string };
  secondaryCta: { text: string; href: string };
  trustMicro: string;
  signedDocMock: {
    isDemo?: boolean;
    demoLabel?: string;
    docName: string;
    signerName: string;
    signerOrg: string;
    certSerial: string;
    timestamp: string;
    status: string;
    hashAlgorithm: string;
  };
}

export function Hero({ data }: { data: HeroData }) {
  return (
    <section className="section relative overflow-hidden bg-gradient-to-b from-white via-surface to-white min-h-[calc(100svh-4.5rem)] flex items-center pt-8 pb-12 lg:pt-12 lg:pb-16">
      {/* Background Subtle Tech Grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#0055E6 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Overline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold tracking-wide border border-primary/15">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span>{data.badge}</span>
            </div>

            {/* Core H1 Headline: Line wrap & letter spacing adjusted so accents do not collide */}
            <h1 className="text-[2.1rem] sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-foreground leading-[1.25] tracking-normal max-w-xl [text-wrap:pretty]">
              {data.title.split(",")[0]},
              <span className="text-primary block mt-1.5">
                {data.title.split(",")[1] || "cho mọi giao dịch số"}
              </span>
            </h1>

            {/* Sub-headline / Lead */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl [text-wrap:pretty]">
              {data.description}
            </p>

            {/* Dual CTAs (Nhận tư vấn, Xem báo giá) */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <a
                href={data.primaryCta.href}
                className={buttonVariants({
                  size: "lg",
                  className:
                    "bg-primary hover:bg-primary-hover text-white text-base font-semibold px-6 py-3.5 rounded-lg shadow-sm hover:shadow transition-all inline-flex items-center gap-2 justify-center",
                })}
              >
                <span>{data.primaryCta.text}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={data.secondaryCta.href}
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className:
                    "border-input hover:bg-surface text-foreground text-base font-medium px-6 py-3.5 rounded-lg inline-flex items-center justify-center",
                })}
              >
                {data.secondaryCta.text}
              </a>
            </div>

            {/* Trust Micro-copy */}
            <div className="pt-2 text-xs sm:text-sm text-muted-foreground flex items-center gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
              <span>{data.trustMicro}</span>
            </div>
          </div>

          {/* Right Column: Layered SaaS Product Showcase (Browser + Smartphone + Floating Cards) */}
          <div className="lg:col-span-6 relative pt-4 lg:pt-0" data-visual="hero-signed-document">
            <HeroProductShowcase />
          </div>
        </div>
      </div>
    </section>
  );
}
