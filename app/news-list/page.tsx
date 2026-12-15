import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-url";
import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Calendar, Clock, Newspaper, ArrowRight } from "lucide-react";
import postsData from "@/data/mock/posts.json";
import { Post } from "@/types/content";

const posts = postsData as unknown as Post[];

export const metadata: Metadata = {
  title: "Tin tức, Kiến thức & Quy định Chữ ký số | Nacencomm",
  description:
    "Cập nhật những thông tin mới nhất về chính sách pháp luật, quy định thuế điện tử, tiêu chuẩn bảo mật và hướng dẫn sử dụng chữ ký số CA2.",
  alternates: {
    canonical: "/news-list",
  },
  openGraph: {
    title: "Tin tức, Kiến thức & Quy định Chữ ký số | Nacencomm",
    description: "Cập nhật chính sách thuế, bảo mật thông tin và cẩm nang số hóa cho doanh nghiệp.",
    url: `${SITE_URL}/news-list`,
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: "Tin tức & Kiến thức Nacencomm CA2" }],
  },
};

export default function NewsListPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header with single clean H1 */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <Newspaper className="h-3.5 w-3.5" />
              <span>Trung tâm thông tin & kiến thức số</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
              Tin tức & Kiến thức Nghiệp vụ
            </h1>
            <p className="text-base text-muted-foreground">
              Cập nhật quy định pháp lý, cẩm nang an toàn mật mã và hướng dẫn ứng dụng chữ ký số hiệu quả
            </p>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post) => {
              const authorName = typeof post.author === "string" ? post.author : post.author?.name || "Ban Biên tập Nacencomm";
              const authorAvatar = typeof post.author === "object" ? post.author?.avatar : undefined;
              const excerpt = post.excerpt || post.summary;
              const pubDate = post.publishedAt || post.publishedDate;
              const hasThumb = Boolean(post.thumbnail);

              return (
                <article
                  key={post.id}
                  className="flex flex-col justify-between rounded-2xl bg-white border border-slate-200/80 hover:border-primary/40 hover:shadow-lg transition-all overflow-hidden"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video w-full bg-gradient-to-br from-[#0A1B3D] via-[#0F2A5C] to-[#123673] overflow-hidden flex items-center justify-center">
                    {hasThumb ? (
                      <Image
                        src={post.thumbnail!}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center p-6 text-center select-none">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/brand/nacencomm-symbol.svg"
                          alt=""
                          className="h-14 w-14 opacity-25 object-contain"
                        />
                        <span className="mt-2 text-[10px] font-semibold tracking-wider uppercase text-blue-200/70">
                          Nacencomm CA2 Insights
                        </span>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-md bg-white/95 backdrop-blur text-navy shadow-xs">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {pubDate}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="text-lg font-bold text-foreground leading-snug hover:text-primary transition-colors">
                        <Link href={`/news/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h2>

                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {authorAvatar && (
                          <div className="relative h-6 w-6 rounded-full overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                            <Image src={authorAvatar} alt={authorName} fill className="object-cover" />
                          </div>
                        )}
                        <span className="text-xs font-medium text-slate-700">{authorName}</span>
                      </div>
                      <Link
                        href={`/news/${post.slug}`}
                        className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                      >
                        Đọc tiếp <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
