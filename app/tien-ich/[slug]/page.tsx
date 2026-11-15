import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ArrowLeft, BookOpen, HelpCircle } from "lucide-react";
import { UTILITIES } from "@/data/utilities";
import { SHOW_TOOLS } from "@/lib/company";
import { GrossNetCalculator } from "@/components/tools/GrossNetCalculator";
import { TaxCalendar } from "@/components/tools/TaxCalendar";
import { CertRenewalReminder } from "@/components/tools/CertRenewalReminder";
import { SolutionAdvisor } from "@/components/tools/SolutionAdvisor";
import { QuickLookupHub } from "@/components/tools/QuickLookupHub";
import { HouseholdBusinessTax } from "@/components/tools/HouseholdBusinessTax";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return UTILITIES.map((u) => ({
    slug: u.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = UTILITIES.find((u) => u.slug === slug);

  if (!SHOW_TOOLS || !tool) {
    return {
      title: "Không tìm thấy tiện ích | Nacencomm CA2",
    };
  }

  return {
    title: `${tool.title} | Nacencomm CA2`,
    description: tool.description,
    alternates: {
      canonical: `/tien-ich/${tool.slug}`,
    },
    openGraph: {
      title: `${tool.title} | Nacencomm CA2`,
      description: tool.description,
      url: `/tien-ich/${tool.slug}`,
    },
  };
}

export default async function UtilityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = UTILITIES.find((u) => u.slug === slug);

  if (!SHOW_TOOLS || !tool) {
    notFound();
  }

  // FAQ Schema JSON-LD
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-10 px-4 sm:px-6 lg:px-8">
      {/* FAQ Schema Script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-6xl space-y-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-primary transition-colors">
            Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/tien-ich" className="hover:text-primary transition-colors">
            Tiện ích
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-semibold truncate max-w-xs sm:max-w-md">
            {tool.shortTitle}
          </span>
        </nav>

        {/* Page Title & Tagline */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary">
              Tiện ích Doanh nghiệp 2026
            </span>
            {tool.badge && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-700 border border-amber-500/30">
                {tool.badge}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
            {tool.title}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-3xl">
            {tool.tagline}
          </p>
        </div>

        {/* Interactive Tool Area */}
        <section aria-label="Khu vực công cụ tương tác" className="pt-2">
          {tool.slug === "tinh-luong-gross-net" && <GrossNetCalculator />}
          {tool.slug === "lich-ke-khai-thue-bhxh" && <TaxCalendar />}
          {tool.slug === "nhac-gia-han-chu-ky-so" && <CertRenewalReminder />}
          {tool.slug === "goi-y-giai-phap" && <SolutionAdvisor />}
          {tool.slug === "tra-cuu-nhanh" && <QuickLookupHub />}
          {tool.slug === "tinh-thue-ho-kinh-doanh" && <HouseholdBusinessTax />}
        </section>

        {/* Legal Basis & Formula Section */}
        <section className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-foreground font-bold text-base sm:text-lg">
            <BookOpen className="h-5 w-5 text-primary" />
            <h2>{tool.legalBasis.title}</h2>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {tool.legalBasis.summary}
          </p>

          <div className="p-4 bg-muted/40 rounded-xl space-y-2 text-xs">
            <div className="font-semibold text-foreground">Văn bản quy phạm pháp luật áp dụng:</div>
            <ul className="space-y-1.5 text-muted-foreground">
              {tool.legalBasis.documents.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-primary font-bold shrink-0">✓</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ Section with Accordion */}
        <section className="space-y-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <HelpCircle className="h-4 w-4" />
              <span>Hỏi đáp phổ biến</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Câu hỏi thường gặp về {tool.shortTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tool.faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-2.5"
              >
                <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products Grid */}
        <section className="space-y-5 pt-4 border-t border-border">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Hệ sinh thái Nacencomm liên quan
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-foreground">
              Giải pháp số đồng bộ cho Doanh nghiệp & Kế toán
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {tool.relatedProducts.map((prod) => (
              <Link
                key={prod.slug}
                href={`/product/${prod.slug}`}
                className="p-5 rounded-2xl border border-border hover:border-primary bg-card hover:bg-muted/40 transition-all flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {prod.description}
                  </p>
                </div>
                <div className="text-xs font-semibold text-primary pt-1">
                  Xem chi tiết & báo giá →
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Back Link */}
        <div className="pt-4 flex justify-between items-center text-xs">
          <Link
            href="/tien-ich"
            className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại danh mục Tiện ích</span>
          </Link>
          <Link
            href="/quote"
            className="font-semibold text-primary hover:underline"
          >
            Cần tư vấn giải pháp doanh nghiệp? Gửi yêu cầu ngay →
          </Link>
        </div>
      </div>
    </div>
  );
}
