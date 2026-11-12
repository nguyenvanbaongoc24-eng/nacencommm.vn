import Link from "next/link";
import { Smartphone, KeyRound, Server, Receipt, ArrowRight, Check } from "lucide-react";

interface SolutionItem {
  id: string;
  title: string;
  desc: string;
  icon: string;
  highlights: string[];
  href: string;
}

interface SolutionGroupsData {
  title: string;
  subtitle: string;
  groups: SolutionItem[];
}

export function SolutionGroups({ data }: { data: SolutionGroupsData }) {
  const getIcon = (type: string) => {
    switch (type) {
      case "smartphone":
        return <Smartphone className="h-6 w-6 text-primary" />;
      case "key-round":
        return <KeyRound className="h-6 w-6 text-primary" />;
      case "server":
        return <Server className="h-6 w-6 text-primary" />;
      case "receipt":
        return <Receipt className="h-6 w-6 text-primary" />;
      default:
        return <Smartphone className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <section id="solutions" className="section py-16 sm:py-20 lg:py-24 bg-surface">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="solutions-grid">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold font-mono">
            NHÓM GIẢI PHÁP CHỮ KÝ SỐ & BẢO MẬT
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            {data.title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.groups.map((group) => (
            <div
              key={group.id}
              className="flex flex-col justify-between rounded-xl bg-card p-6 border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-200 group"
            >
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                  {getIcon(group.icon)}
                </div>

                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {group.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {group.desc}
                </p>

                <ul className="space-y-2 pt-2 border-t border-border/70 text-xs text-foreground">
                  {group.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-4">
                <Link
                  href={group.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform"
                >
                  <span>Khám phá {group.title.split("(")[0].trim()}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}