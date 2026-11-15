import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Calendar, Clock, ChevronRight, ArrowLeft, ArrowRight, Tag, ShieldCheck, Sparkles, PhoneCall } from "lucide-react";
import postsData from "@/data/mock/posts.json";
import { Post } from "@/types/content";

const posts: Post[] = postsData as Post[];

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Không tìm thấy bài viết" };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nacencomm.vn";
  const canonicalUrl = `${siteUrl}/news/${post.slug}`;
  const metaTitle = post.seo?.metaTitle || `${post.title} | Nacencomm CA2`;
  const metaDesc = post.seo?.metaDescription || post.excerpt || post.summary || "";
  const ogImg = post.seo?.ogImage || post.thumbnail || "/brand/og-default.png";

  return {
    title: metaTitle,
    description: metaDesc,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: canonicalUrl,
      siteName: "Nacencomm CA2",
      type: "article",
      locale: "vi_VN",
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: `${post.title} — Nacencomm CA2`,
        },
      ],
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const authorName = typeof post.author === "object" && post.author !== null ? post.author.name : (post.author || "Ban Biên tập Nacencomm");
  const authorRole = (typeof post.author === "object" && post.author !== null ? post.author.role : undefined) || "Chuyên gia Giải pháp Chữ ký số";
  const authorAvatar = typeof post.author === "object" && post.author !== null ? post.author.avatar : undefined;
  const publishedDate = post.publishedAt || post.publishedDate;
  const excerpt = post.excerpt || post.summary;
  const hasBanner = Boolean(post.banner);

  const relatedPosts = posts.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1 pb-16 sm:pb-24">
        {/* 21:9 Top Banner / Branded Fallback Header */}
        <section className="relative w-full aspect-[21/9] min-h-[220px] max-h-[380px] bg-gradient-to-r from-[#0A1B3D] via-[#0F2A5C] to-[#0A1B3D] overflow-hidden flex items-center justify-center">
          {hasBanner ? (
            <Image
              src={post.banner!}
              alt={post.title}
              fill
              priority
              className="object-cover opacity-90"
              sizes="100vw"
            />
          ) : (
            /* Branded Fallback: Calm Navy Gradient + Subtle N Logo Mark */
            <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center select-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/nacencomm-symbol.svg"
                alt=""
                className="h-20 sm:h-28 w-auto opacity-20 object-contain drop-shadow"
              />
              <span className="mt-3 text-xs sm:text-sm font-semibold tracking-widest uppercase text-blue-200/80">
                Nacencomm CA2 Knowledge Base
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </section>

        {/* Article Container: 720px Reading Width */}
        <div className="mx-auto max-w-[720px] px-4 sm:px-6 pt-8 space-y-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
            <Link href="/news-list" className="hover:text-primary transition-colors">
              Cẩm nang & Tin tức
            </Link>
            <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
            <span className="font-semibold text-foreground truncate max-w-[180px]">
              {post.category}
            </span>
          </nav>

          {/* Article Header */}
          <header className="space-y-4 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 text-xs font-bold rounded-md bg-primary-50 text-primary">
                {post.category}
              </span>
              {post.statusLabel && (
                <span className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-slate-100 text-slate-600">
                  {post.statusLabel}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight leading-tight">
              {post.title}
            </h1>

            {excerpt && (
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                {excerpt}
              </p>
            )}

            {/* Author Row */}
            <div className="flex items-center justify-between pt-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                {authorAvatar ? (
                  <div className="relative h-10 w-10 rounded-full overflow-hidden bg-slate-200 border border-slate-200 shrink-0">
                    <Image
                      src={authorAvatar}
                      alt={authorName}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-10 w-10 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center shrink-0">
                    N
                  </div>
                )}
                <div>
                  <div className="font-semibold text-slate-800 text-sm">{authorName}</div>
                  <div className="text-[11px] text-slate-500">{authorRole}</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-[11px] sm:text-xs font-mono text-slate-500">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {publishedDate}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </header>

          {/* Body Content with Caption Images */}
          <div className="text-slate-800 text-base leading-relaxed space-y-6">
            {post.body && (
              <div className="whitespace-pre-line text-base leading-relaxed text-slate-700">
                {post.body}
              </div>
            )}

            {/* In-content image with caption if provided */}
            {post.bodyImages && post.bodyImages.length > 0 && (
              <div className="space-y-6 my-8">
                {post.bodyImages.map((img, i) => (
                  <figure key={i} className="space-y-2">
                    <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                      <Image
                        src={img.url}
                        alt={img.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 720px"
                      />
                    </div>
                    {img.caption && (
                      <figcaption className="text-center text-xs text-muted-foreground italic">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            )}

            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-5 space-y-3">
              <h3 className="font-bold text-navy text-base flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Khuyến nghị từ Trung tâm An toàn thông tin CA2
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Để đảm bảo tính toàn vẹn và giá trị pháp lý cao nhất cho giao dịch điện tử, doanh nghiệp nên duy trì chứng thư số còn hiệu lực và chỉ tải phần mềm quản trị từ cổng chính thức của Nacencomm tại <code>/support</code>.
              </p>
            </div>
          </div>

          {/* Tags & Return */}
          <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            {post.tags && post.tags.length > 0 && (
              <div className="flex items-center gap-2 text-xs">
                <Tag className="h-3.5 w-3.5 text-muted-foreground" />
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <Link
              href="/news-list"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1.5 ml-auto"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Xem tất cả bài viết</span>
            </Link>
          </div>

          {/* CTA Box */}
          <div className="rounded-2xl bg-gradient-to-r from-[#0A1B3D] to-[#123673] p-6 sm:p-8 text-white space-y-4 shadow-md">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-cyan-300 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Tư vấn Chữ ký số & Hóa đơn điện tử</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
              Cần hỗ trợ tích hợp chữ ký số vào quy trình doanh nghiệp?
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed max-w-xl">
              Đội ngũ chuyên viên Nacencomm sẵn sàng tư vấn phương án triển khai tối ưu ngân sách, tuân thủ 100% quy định pháp luật.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/#consult-form"
                className="px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                Đăng ký nhận tư vấn miễn phí
              </Link>
              <a
                href="tel:1900545407"
                className="px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>1900 54 54 07</span>
              </a>
            </div>
          </div>

          {/* Related Articles Block */}
          {relatedPosts.length > 0 && (
            <div className="pt-8 space-y-4">
              <h3 className="text-lg font-bold text-navy">Bài viết liên quan</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedPosts.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/news/${rel.slug}`}
                    className="group block p-4 rounded-xl border border-slate-200/80 bg-paper hover:border-primary/40 hover:shadow-sm transition-all"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      {rel.category}
                    </span>
                    <h4 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors mt-1 line-clamp-2">
                      {rel.title}
                    </h4>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary mt-2">
                      Đọc bài viết <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
