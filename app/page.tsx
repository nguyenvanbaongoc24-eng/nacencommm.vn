import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { AudienceQuickSelect } from "@/components/home/AudienceQuickSelect";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { RegistrationSteps } from "@/components/home/RegistrationSteps";
import { TrustBadges } from "@/components/home/TrustBadges";
import { ApplicationScenarios } from "@/components/home/ApplicationScenarios";
import { KnowledgeNews } from "@/components/home/KnowledgeNews";
import { ClosingCta } from "@/components/home/ClosingCta";

// Structured typed mock data from data/mock/homepage.json
import homepageData from "@/data/mock/homepage.json";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Global Navigation Header */}
      <Header />

      <main className="flex-1">
        {/* Section 1: Hero (bg-white / gradient sáng) với 2 CTA chính và showcase sản phẩm xếp lớp */}
        <Hero data={homepageData.hero} />

        {/* Section 2: Chọn nhanh theo đối tượng (bg-surface) */}
        <AudienceQuickSelect />

        {/* Section 3: Ba loại chữ ký số trong khối so sánh (bg-white) với giá "Liên hệ nhận báo giá" và ảnh token thật */}
        <ComparisonSection data={homepageData.comparison} />

        {/* Section 4: Quy trình đăng ký chuẩn mực 3 bước (bg-navy text-white) */}
        <RegistrationSteps data={homepageData.registrationSteps} />

        {/* Section 5: Khối tin cậy & căn cứ pháp lý (bg-white), chỉ hiển thị mục đã xác thực theo claims-register */}
        <TrustBadges data={homepageData.trustBadges} />

        {/* Section 6: Kịch bản ứng dụng chữ ký số trong doanh nghiệp (bg-surface) - Thay thế cho CustomerStories */}
        <ApplicationScenarios />

        {/* Section 7: Tin tức kiến thức & cẩm nang nghiệp vụ (bg-white) - Mặc định ẩn bài mẫu ở production */}
        <KnowledgeNews data={homepageData.knowledgeNews} />

        {/* Section 8: CTA cuối cùng với form tư vấn trực tiếp & hotline 1900 54 54 07 (bg-navy text-white) */}
        <ClosingCta data={homepageData.closingCta} />
      </main>

      {/* Global Corporate Footer */}
      <Footer />
    </div>
  );
}