import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { buttonVariants } from "@/components/ui/button";
import { ShieldCheck, ChevronRight, CheckCircle2, ArrowRight } from "lucide-react";
import solutionsData from "@/data/mock/solutions.json";
import productsData from "@/data/mock/products.json";
import { Solution } from "@/types/content";

const solutions: Solution[] = solutionsData as Solution[];

export async function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sol = solutions.find((s) => s.slug === slug);
  if (!sol) return { title: "Không tìm thấy giải pháp" };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nacencomm.vn";
  const canonicalUrl = `${siteUrl}/solution/${sol.slug}`;

  return {
    title: `${sol.title} | Giải pháp Nacencomm CA2`,
    description: sol.summary,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${sol.title} | Giải pháp Nacencomm CA2`,
      description: sol.summary,
      url: canonicalUrl,
      siteName: "Nacencomm CA2",
      type: "website",
      locale: "vi_VN",
      images: [
        {
          url: "/brand/og-default.png",
          width: 1200,
          height: 630,
          alt: `${sol.title} — Nacencomm CA2`,
        },
      ],
    },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = solutions.find((s) => s.slug === slug);
  if (!sol) notFound();

  const recommendedProds = productsData.filter((p) =>
    sol.recommendedProductSlugs.includes(p.slug)
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb */}
        <div className="border-b border-border/80 bg-surface/40 py-3">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-primary transition-colors">
                Trang chủ
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <Link href="/solution" className="hover:text-primary transition-colors">
                Giải pháp
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span className="font-semibold text-foreground truncate max-w-[240px]">
                {sol.title}
              </span>
            </nav>
          </div>
        </div>

        {/* Hero */}
        <section className="bg-gradient-to-b from-white to-surface py-12 sm:py-16 border-b border-border">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <ShieldCheck className="h-4 w-4" />
              <span>GIẢI PHÁP THEO MÔ HÌNH DOANH NGHIỆP</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight break-words">
              {sol.title}
            </h1>

            {sol.subtitle && (
              <p className="text-base sm:text-lg text-primary font-medium">
                {sol.subtitle}
              </p>
            )}

            {sol.summary && (
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                {sol.summary}
              </p>
            )}

            <div className="pt-2 flex justify-center gap-3">
              <Link
                href={`/quote?solution=${sol.slug}`}
                className={buttonVariants({
                  size: "lg",
                  className: "bg-primary hover:bg-primary-hover text-white font-semibold px-6 py-2.5 rounded-lg inline-flex items-center gap-2",
                })}
              >
                <span>Nhận báo giá giải pháp này</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Challenges & Benefits */}
        {((Array.isArray(sol.challenges) && sol.challenges.length > 0) ||
          (Array.isArray(sol.solutionBenefits) && sol.solutionBenefits.length > 0) ||
          recommendedProds.length > 0) && (
          <section className="py-16 bg-white">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {Array.isArray(sol.challenges) && sol.challenges.length > 0 && (
                  <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-6 sm:p-8 space-y-4">
                    <h2 className="text-lg font-bold text-destructive">Thách thức Thường gặp</h2>
                    <ul className="space-y-3 text-sm text-foreground">
                      {sol.challenges.map((c, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-bold text-destructive mt-0.5">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {Array.isArray(sol.solutionBenefits) && sol.solutionBenefits.length > 0 && (
                  <div className="rounded-2xl border border-success/20 bg-success/5 p-6 sm:p-8 space-y-4">
                    <h2 className="text-lg font-bold text-success">Lợi ích Giải pháp Mang lại</h2>
                    <ul className="space-y-3 text-sm text-foreground">
                      {sol.solutionBenefits.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Recommended Products */}
              {recommendedProds.length > 0 && (
                <div className="space-y-6 pt-6 border-t border-border">
                  <h2 className="text-2xl font-bold text-foreground">Sản phẩm Cốt lõi trong Bộ Giải pháp</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recommendedProds.map((p) => (
                      <div key={p.id} className="rounded-xl border border-border bg-surface/50 p-5 space-y-3 flex flex-col justify-between">
                        <div>
                          <h3 className="text-base font-bold text-foreground">{p.name}</h3>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{p.tagline}</p>
                        </div>
                        <Link
                          href={`/product/${p.slug}`}
                          className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                        >
                          Chi tiết sản phẩm <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
