import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Calendar, Clock, Newspaper, Inbox } from "lucide-react";
import postsData from "@/data/mock/posts.json";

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
    url: "https://nacencomm.vn/news-list",
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: "Tin tức & Kiến thức Nacencomm CA2" }],
  },
};

export default async function NewsListPage({
  searchParams,
}: {
  searchParams?: Promise<{ empty?: string }>;
}) {
  const params = await searchParams;
  const isSimulatedEmpty = params?.empty === "1";
  const displayPosts = isSimulatedEmpty ? [] : postsData;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header with single clean H1 */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <Newspaper className="h-3.5 w-3.5" />
              <span>TRUNG TÂM THÔNG TIN & KIẾN THỨC SỐ</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
              Tin tức & Kiến thức Nghiệp vụ
            </h1>
            <p className="text-base text-muted-foreground">
              Cập nhật quy định pháp lý, cẩm nang an toàn mật mã và hướng dẫn ứng dụng chữ ký số hiệu quả
            </p>
          </div>

          {/* Articles Grid / Empty State */}
          {displayPosts.length === 0 ? (
            <div className="max-w-md mx-auto text-center rounded-2xl border border-dashed border-border bg-card p-10 space-y-4">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground">
                <Inbox className="h-7 w-7" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-foreground">Chưa có bài viết</h3>
                <p className="text-sm text-muted-foreground">
                  Hiện tại chưa có bài viết nào được xuất bản trong danh mục này. Vui lòng quay lại sau!
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-hover transition-colors"
                >
                  Về Trang chủ
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {displayPosts.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col justify-between rounded-2xl bg-card p-6 border border-border hover:border-primary/40 hover:shadow-lg transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-semibold text-primary px-2.5 py-0.5 rounded-full bg-primary-50">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {post.publishedDate}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>

                    <h2 className="text-lg font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                      <Link href={`/news/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h2>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {post.summary}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-border/70 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{post.author}</span>
                    <span className="text-xs font-semibold text-primary">
                      Bản tin chuyên đề CA2
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
