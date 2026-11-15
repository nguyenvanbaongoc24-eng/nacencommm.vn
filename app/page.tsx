import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { SigningMomentSection } from "@/components/home/SigningMomentSection";
import { TrustBanner } from "@/components/home/TrustBanner";
import { SolutionGroups } from "@/components/home/SolutionGroups";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { RegistrationSteps } from "@/components/home/RegistrationSteps";
import { TrustBadges } from "@/components/home/TrustBadges";
import { CustomerStats } from "@/components/home/CustomerStats";
import { PublicPricing } from "@/components/home/PublicPricing";
import { CustomerStories } from "@/components/home/CustomerStories";
import { FaqSection } from "@/components/home/FaqSection";
import { NewsCarousel } from "@/components/home/NewsCarousel";
import { ClosingCta } from "@/components/home/ClosingCta";

// Structured typed mock data
import homepageData from "@/data/mock/homepage.json";
import postsData from "@/data/mock/posts.json";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Global Navigation Header with Transparent SVG Logo */}
      <Header />

      <main className="flex-1">
        {/* 1. Hero Carousel: 4 slides, auto-rotate 5.5s */}
        <Suspense fallback={<div className="min-h-[560px] lg:min-h-[600px] bg-[#0A1B3D]" />}>
          <HeroCarousel />
        </Suspense>

        {/* 1b. Demo "Khoảnh khắc ký": Section độc lập 2 cột trực quan */}
        <SigningMomentSection />

        {/* 1c. Dải tin cậy: 280.000+ khách hàng, Hanel, 4 chứng nhận quốc tế */}
        <TrustBanner />

        {/* 2. Giải pháp theo vai trò: Bộ chọn 4 vai trò (Kế toán, Lãnh đạo, Tập đoàn, SME) */}
        <SolutionGroups data={homepageData.solutionGroups} />

        {/* 2b. Carousel sản phẩm: 4 sản phẩm, cuộn ngang */}
        <ProductCarousel />

        {/* 3. Bảng so sánh 3 loại chữ ký số: Bảng đối chiếu 6 hàng thật + 3 minh họa vector cùng phong cách */}
        <ComparisonSection data={homepageData.comparison} />

        {/* 4. Quy trình đăng ký 3 bước: Giữ đánh số 01-03, bổ sung minh họa cân bằng */}
        <RegistrationSteps data={homepageData.registrationSteps} />

        {/* 5. Khối pháp lý duy nhất: 6 văn bản & tiêu chuẩn, icon riêng biệt, số hiệu font mono */}
        <TrustBadges data={homepageData.trustBadges} />

        {/* 6. Quy mô năng lực & Dải logo đối tác khách hàng (placeholder chú thích rõ) */}
        <CustomerStats data={homepageData.customerStats} />

        {/* 7. Bảng giá công khai: 3 gói minh bạch (placeholder chú thích) */}
        <PublicPricing />

        {/* 8. Câu chuyện khách hàng tiêu biểu B2B */}
        <CustomerStories data={homepageData.customerStories} />

        {/* 9. FAQ: Câu hỏi thường gặp với accordion mở theo thao tác */}
        <FaqSection />

        {/* 10. Cẩm nang & Tin tức: Carousel bài viết */}
        <NewsCarousel items={postsData} />

        {/* 11. Form tư vấn cuối trang: Nền Navy #0A1B3D, hotline, trạng thái lỗi/thành công rõ ràng */}
        <ClosingCta data={homepageData.closingCta} />
      </main>

      {/* Global Corporate Footer */}
      <Footer />
    </div>
  );
}
