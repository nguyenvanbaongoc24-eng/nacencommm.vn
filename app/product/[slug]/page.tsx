import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PricingTable } from "@/components/product/PricingTable";
import { buttonVariants } from "@/components/ui/button";
import {
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  HelpCircle,
  Building2,
  Handshake,
  Cpu,
  Layers,
} from "lucide-react";
import productsData from "@/data/mock/products.json";
import { Product } from "@/types/content";

const products: Product[] = productsData as Product[];

// Generate Static Params for SSG / SEO for all 12 products
export async function generateStaticParams() {
  return products.map((p) => ({
    slug: p.slug,
  }));
}

// Generate Dynamic Metadata with canonical, og, title, description
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Không tìm thấy sản phẩm",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nacencommmvn.vercel.app";
  const canonicalUrl = `${siteUrl}/product/${product.slug}`;

  return {
    title: product.metaTitle || `${product.name} — Nacencomm CA2`,
    description: product.metaDescription || product.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: product.metaTitle || `${product.name} — Nacencomm CA2`,
      description: product.metaDescription || product.description,
      url: canonicalUrl,
      siteName: "Nacencomm CA2",
      type: "website",
      locale: "vi_VN",
      images: [
        {
          url: product.image || "/brand/og-default.png",
          width: 1200,
          height: 630,
          alt: `${product.name} — Nacencomm CA2`,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const isOwn = product.kind !== "partner";
  const kindLabel = isOwn
    ? "Sản phẩm Nacencomm"
    : product.partnerName
    ? `Phân phối ${product.partnerName}`
    : "Giải pháp đối tác";

  // Related products from the same category
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb Navigation */}
        <div className="border-b border-border/80 bg-surface/40 py-3">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-primary transition-colors">
                Trang chủ
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <Link href="/#products" className="hover:text-primary transition-colors">
                Sản phẩm
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span className="font-semibold text-foreground truncate max-w-[240px]">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Product Hero Banner Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-surface/80 py-12 sm:py-16 lg:py-20 border-b border-border/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column: Title, Badges, Tagline, CTAs */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2">
                  {/* Distinct Kind Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-border shadow-2xs text-xs font-semibold">
                    {isOwn ? (
                      <Building2 className="h-3.5 w-3.5 text-primary" />
                    ) : (
                      <Handshake className="h-3.5 w-3.5 text-amber-600" />
                    )}
                    <span className={isOwn ? "text-primary" : "text-amber-800"}>
                      {kindLabel}
                    </span>
                  </div>

                  {/* Standards Badge */}
                  {product.badge && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold tracking-wide border border-primary/20">
                      <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                      <span>{product.badge}</span>
                    </div>
                  )}

                  {product.categoryName && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium text-slate-500 bg-slate-100 border border-slate-200">
                      {product.categoryName}
                    </span>
                  )}
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
                  {product.name}
                </h1>

                <p className="text-base sm:text-lg text-primary font-medium leading-relaxed">
                  {product.tagline}
                </p>

                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {product.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                  <Link
                    href={`/quote?product=${product.slug}`}
                    className={buttonVariants({
                      size: "lg",
                      className:
                        "bg-primary hover:bg-primary-hover text-white text-base font-semibold px-6 py-3 rounded-lg shadow-sm inline-flex items-center justify-center gap-2",
                    })}
                  >
                    <span>Nhận báo giá giải pháp này</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="#pricing"
                    className={buttonVariants({
                      variant: "outline",
                      size: "lg",
                      className:
                        "border-input hover:bg-surface text-foreground text-base font-medium px-6 py-3 rounded-lg justify-center",
                    })}
                  >
                    Xem bảng gói dịch vụ
                  </Link>
                </div>
              </div>

              {/* Right Column: Official Product Image Showcase Frame (16:10 aspect ratio) */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] w-full bg-gradient-to-b from-slate-50 via-slate-100/50 to-white rounded-2xl border border-slate-200/90 shadow-md p-6 flex items-center justify-center overflow-hidden">
                  {product.image ? (
                    <div className="relative h-[80%] w-full flex items-center justify-center">
                      <Image
                        src={product.image}
                        alt={product.imageAlt || product.name}
                        fill
                        className="object-contain drop-shadow-md"
                        priority
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <Layers className="h-16 w-16 mb-2" />
                      <span className="text-xs">{product.name}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Highlights & Specifications Section */}
        <section className="py-12 sm:py-16 bg-white border-b border-border/70">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Features List */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-wider mb-1">
                    Năng lực & Lợi thế
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                    Tính năng nổi bật của {product.shortName || product.name}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.highlights.map((h, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 flex items-start gap-3"
                    >
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-foreground leading-relaxed">
                        {h}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Target Audience */}
                {product.targetAudience && product.targetAudience.length > 0 && (
                  <div className="pt-4 border-t border-slate-100">
                    <div className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                      Đối tượng sử dụng phù hợp:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.targetAudience.map((aud, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-lg bg-surface text-foreground text-xs font-medium border border-border"
                        >
                          {aud}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Technical Specifications Box */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4">
                  <div className="flex items-center gap-2 pb-3 border-b border-border">
                    <Cpu className="h-5 w-5 text-primary" />
                    <h3 className="text-base font-bold text-foreground">
                      Thông số kỹ thuật & Tiêu chuẩn
                    </h3>
                  </div>

                  {product.technicalSpecs ? (
                    <dl className="space-y-3 text-xs sm:text-sm">
                      {product.technicalSpecs.encryption && (
                        <div>
                          <dt className="text-muted-foreground text-xs font-medium">Chuẩn mã hóa:</dt>
                          <dd className="font-semibold text-foreground mt-0.5">
                            {product.technicalSpecs.encryption}
                          </dd>
                        </div>
                      )}
                      {product.technicalSpecs.compliance && product.technicalSpecs.compliance.length > 0 && (
                        <div>
                          <dt className="text-muted-foreground text-xs font-medium">Quy chuẩn tuân thủ:</dt>
                          <dd className="font-medium text-foreground mt-0.5">
                            {product.technicalSpecs.compliance.join(", ")}
                          </dd>
                        </div>
                      )}
                      {product.technicalSpecs.supportedDevices && product.technicalSpecs.supportedDevices.length > 0 && (
                        <div>
                          <dt className="text-muted-foreground text-xs font-medium">Môi trường / Thiết bị:</dt>
                          <dd className="font-medium text-foreground mt-0.5">
                            {product.technicalSpecs.supportedDevices.join(", ")}
                          </dd>
                        </div>
                      )}
                      {product.technicalSpecs.hardwareSecurity && (
                        <div>
                          <dt className="text-muted-foreground text-xs font-medium">An toàn phần cứng / Hệ thống:</dt>
                          <dd className="font-medium text-foreground mt-0.5">
                            {product.technicalSpecs.hardwareSecurity}
                          </dd>
                        </div>
                      )}
                    </dl>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      Giải pháp sẵn sàng triển khai trên hạ tầng điện toán đám mây và máy chủ tiêu chuẩn.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Plan Table Section */}
        {product.pricingPlans && product.pricingPlans.length > 0 && (
          <PricingTable
            plans={product.pricingPlans}
            productName={product.name}
            productSlug={product.slug}
          />
        )}

        {/* Related Products Section (Same Category) */}
        {relatedProducts.length > 0 && (
          <section className="py-12 sm:py-16 bg-surface/50 border-b border-border/70">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-wider mb-1">
                    Hệ sinh thái liên kết
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                    Giải pháp cùng danh mục
                  </h2>
                </div>
                <Link
                  href="/#products"
                  className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                >
                  <span>Xem tất cả</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProducts.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/product/${rel.slug}`}
                    className="group bg-white rounded-xl border border-border hover:border-primary/50 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      {rel.image && (
                        <div className="relative aspect-[16/10] w-full bg-slate-50 rounded-lg overflow-hidden mb-4 p-3 flex items-center justify-center">
                          <Image
                            src={rel.image}
                            alt={rel.name}
                            fill
                            className="object-contain group-hover:scale-[1.03] transition-transform"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                        </div>
                      )}
                      <h3 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                        {rel.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                        {rel.tagline}
                      </p>
                    </div>

                    <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-primary">
                      <span>Xem chi tiết</span>
                      <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Product FAQs Section */}
        {product.faq && product.faq.length > 0 && (
          <section className="py-12 sm:py-16 bg-white">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>Hỗ trợ thắc mắc</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                  Câu hỏi thường gặp về {product.shortName || product.name}
                </h2>
              </div>

              <div className="space-y-4">
                {product.faq.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-border bg-surface/40 p-5 space-y-2"
                  >
                    <h3 className="text-base font-bold text-foreground">
                      {item.question}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
