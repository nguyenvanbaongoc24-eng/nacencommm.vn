import { notFound } from "next/navigation";
import { connection } from "next/server";
import { draftMode } from "next/headers";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Calendar, Clock, ChevronRight, ArrowLeft, Tag, AlertTriangle } from "lucide-react";
import { getPostBySlug, getPostList, isStrapiContentSource } from "@/lib/content";
import { getPublicSiteUrl } from "@/lib/env";

export const instant = false;

export async function generateStaticParams() {
  const posts = await getPostList();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const isStrapi = isStrapiContentSource();
  if (isStrapi) await connection();
  const preview = isStrapi ? await draftMode() : { isEnabled: false };
  const post = await getPostBySlug(slug, { status: preview.isEnabled ? "draft" : "published" });
  if (!post) return { title: "Không tìm thấy bài viết" };

  const siteUrl = getPublicSiteUrl();
  const canonicalUrl = `${siteUrl}/news/${post.slug}`;

  return {
    title: `${post.title} | Nacencomm CA2`,
    description: post.summary,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${post.title} | Nacencomm CA2`,
      description: post.summary,
      url: canonicalUrl,
      siteName: "Nacencomm CA2",
      type: "article",
      locale: "vi_VN",
      images: [
        {
          url: "/brand/og-default.png",
          width: 1200,
          height: 630,
          alt: `${post.title} — Nacencomm CA2`,
        },
      ],
    },
    robots: preview.isEnabled ? { index: false, follow: false } : undefined,
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const isStrapi = isStrapiContentSource();
  if (isStrapi) await connection();
  const preview = isStrapi ? await draftMode() : { isEnabled: false };
  const post = await getPostBySlug(slug, { status: preview.isEnabled ? "draft" : "published" });
  if (!post) notFound();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1 py-12">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary transition-colors">
              Trang chủ
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
            <Link href="/news-list" className="hover:text-primary transition-colors">
              Tin tức & Kiến thức
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
            <span className="font-semibold text-foreground truncate max-w-[200px]">
              {post.category}
            </span>
          </nav>

          {/* Article Header (Single H1) */}
          <header className="space-y-4 border-b border-border pb-6">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="font-semibold text-primary px-3 py-1 rounded-full bg-primary-50">
                {post.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {post.publishedDate}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground leading-tight tracking-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed italic">
              {post.summary}
            </p>
          </header>

          {/* Sample Article Notice */}
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900 flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold">BẢN TIN MINH HỌA (NỘI DUNG MẪU):</strong> Bài viết dưới đây là văn bản mẫu được tạo cho mục đích thiết kế bố cục giao diện và kiểm thử hiển thị. Nội dung chưa phải thông cáo chính thức phát hành từ Công ty Cổ phần Công nghệ Thẻ Nacencomm.
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-slate max-w-none text-sm sm:text-base leading-relaxed space-y-5 text-foreground">
            <p>
              Trong bối cảnh đẩy mạnh chuyển đổi số quốc gia và hoàn thiện hành lang pháp lý về giao dịch điện tử theo Nghị định 130/2018/NĐ-CP, việc ứng dụng chữ ký số và giải pháp an ninh mật mã đã trở thành yêu cầu sống còn đối với mọi tổ chức, doanh nghiệp.
            </p>
            <h2 className="text-xl font-bold text-foreground pt-4">1. Những nguyên tắc an toàn trọng yếu</h2>
            <p>
              Đối với chữ ký số USB Token phần cứng, doanh nghiệp cần bảo vệ nghiêm ngặt mã PIN truy cập thiết bị, tuyệt đối không chia sẻ mã PIN qua các kênh chat công cộng và rút thiết bị khỏi máy tính sau khi hoàn tất phiên làm việc.
            </p>
            <p>
              Đối với giải pháp Chữ ký số từ xa (Remote Signing), người dùng kích hoạt xác thực hai yếu tố kết hợp sinh trắc học (vân tay hoặc nhận diện khuôn mặt FaceID) nhằm đảm bảo tuân thủ tiêu chuẩn Sole Control Assurance Level 2 (SCAL2) của Châu Âu.
            </p>
            <h2 className="text-xl font-bold text-foreground pt-4">2. Khuyến nghị từ Chuyên gia Nacencomm CA2</h2>
            <p>
              Đội ngũ an toàn thông tin Nacencomm khuyến nghị các tổ chức định kỳ kiểm tra thời hạn hiệu lực của chứng thư số công cộng qua cổng tra cứu trực tuyến tại địa chỉ <code>/support</code> để chủ động gia hạn, tránh làm gián đoạn việc phát hành hóa đơn điện tử và nộp tờ khai thuế.
            </p>
          </div>

          {/* Tags & Back link */}
          <footer className="pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs">
              <Tag className="h-3.5 w-3.5 text-muted-foreground" />
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((t, i) => (
                  <span key={i} className="px-2.5 py-0.5 rounded bg-surface text-muted-foreground border border-border">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/news-list"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Quay lại danh sách bài viết</span>
            </Link>
          </footer>
        </article>
      </main>

      <Footer />
    </div>
  );
}
