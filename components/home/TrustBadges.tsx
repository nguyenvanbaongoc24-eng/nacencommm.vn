import Image from "next/image";
import { ShieldCheck, Award, Lock, FileCheck2, Shield } from "lucide-react";

interface TrustBadgeItem {
  name: string;
  standard?: string;
  detail: string;
  icon: string;
}

interface TrustBadgesData {
  title: string;
  badges: TrustBadgeItem[];
}

export function TrustBadges({ data }: { data: TrustBadgesData }) {
  const getIcon = (type: string) => {
    switch (type) {
      case "shield-check":
        return <ShieldCheck className="h-5 w-5 text-primary" />;
      case "award":
        return <Award className="h-5 w-5 text-primary" />;
      case "lock":
        return <Lock className="h-5 w-5 text-primary" />;
      case "shield":
        return <Shield className="h-5 w-5 text-primary" />;
      default:
        return <FileCheck2 className="h-5 w-5 text-primary" />;
    }
  };

  return (
    <section className="section border-y border-border bg-white py-12 lg:py-16">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="trust-badges-grid">
        <div className="text-center mb-8">
          <h2 className="text-xs font-semibold tracking-widest text-primary uppercase font-mono">
            {data.title}
          </h2>
        </div>

        {/* Security & Cryptographic Trust Architecture Banner */}
        <div className="mb-10 rounded-2xl border border-border bg-gradient-to-r from-surface via-white to-surface p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6">
          <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-gradient-to-b from-white to-surface border border-border shadow-xs p-2 flex items-center justify-center">
            <Image
              src="/images/security/security-trust-1440.webp"
              alt="Minh họa kiến trúc an ninh mật mã và bảo mật đa tầng"
              width={200}
              height={200}
              unoptimized
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="space-y-1.5 text-left">
            <span className="text-xs font-mono font-bold text-primary uppercase">TIÊU CHUẨN AN TOÀN THÔNG TIN & PHÁP LÝ TOÀN VẸN</span>
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              Bảo mật mật mã học đa tầng — Tuân thủ chuẩn quốc tế
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Mọi giải pháp ký số và dữ liệu chứng thư được mã hóa phần cứng theo tiêu chuẩn FIPS 140-2, kiểm soát an toàn thông tin theo ISO/IEC 27001:2013 và quy định Luật Giao dịch điện tử.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {data.badges.map((badge, index) => (
            <div
              key={index}
              className="flex flex-col justify-between p-4 rounded-xl bg-surface/70 border border-border/80 hover:border-primary/40 hover:bg-white hover:shadow-sm transition-all duration-200"
            >
              <div className="space-y-2 text-left">
                <div className="inline-flex rounded-lg bg-primary-50 p-2 shrink-0 border border-primary/10">
                  {getIcon(badge.icon)}
                </div>
                <div>
                  <div className="text-xs font-bold text-primary font-mono">
                    {badge.standard}
                  </div>
                  <div className="text-sm font-bold text-foreground leading-snug mt-0.5">
                    {badge.name}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {badge.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}