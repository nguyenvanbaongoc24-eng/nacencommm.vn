import Link from "next/link";
import { ArrowRight, Calendar, Clock, BookOpen, ShieldAlert, Cpu, FileSpreadsheet } from "lucide-react";

interface ArticleItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  slug?: string;
}

interface KnowledgeNewsData {
  title: string;
  subtitle: string;
  articles: ArticleItem[];
}

export function KnowledgeNews({ data }: { data: KnowledgeNewsData }) {
  // P0.5: Chỉ hiển thị các bài viết mẫu khi NEXT_PUBLIC_SHOW_SAMPLE_CONTENT === "1"
  const showSample = process.env.NEXT_PUBLIC_SHOW_SAMPLE_CONTENT === "1";
  if (!showSample) {
    return null;
  }

  const getArticleIcon = (index: number) => {
    switch (index) {
      case 0:
        return <ShieldAlert className="h-6 w-6 text-primary" />;
      case 1:
        return <Cpu className="h-6 w-6 text-primary" />;
      default:
        return <FileSpreadsheet className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <section id="knowledge-news" className="section py-16 sm:py-20 lg:py-24 bg-white">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="knowledge-articles-grid">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold font-mono">
              <BookOpen className="h-3.5 w-3.5 text-primary" />
              <span>CẨM NANG NGHIỆP VỤ & BẢO MẬT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
              {data.title}
            </h2>
            <p className="text-base text-muted-foreground">
              {data.subtitle}
            </p>
          </div>
          <Link
            href="/news-list"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover self-start md:self-end"
          >
            <span>Xem tất cả tin tức</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.articles.map((article, index) => {
            const articleHref = article.slug ? `/news/${article.slug}` : "/news-list";
            return (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-2xl bg-surface/50 p-6 border border-border hover:border-primary/40 hover:bg-white hover:shadow-lg transition-all duration-200 group"
              >
                <div className="space-y-4">
                  {/* Visual Header Icon */}
                  <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center border border-primary/10 group-hover:bg-primary group-hover:text-white transition-colors">
                    {getArticleIcon(index)}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-semibold text-primary px-2.5 py-0.5 rounded-full bg-primary-50 border border-primary/10">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {article.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {article.readTime}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-border/70">
                  <Link
                    href={articleHref}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform"
                  >
                    <span>Đọc bài viết đầy đủ</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}