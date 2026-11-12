interface StatItem {
  value: string;
  label: string;
  sub: string;
}

interface CustomerStatsData {
  title: string;
  exactCustomerCount?: string;
  annualSignings?: string;
  exactUptimePercentage?: string;
  stats: StatItem[];
}

export function CustomerStats({ data }: { data: CustomerStatsData }) {
  // Filter out any unverified items containing "TODO" to avoid leaking internal notes to users
  const verifiedStats = data.stats.filter(
    (item) => !item.value.includes("TODO") && !item.label.includes("TODO") && !item.sub.includes("TODO")
  );

  return (
    <section className="py-16 sm:py-20 bg-white border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="text-xs font-semibold tracking-widest text-primary uppercase font-mono">
            {data.title}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {verifiedStats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-2xl bg-surface/50 border border-border/70 hover:border-primary/30 transition-colors"
            >
              <div className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight">
                {stat.value}
              </div>
              <div className="mt-3 text-sm sm:text-base font-bold text-foreground">
                {stat.label}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
