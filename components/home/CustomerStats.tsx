import { MapPin, Calendar, Layers, Headphones } from "lucide-react";

interface StatItem {
  value: string;
  label: string;
  sub: string;
}

interface CustomerStatsData {
  title: string;
  stats: StatItem[];
}

export function CustomerStats({ data }: { data: CustomerStatsData }) {
  // Filter out any unverified items containing "TODO" to strictly adhere to claims-register
  const verifiedStats = data.stats.filter(
    (item) => !item.value.includes("TODO") && !item.label.includes("TODO") && !item.sub.includes("TODO")
  );

  const getStatIcon = (index: number) => {
    switch (index) {
      case 0:
        return <MapPin className="h-6 w-6 text-primary" />;
      case 1:
        return <Calendar className="h-6 w-6 text-primary" />;
      case 2:
        return <Layers className="h-6 w-6 text-primary" />;
      default:
        return <Headphones className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <section className="section py-16 sm:py-20 lg:py-24 bg-white border-y border-border">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="customer-stats-grid">
        <div className="text-center mb-14">
          <div className="text-xs font-semibold tracking-widest text-primary uppercase font-mono">
            {data.title}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {verifiedStats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 sm:p-8 rounded-2xl bg-surface/60 border border-border/80 hover:border-primary/40 hover:bg-white hover:shadow-md transition-all duration-200"
            >
              <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center mb-4 border border-primary/10">
                {getStatIcon(index)}
              </div>
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                {stat.value}
              </div>
              <div className="mt-2 text-sm sm:text-base font-bold text-foreground">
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