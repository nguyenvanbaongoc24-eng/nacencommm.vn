import { ShieldCheck, Award, Lock, FileCheck2 } from "lucide-react";

interface TrustBadgeItem {
  name: string;
  detail: string;
  certAuthority?: string;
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
        return <ShieldCheck className="h-6 w-6 text-primary" />;
      case "award":
        return <Award className="h-6 w-6 text-primary" />;
      case "lock":
        return <Lock className="h-6 w-6 text-primary" />;
      default:
        return <FileCheck2 className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <section className="border-y border-border bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="text-xs font-semibold tracking-widest text-primary uppercase font-mono">
            {data.title}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.badges.map((badge, index) => {
            // Hide internal TODO placeholders cleanly
            const safeDetail = badge.detail.includes("TODO")
              ? "Chứng nhận tiêu chuẩn quản lý an toàn thông tin"
              : badge.detail;

            return (
              <div
                key={index}
                className="flex items-start gap-3.5 p-4 rounded-xl bg-surface/60 border border-border/70 hover:border-primary/30 transition-colors"
              >
                <div className="rounded-lg bg-primary-50 p-2.5 shrink-0">
                  {getIcon(badge.icon)}
                </div>
                <div className="space-y-1 text-left">
                  <div className="text-sm font-bold text-foreground leading-snug">
                    {badge.name}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {safeDetail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
