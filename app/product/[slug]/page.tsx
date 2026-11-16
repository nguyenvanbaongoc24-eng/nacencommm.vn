import { notFound } from "next/navigation";
import { connection } from "next/server";
import { draftMode } from "next/headers";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PricingTable } from "@/components/product/PricingTable";
import { buttonVariants } from "@/components/ui/button";
import { ShieldCheck, CheckCircle2, ChevronRight, ArrowRight, HelpCircle } from "lucide-react";
import { getProductBySlug, getProductStaticParams, isStrapiContentSource } from "@/lib/content";
import { getPublicSiteUrl } from "@/lib/env";

// Strapi pricing validity is checked at request time; Next 16 Cache Components
// requires explicit blocking for this server-only dynamic boundary.
export const instant = false;

// Generate Static Params for SSG / SEO
export async function generateStaticParams() {
  return getProductStaticParams();
}

// Generate Dynamic Metadata with canonical, og, title, description
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const isStrapi = isStrapiContentSource();
  if (isStrapi) await connection();
  const preview = isStrapi ? await draftMode() : { isEnabled: false };
  const product = await getProductBySlug(slug, { status: preview.isEnabled ? "draft" : "published" });

  if (!product) {
    return {
      title: "Không tìm thấy sản phẩm",
    };
  }

  const siteUrl = getPublicSiteUrl();
  const canonicalUrl = `${siteUrl}/product/${product.slug}`;

  return {
    title: product.metaTitle,
    description: product.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: product.metaTitle,
      description: product.metaDescription,
      url: canonicalUrl,
      siteName: "Nacencomm CA2",
      type: "website",
      locale: "vi_VN",
      images: [
        {
          url: "/brand/og-default.png",
          width: 1200,
          height: 630,
          alt: `${product.name} — Nacencomm CA2`,
        },
      ],
    },
    robots: preview.isEnabled ? { index: false, follow: false } : undefined,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const isStrapi = isStrapiContentSource();
  if (isStrapi) await connection();
  const preview = isStrapi ? await draftMode() : { isEnabled: false };
  const product = await getProductBySlug(slug, { status: preview.isEnabled ? "draft" : "published" });

  if (!product) {
    notFound();
  }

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
              <Link href="/#solutions" className="hover:text-primary transition-colors">
                Sản phẩm
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span className="font-semibold text-foreground truncate max-w-[240px]">
                {product.name}
              </span>
            </nav>
          </div>
        </div>

        {/* Product Hero Section (Strictly single H1 tag) */}
        <section className="relative overflow-hidden bg-gradient-to-b from-white to-surface/60 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                {product.badge && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold tracking-wide border border-primary/20">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    <span>{product.badge}</span>
                  </div>
                )}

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
                      className: "bg-primary hover:bg-primary-hover text-white text-base font-semibold px-6 py-3 rounded-lg shadow-sm inline-flex items-center gap-2",
                    })}
                  >
                    <span>Yêu cầu báo giá</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="#pricing"
                    className={buttonVariants({
                      variant: "outline",
                      size: "lg",
                      className: "border-input hover:bg-surface text-foreground text-base font-medium px-6 py-3 rounded-lg",
                    })}
                  >
                    Xem bảng gói dịch vụ
                  </Link>
                </div>
              </div>

              {/* Product Feature Highlights Box */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-border bg-card p-6 shadow-md space-y-5">
                  <h2 className="text-base font-bold text-foreground pb-2 border-b border-border/80">
                    Tính năng & Năng lực Nổi bật
                  </h2>

                  <ul className="space-y-3.5 text-xs sm:text-sm">
                    {product.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        <span className="text-foreground leading-snug">{h}</span>
                      </li>
                    ))}
                  </ul>

                  {product.targetAudience && product.targetAudience.length > 0 && (
                    <div className="pt-3 border-t border-border/80">
                      <div className="text-xs text-muted-foreground mb-2 font-medium">Đối tượng phù hợp:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.targetAudience.map((aud, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-md bg-surface text-foreground text-xs font-medium border border-border"
                          >
                            {aud}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Plan Table Section */}
        <PricingTable
          plans={product.pricingPlans}
          productName={product.name}
          productSlug={product.slug}
        />

        {/* Product FAQs Section */}
        {product.faq && product.faq.length > 0 && (
          <section className="py-12 sm:py-16 bg-white">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>HỖ TRỢ THẮC MẮC</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                  Câu hỏi thường gặp về {product.shortName}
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
