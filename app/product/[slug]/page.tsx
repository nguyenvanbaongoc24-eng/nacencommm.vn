import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PricingTable } from "@/components/product/PricingTable";
import { PrimaryCtaPair } from "@/components/cta/PrimaryCtaPair";
import { ProductFaqAccordion } from "@/components/product/ProductFaqAccordion";
import { ProductNavSticky } from "@/components/product/ProductNavSticky";
import { MobileStickyCta } from "@/components/product/MobileStickyCta";
import { PlanComparisonTable } from "@/components/product/PlanComparisonTable";
import { TargetAudienceSection } from "@/components/product/TargetAudienceSection";
import { ProductGuideSteps } from "@/components/product/ProductGuideSteps";
import { ProductDocumentList } from "@/components/product/ProductDocumentList";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { OfficialAssetSlot } from "@/components/ui/OfficialAssetSlot";
import { ShieldCheck, CheckCircle2, ChevronRight, Cpu, Layers } from "lucide-react";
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
    <div className="flex min-h-screen flex-col bg-background text-foreground pb-16 sm:pb-0">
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

        {/* 1. Product Hero Section (Strictly single H1 tag, #tong-quan) */}
        <section id="tong-quan" className="scroll-mt-20 relative overflow-hidden bg-gradient-to-b from-white to-surface/60 py-12 sm:py-16">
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

              {/* Product Visual Asset Display */}
              <div className="lg:col-span-5 space-y-4">
                {product.slug === "chu-ky-so-usb-token" ? (
                  <div className="rounded-2xl border border-border bg-white p-5 shadow-md space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary-50 px-2.5 py-1 rounded-full border border-primary/20">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>Thiết bị CA2 USB Token chính thức</span>
                      </span>
                      <span className="text-[11px] font-medium text-muted-foreground">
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
                      <span className="text-[11px] font-medium text-muted-foreground">
                        Minh họa ứng dụng di động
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
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Sub-navigation Bar */}
        <ProductNavSticky productName={product.name} />

        {/* 2. Features & Technical Specs Section (#tinh-nang) */}
        <section id="tinh-nang" className="scroll-mt-20 py-14 sm:py-18 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
                <Layers className="h-3.5 w-3.5" />
                <span>NĂNG LỰC & CÔNG NGHỆ</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
                Tính năng & Năng lực nổi bật của {product.shortName}
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Xây dựng trên nền tảng mật mã khóa công khai PKI, bảo đảm tính xác thực, toàn vẹn và chống chối bỏ
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Feature Highlights Cards */}
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-success" />
                  <span>Năng lực cốt lõi phục vụ doanh nghiệp</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Array.isArray(product.highlights) &&
                    product.highlights.map((highlight, index) => (
                      <div
                        key={index}
                        className="rounded-xl border border-border bg-card p-5 shadow-xs space-y-2 hover:border-primary/40 transition-colors"
                      >
                        <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center text-xs font-bold">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                        <p className="text-xs sm:text-sm text-foreground font-medium leading-relaxed">
                          {highlight}
                        </p>
                      </div>
                    ))}
                </div>
              </div>

              {/* Technical Specifications Box */}
              {product.technicalSpecs && (
                <div className="lg:col-span-5 rounded-2xl border border-border bg-surface/60 p-6 shadow-xs space-y-5">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-border/80">
                    <div className="h-9 w-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-foreground">
                        Thông số kỹ thuật & Pháp lý
                      </h3>
                      <div className="text-xs text-muted-foreground">
                        Tiêu chuẩn mã hóa và tương thích
                      </div>
                    </div>
                  </div>

                  <dl className="space-y-3.5 text-xs sm:text-sm">
                    <div>
                      <dt className="text-xs text-muted-foreground font-medium">Thuật toán mã hóa:</dt>
                      <dd className="font-semibold text-foreground mt-0.5">
                        {product.technicalSpecs.encryption}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs text-muted-foreground font-medium">Hệ điều hành / Thiết bị:</dt>
                      <dd className="font-semibold text-foreground mt-0.5">
                        {product.technicalSpecs.supportedDevices.join(", ")}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs text-muted-foreground font-medium">Căn cứ pháp lý & Chuẩn an toàn:</dt>
                      <dd className="font-semibold text-foreground mt-0.5">
                        {product.technicalSpecs.compliance.join(", ")}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs text-muted-foreground font-medium">Hạ tầng bảo vệ khóa:</dt>
                      <dd className="font-semibold text-foreground mt-0.5">
                        {product.technicalSpecs.hardwareSecurity}
                      </dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 3. Target Audience Section (#phu-hop-voi-ai) */}
        <TargetAudienceSection
          targetAudience={product.targetAudience}
          productName={product.name}
          productSlug={product.slug}
        />

        {/* 4. Pricing Plans Section (#bang-gia) */}
        <PricingTable
          plans={effectivePlans}
          productName={product.name}
          productSlug={product.slug}
        />

        {/* 5. Plan Comparison Table */}
        <PlanComparisonTable
          plans={effectivePlans}
          productName={product.name}
          productSlug={product.slug}
        />

        {/* 6. Product Guide & Steps (#huong-dan) */}
        <ProductGuideSteps
          productName={product.name}
          productSlug={product.slug}
        />

        {/* 7. Product FAQs Section (#faq) */}
        <ProductFaqAccordion
          faq={product.faq}
          productShortName={product.shortName}
          productSlug={product.slug}
        />

        {/* 8. Product Documents & Forms (#tai-lieu) */}
        <ProductDocumentList
          productSlug={product.slug}
          productName={product.name}
        />

        {/* 9. Related Ecosystem Products */}
        <RelatedProducts currentSlug={product.slug} />
      </main>

      {/* 10. Mobile Sticky Conversion CTA Bar */}
      <MobileStickyCta
        productSlug={product.slug}
        productShortName={product.shortName}
      />

      <Footer />
    </div>
  );
}
