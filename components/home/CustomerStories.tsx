import Image from "next/image";
import { Quote, Building2, TrendingUp, Info } from "lucide-react";

interface StoryItem {
  id: string;
  segment: string;
  badge: string;
  title: string;
  quote: string;
  author: string;
  organization: string;
  metric: string;
}

interface CustomerStoriesData {
  title: string;
  subtitle: string;
  demoDisclaimer: string;
  stories: StoryItem[];
}

export function CustomerStories({ data }: { data: CustomerStoriesData }) {
  return (
    <section id="customer-stories" className="section py-16 sm:py-20 lg:py-24 bg-surface">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="customer-stories-grid">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold font-mono">
            <Building2 className="h-3.5 w-3.5 text-primary" />
            <span>HIỆU QUẢ ỨNG DỤNG THỰC TẾ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            {data.title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            {data.subtitle}
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-mono font-medium">
            <Info className="h-3.5 w-3.5 text-amber-700 shrink-0" />
            <span>{data.demoDisclaimer}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.stories.map((story, idx) => {
            const avatarSrc = `/images/official/customer-story-b2b-avatar-${idx + 1}.webp`;
            return (
              <div
                key={story.id}
                className="flex flex-col justify-between rounded-2xl bg-card p-6 sm:p-8 border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-200 relative group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-primary px-2.5 py-0.5 rounded-full bg-primary-50 border border-primary/10">
                      {story.badge}
                    </span>
                    <Quote className="h-6 w-6 text-primary/30 group-hover:text-primary transition-colors" />
                  </div>

                  <div className="text-xs font-medium text-muted-foreground">
                    Phân khúc: <span className="text-foreground font-semibold">{story.segment}</span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground leading-snug">
                    {story.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-border/80 space-y-4">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-success bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60">
                    <TrendingUp className="h-3.5 w-3.5" />
                    <span>{story.metric}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-11 rounded-full overflow-hidden border border-border shrink-0 bg-surface">
                      <Image
                        src={avatarSrc}
                        alt={`Ảnh đại diện ${story.author} (Minh họa phân khúc)`}
                        width={88}
                        height={88}
                        sizes="44px"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground">{story.author}</div>
                      <div className="text-xs text-muted-foreground">{story.organization}</div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}