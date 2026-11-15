import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { SolutionGroups } from "@/components/home/SolutionGroups";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { RegistrationSteps } from "@/components/home/RegistrationSteps";
import { TrustBadges } from "@/components/home/TrustBadges";
import { CustomerStats } from "@/components/home/CustomerStats";
import { PublicPricing } from "@/components/home/PublicPricing";
import { CustomerStories } from "@/components/home/CustomerStories";
import { FaqSection } from "@/components/home/FaqSection";
import { KnowledgeNews } from "@/components/home/KnowledgeNews";
import { ClosingCta } from "@/components/home/ClosingCta";

// Structured typed mock data from data/mock/homepage.json
import homepageData from "@/data/mock/homepage.json";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Global Navigation Header with Transparent SVG Logo */}
      <Header />

      <main className="flex-1">
        {/* 1. Hero: H1 tối đa 2 dòng, một câu mô tả, demo ký số tương tác ("Khoảnh khắc ký"), dual CTA */}
        <Hero data={homepageData.hero} />

        {/* 2. Giải pháp theo vai trò: Bộ chọn 4 vai trò (Kế toán, Lãnh đạo, Tập đoàn, SME) */}
        <SolutionGroups data={homepageData.solutionGroups} />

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

        {/* 10. Cẩm nang nghiệp vụ & Tin an ninh mật mã */}
        <KnowledgeNews data={homepageData.knowledgeNews} />

        {/* 11. Form tư vấn cuối trang: Nền Navy #0A1B3D, hotline, trạng thái lỗi/thành công rõ ràng */}
        <ClosingCta data={homepageData.closingCta} />
      </main>

      {/* Global Corporate Footer */}
      <Footer />
    </div>
  );
}
