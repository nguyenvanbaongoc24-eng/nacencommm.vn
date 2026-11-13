import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PricingTable } from "@/components/product/PricingTable";
import { PrimaryCtaPair } from "@/components/cta/PrimaryCtaPair";
import { ProductFaqAccordion } from "@/components/product/ProductFaqAccordion";
import { OfficialAssetSlot } from "@/components/ui/OfficialAssetSlot";
import { ShieldCheck, CheckCircle2, ChevronRight } from "lucide-react";
import productsData from "@/data/mock/products.json";
import { Product } from "@/types/content";

const products: Product[] = productsData as Product[];

// Generate Static Params for SSG / SEO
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

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nacencomm.vn";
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
  };
}

export default async function ProductDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ emptyPlans?: string }>;
}) {
  const { slug } = await params;
  const sParams = await searchParams;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const effectivePlans = sParams?.emptyPlans === "1" ? [] : product.pricingPlans;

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

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight break-words">
                  {product.name}
                </h1>

                {product.tagline && (
                  <p className="text-base sm:text-lg text-primary font-medium leading-relaxed">
                    {product.tagline}
                  </p>
                )}

                {product.description && (
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                )}

                <div className="pt-2">
                  <PrimaryCtaPair
                    productSlug={product.slug}
                    quoteLabel="Xem báo giá"
                    consultLabel="Nhận tư vấn"
                  />
                </div>
              </div>

              {/* Product Feature Highlights & Hardware/App Asset Slot */}
              {Array.isArray(product.highlights) && product.highlights.length > 0 && (
                <div className="lg:col-span-5 space-y-4">
                  {/* Official Product Asset or Slot for Missing Assets (e.g. HSM) */}
                  {product.slug === "chu-ky-so-usb-token" ? (
                    <div className="rounded-2xl border border-border bg-white p-5 shadow-md space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary-50 px-2.5 py-1 rounded-full border border-primary/20">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Thiết bị CA2 USB Token chính thức</span>
                        </span>
                        <span className="text-[11px] font-mono text-muted-foreground">
                          Phần cứng CA2
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3 items-center bg-surface/60 rounded-xl p-4 border border-border/60">
                        <div className="flex flex-col items-center justify-center">
                          <Image
                            src="/images/official/ca2-usb-token.webp"
                            alt="Thiết bị phần cứng USB Token CA2 vỏ đen chính thức của Nacencomm"
                            width={500}
                            height={500}
                            priority
                            sizes="(max-width: 768px) 160px, 220px"
                            className="h-36 sm:h-40 w-auto object-contain"
                          />
                        </div>
                        <div className="flex flex-col items-center justify-center">
                          <Image
                            src="/images/official/ca2-token-box-group.webp"
                            alt="Bộ hộp sản phẩm và thiết bị USB Token chữ ký số công cộng CA2"
                            width={800}
                            height={640}
                            sizes="(max-width: 768px) 160px, 240px"
                            className="h-36 sm:h-40 w-auto object-contain rounded-lg"
                          />
                        </div>
                      </div>
                    </div>
                  ) : product.slug === "chu-ky-so-tu-xa" ? (
                    <div className="rounded-2xl border border-border bg-white p-5 shadow-md space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary-50 px-2.5 py-1 rounded-full border border-primary/20">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Giao diện ứng dụng CA2 Remote Signing</span>
                        </span>
                        <span className="text-[11px] font-mono text-muted-foreground">
                          Dữ liệu mẫu đã ẩn ID
                        </span>
                      </div>
                      <div className="flex justify-center bg-surface/60 rounded-xl py-4 px-6 border border-border/60">
                        <div className="w-[200px] sm:w-[220px] rounded-[28px] border-4 border-slate-800 bg-slate-900 p-1 shadow-xl">
                          <div className="rounded-[22px] overflow-hidden bg-white border border-border/60 aspect-[400/680]">
                            <Image
                              src="/images/official/ca2-remote-signing-screen.webp"
                              alt="Màn hình ứng dụng CA2 Remote Signing trên điện thoại: đăng nhập bằng mã PIN hoặc Face ID"
                              width={400}
                              height={867}
                              priority
                              sizes="(max-width: 768px) 200px, 220px"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <OfficialAssetSlot
                      title={
                        product.slug.includes("hsm")
                          ? "Ảnh chụp thực tế máy chủ bảo mật phần cứng HSM Server"
                          : `Ảnh chụp màn hình / giao diện thực tế ${product.name}`
                      }
                      category={product.slug.includes("hsm") ? "hardware" : "product"}
                      aspectRatio="16/9"
                      recommendedSize="1200 x 800 px"
                      description={
                        product.slug.includes("hsm")
                          ? "Ảnh chụp thực tế thiết bị HSM tại trung tâm dữ liệu Nacencomm"
                          : "Ảnh chụp màn hình sản phẩm chính thức từ phòng thương hiệu Nacencomm"
                      }
                    />
                  )}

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

                    {Array.isArray(product.targetAudience) && product.targetAudience.length > 0 && (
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
              )}
            </div>
          </div>
        </section>

        {/* Pricing Plan Table Section */}
        <PricingTable
          plans={effectivePlans}
          productName={product.name}
          productSlug={product.slug}
        />

        {/* Product FAQs Section using accessible accordion */}
        <ProductFaqAccordion
          faq={product.faq}
          productShortName={product.shortName}
          productSlug={product.slug}
        />
      </main>

      <Footer />
    </div>
  );
}
