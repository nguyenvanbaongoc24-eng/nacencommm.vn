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
          <div className="text-xs font-semibold tracking-widest text-primary uppercase font-mono">
            {data.title}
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