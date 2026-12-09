import { Suspense } from "react";
import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { TrustBanner } from "@/components/home/TrustBanner";
import { TrustEcosystemSection } from "@/components/trust/TrustEcosystemSection";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { getPartners, getAwards } from "@/lib/content";

// Structured typed mock data
import homepageData from "@/data/mock/homepage.json";
import postsData from "@/data/mock/posts.json";

// Below-the-fold components loaded dynamically for minimal first-load JS
const SigningMomentSection = dynamic(
  () => import("@/components/home/SigningMomentSection").then((m) => m.SigningMomentSection),
  {
    loading: () => <div className="min-h-[420px] bg-paper" />,
  }
);

const SolutionGroups = dynamic(
  () => import("@/components/home/SolutionGroups").then((m) => m.SolutionGroups),
  {
    loading: () => <div className="min-h-[500px] bg-white" />,
  }
);

const ProductCarousel = dynamic(
  () => import("@/components/home/ProductCarousel").then((m) => m.ProductCarousel),
  {
    loading: () => <div className="min-h-[400px] bg-paper" />,
  }
);

const ComparisonSection = dynamic(
  () => import("@/components/home/ComparisonSection").then((m) => m.ComparisonSection),
  {
    loading: () => <div className="min-h-[500px] bg-white" />,
  }
);

const RegistrationSteps = dynamic(
  () => import("@/components/home/RegistrationSteps").then((m) => m.RegistrationSteps),
  {
    loading: () => <div className="min-h-[400px] bg-paper" />,
  }
);

const TrustBadges = dynamic(
  () => import("@/components/home/TrustBadges").then((m) => m.TrustBadges),
  {
    loading: () => <div className="min-h-[300px] bg-white" />,
  }
);

const CustomerStats = dynamic(
  () => import("@/components/home/CustomerStats").then((m) => m.CustomerStats),
  {
    loading: () => <div className="min-h-[350px] bg-paper" />,
  }
);

const PublicPricing = dynamic(
  () => import("@/components/home/PublicPricing").then((m) => m.PublicPricing),
  {
    loading: () => <div className="min-h-[450px] bg-white" />,
  }
);

const CustomerStories = dynamic(
  () => import("@/components/home/CustomerStories").then((m) => m.CustomerStories),
  {
    loading: () => <div className="min-h-[400px] bg-paper" />,
  }
);

const FaqSection = dynamic(
  () => import("@/components/home/FaqSection").then((m) => m.FaqSection),
  {
    loading: () => <div className="min-h-[400px] bg-white" />,
  }
);

const NewsCarousel = dynamic(
  () => import("@/components/home/NewsCarousel").then((m) => m.NewsCarousel),
  {
    loading: () => <div className="min-h-[400px] bg-paper" />,
  }
);

const ClosingCta = dynamic(
  () => import("@/components/home/ClosingCta").then((m) => m.ClosingCta),
  {
    loading: () => <div className="min-h-[400px] bg-navy" />,
  }
);

export default async function Home() {
  const [allPartners, awards] = await Promise.all([
    getPartners(),
    getAwards(),
  ]);

  const customers = allPartners.filter((p) => p.id.startsWith("customer"));
  const partners = allPartners.filter((p) => p.id.startsWith("partner"));

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Global Navigation Header with Transparent SVG Logo */}
      <Header />

      <main className="flex-1">
        {/* 1. Hero Carousel: 4 slides, pure CSS progress, zero 60fps React re-renders */}
        <Suspense fallback={<div className="min-h-[560px] lg:min-h-[600px] bg-[#0A1B3D]" />}>
          <HeroCarousel />
        </Suspense>

        {/* 1b. Demo "Khoảnh khắc ký": Standalone section, max height <= 100svh - header */}
        <SigningMomentSection />

        {/* 1c. Dải tin cậy: 280.000+ khách hàng, Hanel, 4 chứng nhận quốc tế */}
        <TrustBanner />

        {/* 2. Giải pháp theo vai trò */}
        <SolutionGroups data={homepageData.solutionGroups} />

        {/* 2b. Carousel sản phẩm */}
        <ProductCarousel />

        {/* 3. Bảng so sánh 3 loại chữ ký số */}
        <ComparisonSection data={homepageData.comparison} />

        {/* 4. Quy trình đăng ký 3 bước */}
        <RegistrationSteps data={homepageData.registrationSteps} />

        {/* 5. Khối pháp lý */}
        <TrustBadges data={homepageData.trustBadges} />

        {/* 6. Quy mô năng lực */}
        <CustomerStats data={homepageData.customerStats} />

        {/* 6b. Hệ sinh thái Khách hàng, Đối tác & Giải thưởng */}
        <SectionErrorBoundary name="TrustEcosystemSection">
          <TrustEcosystemSection
            customers={customers}
            partners={partners}
            awards={awards}
          />
        </SectionErrorBoundary>

        {/* 7. Bảng giá công khai */}
        <PublicPricing />

        {/* 8. Câu chuyện khách hàng tiêu biểu B2B */}
        <CustomerStories data={homepageData.customerStories} />

        {/* 9. FAQ: Câu hỏi thường gặp */}
        <FaqSection />

        {/* 10. Cẩm nang & Tin tức */}
        <SectionErrorBoundary name="NewsCarousel">
          <NewsCarousel items={postsData} />
        </SectionErrorBoundary>

        {/* 11. Form tư vấn cuối trang */}
        <ClosingCta data={homepageData.closingCta} />
      </main>

      {/* Global Corporate Footer */}
      <Footer />
    </div>
  );
}
