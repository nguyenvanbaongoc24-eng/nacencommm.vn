import { CheckCircle2, ShieldCheck, ArrowRight, FileText, Lock, Clock, Info } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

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
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Overline Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold tracking-wide border border-primary/15">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
              <span>{data.badge}</span>
            </div>

            {/* Core H1 Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-foreground leading-[1.15] tracking-tight">
              {data.title.split(",")[0]},
              <span className="text-primary block mt-1">
                {data.title.split(",")[1] || "cho mọi giao dịch số"}
              </span>
            </h1>

            {/* Sub-headline / Lead */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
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

          {/* Right Column: Direction 1 "Tài liệu đã ký" (HTML / SVG Verified Card) */}
          <div className="lg:col-span-5 relative" data-visual="hero-signed-document">
            {/* Ambient Animated Glow (Hero Only) */}
            <div
              className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-primary/20 via-accent-cyan/15 to-primary/10 blur-xl opacity-60 animate-hero-glow pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xl shadow-primary/5 transition-all duration-200 ease-out hover:shadow-2xl hover:-translate-y-0.5">
              {/* Clearly marked "MẪU MINH HỌA GIAO DIỆN KÝ SỐ" Banner */}
              <div className="mb-4 inline-flex w-full items-center justify-between rounded-lg bg-primary-50/80 px-3 py-1.5 text-[11px] font-bold tracking-wider text-primary border border-primary/20">
                <span className="flex items-center gap-1.5 font-mono">
                  <Info className="h-3.5 w-3.5 text-primary" />
                  {data.signedDocMock.demoLabel || "MẪU MINH HỌA GIAO DIỆN KÝ SỐ"}
                </span>
                <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground border border-border">
                  DEMO
                </span>
              </div>

              {/* Card Header: Document Information */}
              <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary-50 flex items-center justify-center text-primary">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground truncate max-w-[200px]">
                      {data.signedDocMock.docName}
                    </div>
                    <div className="text-xs text-muted-foreground">Văn bản mẫu minh họa</div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-success text-xs font-semibold border border-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Đã ký số</span>
                </div>
              </div>

              {/* Digital Certificate Security Details (Obvious Demo Values) */}
              <div className="space-y-3.5 text-xs">
                <div className="rounded-lg bg-surface p-3 border border-border/60 space-y-1.5">
                  <div className="text-muted-foreground">Chủ thể chứng thư (Ví dụ giả định):</div>
                  <div className="font-semibold text-foreground text-sm flex items-center justify-between">
                    <span>{data.signedDocMock.signerName}</span>
                    <span className="text-[10px] bg-primary/10 text-primary font-mono px-1.5 py-0.5 rounded">
                      CA2 VALID
                    </span>
                  </div>
                  <div className="text-[11px] text-muted-foreground">{data.signedDocMock.signerOrg}</div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg bg-surface p-2.5 border border-border/60">
                    <div className="text-muted-foreground text-[11px] mb-1 flex items-center gap-1">
                      <Lock className="h-3 w-3 text-primary" />
                      <span>Thuật toán mã hóa</span>
                    </div>
                    <div className="font-mono text-[11px] text-foreground font-medium">
                      {data.signedDocMock.hashAlgorithm}
                    </div>
                  </div>

                  <div className="rounded-lg bg-surface p-2.5 border border-border/60">
                    <div className="text-muted-foreground text-[11px] mb-1 flex items-center gap-1">
                      <Clock className="h-3 w-3 text-primary" />
                      <span>Dấu thời gian (TSA)</span>
                    </div>
                    <div className="font-mono text-[11px] text-foreground font-medium">
                      RFC 3161
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-surface p-2.5 border border-border/60">
                  <div className="text-muted-foreground text-[11px] mb-1">Mã định danh Serial X.509 (Mẫu):</div>
                  <div className="font-mono text-[11px] text-muted-foreground tracking-widest break-all">
                    {data.signedDocMock.certSerial}
                  </div>
                </div>
              </div>

              {/* Status footer inside card */}
              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground font-mono">Trạng thái:</span>
                <span className="text-success font-semibold flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" />
                  {data.signedDocMock.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}