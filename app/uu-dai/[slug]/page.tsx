import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ShieldCheck,
  Zap,
  Headphones,
  CheckCircle2,
  ChevronRight,
  ArrowRight,
  ChevronDown,
  AlertCircle,
  FileCheck2,
  Lock,
  PhoneCall
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import campaignsData from "@/data/mock/campaigns.json";
import { CampaignConsultForm } from "@/components/campaign/CampaignConsultForm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return campaignsData.map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const campaign = campaignsData.find((c) => c.slug === slug);

  if (!campaign) {
    return {
      title: "Chương trình ưu đãi không tồn tại | Nacencomm CA2",
    };
  }

  return {
    title: `${campaign.title} | Nacencomm CA2`,
    description: campaign.subtitle,
    robots: {
      index: false, // Chiến dịch mẫu nên không index
      follow: false,
    },
  };
}

export default async function CampaignPage({ params }: PageProps) {
  const { slug } = await params;
  const campaign = campaignsData.find((c) => c.slug === slug);

  if (!campaign) {
    notFound();
  }

  const getBenefitIcon = (iconName: string) => {
    switch (iconName) {
      case "shield":
        return <ShieldCheck className="h-6 w-6 text-primary" aria-hidden="true" />;
      case "zap":
        return <Zap className="h-6 w-6 text-primary" aria-hidden="true" />;
      case "headphones":
        return <Headphones className="h-6 w-6 text-primary" aria-hidden="true" />;
      default:
        return <CheckCircle2 className="h-6 w-6 text-primary" aria-hidden="true" />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Global Navigation Header (includes announcement banner) */}
      <Header />

      <main className="flex-1 pb-16 sm:pb-0">
        {/* Breadcrumb Navigation */}
        <div className="border-b border-border/80 bg-surface/50 py-3">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-primary transition-colors">
                Trang chủ
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span>Chương trình</span>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span className="font-semibold text-foreground truncate max-w-[280px]">
                {campaign.title}
              </span>
            </nav>
          </div>
        </div>

        {/* 1. BannerTemplate Hero: HTML Overlay on Text-Free Background Image + Floating Cards */}
        <section className="relative overflow-hidden bg-navy text-white py-16 sm:py-24 lg:py-28">
          {/* Text-Free Background Image for tablet/desktop */}
          <div className="absolute inset-0 pointer-events-none opacity-25 overflow-hidden hidden sm:block" aria-hidden="true">
            <picture>
              <source media="(max-width: 1023px)" srcSet="/images/backgrounds/tech-wave-bg-768.webp" type="image/webp" />
              <img
                src={campaign.heroBg}
                alt=""
                width={1440}
                height={810}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center mix-blend-screen"
              />
            </picture>
            <div className="absolute inset-0 bg-navy/70 pointer-events-none" aria-hidden="true" />
          </div>

          {/* Ambient Glow */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
            {campaign.isSample && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 text-xs font-semibold border border-amber-500/30">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{campaign.badge}</span>
              </div>
            )}

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.2] max-w-4xl mx-auto [text-wrap:pretty]">
              {campaign.title}
            </h1>

            <p className="text-base sm:text-lg text-navy-muted max-w-2xl mx-auto leading-relaxed [text-wrap:pretty]">
              {campaign.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
              <a
                href={campaign.primaryCta.href}
                className="rounded-lg bg-primary hover:bg-primary-hover text-white text-base font-semibold px-6 py-3.5 shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
              >
                <span>{campaign.primaryCta.text}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href={campaign.secondaryCta.href}
                className="rounded-lg border border-white/20 hover:bg-white/10 text-white text-base font-medium px-6 py-3.5 backdrop-blur-xs transition-colors inline-flex items-center justify-center"
              >
                {campaign.secondaryCta.text}
              </Link>
            </div>

            {/* 3 Floating Glassmorphism Cards: Verified Feature Pillars */}
            <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-3xl mx-auto text-left">
              <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 backdrop-blur-md p-3.5 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/30 text-white">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">Chứng thư số hợp lệ</p>
                  <p className="text-[11px] text-white/70 truncate">Xác thực danh tính điện tử</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 backdrop-blur-md p-3.5 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/30 text-emerald-200">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">CA2 Remote Signing</p>
                  <p className="text-[11px] text-white/70 truncate">Ký số an toàn không Token</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 backdrop-blur-md p-3.5 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light/30 text-cyan-200">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">An toàn mật mã</p>
                  <p className="text-[11px] text-white/70 truncate">Chống giả mạo chứng từ</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Three Key Benefits (Icon + Verified Value Proposition) */}
        <section className="py-16 sm:py-20 bg-surface border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                GIÁ TRỊ CỐT LÕI
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Lợi ích khi tham gia giải pháp cùng Nacencomm
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {campaign.benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-border bg-card p-6 shadow-xs space-y-4 hover:border-primary/40 transition-colors"
                >
                  <div className="h-12 w-12 rounded-xl bg-primary-50 border border-primary/10 flex items-center justify-center">
                    {getBenefitIcon(benefit.icon)}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Related Products Section (Cards + Verified Photos to Eliminate Whitespace) */}
        <section className="py-16 sm:py-20 bg-background border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                SẢN PHẨM TRỌNG TÂM
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Hệ sinh thái chữ ký số CA2 ứng dụng trong chương trình
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {campaign.relatedProducts.map((prod) => (
                <div
                  key={prod.slug}
                  className="group rounded-2xl border border-border bg-card p-6 shadow-xs flex flex-col justify-between space-y-4 hover:border-primary/40 hover:shadow-md transition-all"
                >
                  <div className="space-y-4">
                    {prod.imageSrc && (
                      <div className="relative aspect-16/9 w-full rounded-xl overflow-hidden bg-surface-raised border border-border/50">
                        <Image
                          src={prod.imageSrc}
                          alt={prod.name}
                          width={768}
                          height={432}
                          className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="space-y-2">
                      <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-50 text-primary border border-primary/20">
                        {prod.badge}
                      </span>
                      <h3 className="text-xl font-bold text-foreground">
                        {prod.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {prod.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/60">
                    <Link
                      href={prod.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
                    >
                      <span>Xem chi tiết tính năng</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Consultation Form with Privacy Consent & Side Info Checklist */}
        <section id="dang-ky-tu-van" className="py-16 sm:py-20 bg-surface border-b border-border scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Context & Direct Contact */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    ĐĂNG KÝ TRỰC TUYẾN
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground leading-snug">
                    Nhận tư vấn giải pháp chữ ký số phù hợp nhất
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Điền thông tin cơ bản để đội ngũ chuyên viên Nacencomm liên hệ trao đổi phương án kỹ thuật và hỗ trợ thủ tục cấp phát chứng thư số nhanh chóng.
                  </p>
                </div>

                <div className="space-y-3.5 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-foreground">
                      <strong className="font-semibold">Tư vấn đúng nhu cầu:</strong> Chọn giải pháp Token phần cứng hoặc Ký số từ xa theo mô hình vận hành của đơn vị.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-foreground">
                      <strong className="font-semibold">Hồ sơ pháp lý chuẩn mực:</strong> Hướng dẫn thẩm định theo đúng quy chuẩn CA công cộng.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-foreground">
                      <strong className="font-semibold">Hỗ trợ kỹ thuật kịp thời:</strong> Trợ giúp cài đặt, kiểm tra môi trường ký và tích hợp phần mềm.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-primary/20 bg-primary-50/60 p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
                    <PhoneCall className="h-4 w-4" />
                    <span>Hỗ trợ tư vấn trực tiếp</span>
                  </div>
                  <p className="text-base font-bold text-foreground">
                    Hotline: <a href="tel:1900545407" className="text-primary hover:underline">1900 54 54 07</a>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Thời gian làm việc: Giờ hành chính (Thứ 2 – Thứ 6)
                  </p>
                </div>
              </div>

              {/* Right Column: Form */}
              <div className="lg:col-span-7">
                <CampaignConsultForm />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Campaign FAQ Block */}
        <section className="py-16 sm:py-20 bg-background">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                HỎI ĐÁP CHƯƠNG TRÌNH
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Câu hỏi thường gặp
              </h2>
            </div>

            <div className="space-y-3">
              {campaign.faq.map((item, idx) => (
                <details
                  key={idx}
                  className="group rounded-xl border border-border bg-card p-5 shadow-xs transition-colors open:border-primary/40 open:shadow-sm"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-foreground select-none list-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary rounded-md">
                    <span className="text-sm sm:text-base leading-snug">{item.question}</span>
                    <span className="shrink-0 rounded-full p-1 text-muted-foreground transition-transform duration-200 group-open:rotate-180 group-open:text-primary">
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </summary>
                  <div
                    className="pt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/60 mt-3"
                    role="region"
                    aria-label={`Câu trả lời cho: ${item.question}`}
                  >
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Global Corporate Footer */}
      <Footer />
    </div>
  );
}
