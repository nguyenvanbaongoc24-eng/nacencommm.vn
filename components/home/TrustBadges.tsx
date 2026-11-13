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

        {/* Verified Cryptographic Legal Baseline */}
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
            <span className="text-xs font-mono font-bold text-primary uppercase">CĂN CỨ PHÁP LÝ & QUY CHUẨN KỸ THUẬT QUỐC GIA</span>
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              Nhà cung cấp Dịch vụ Chứng thực Chữ ký số Công cộng CA2
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Dịch vụ CA2 được Bộ Thông tin và Truyền thông cấp phép theo Giấy phép số 414/GP-BTTTT, vận hành tuân thủ Nghị định 130/2018/NĐ-CP và Thông tư 16/2019/TT-BTTTT cho giải pháp ký số từ xa.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {data.badges
            .filter((badge) => !badge.name.includes("MẪU ĐANG XÁC THỰC"))
            .map((badge, index) => (
              <div
                key={index}
                className="flex flex-col justify-between p-6 rounded-2xl bg-surface/70 border border-border/80 hover:border-primary/40 hover:bg-white hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-3 text-left">
                  <div className="inline-flex rounded-lg bg-primary-50 p-2.5 shrink-0 border border-primary/10">
                    {getIcon(badge.icon)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-primary font-mono">
                      {badge.standard}
                    </div>
                    <div className="text-base font-bold text-foreground leading-snug mt-1">
                      {badge.name}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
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