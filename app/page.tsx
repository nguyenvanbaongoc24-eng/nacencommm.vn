import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { TrustBadges } from "@/components/home/TrustBadges";
import { SolutionGroups } from "@/components/home/SolutionGroups";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { RegistrationSteps } from "@/components/home/RegistrationSteps";
import { CustomerStats } from "@/components/home/CustomerStats";
import { CustomerStories } from "@/components/home/CustomerStories";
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
        {/* 1. Hero: Một thông điệp với hai CTA (Nhận tư vấn, Xem báo giá) & Hướng 1 "Tài liệu đã ký" */}
        <Hero data={homepageData.hero} />

        {/* 2. Dải giấy phép và chứng nhận (ISO, CMMI, ETSI, EU Trust Mark + Bộ TT&TT) */}
        <TrustBadges data={homepageData.trustBadges} />

        {/* 3. Bốn nhóm giải pháp */}
        <SolutionGroups data={homepageData.solutionGroups} />

        {/* 4. Bảng so sánh chữ ký số từ xa, USB Token, HSM */}
        <ComparisonSection data={homepageData.comparison} />

        {/* 5. Quy trình đăng ký 3 bước */}
        <RegistrationSteps data={homepageData.registrationSteps} />

        {/* 6. Số liệu khách hàng & quy mô năng lực */}
        <CustomerStats data={homepageData.customerStats} />

        {/* 7. Câu chuyện khách hàng (Minh họa phân khúc B2B) */}
        <CustomerStories data={homepageData.customerStories} />

        {/* 8. Tin kiến thức & cẩm nang nghiệp vụ */}
        <KnowledgeNews data={homepageData.knowledgeNews} />

        {/* 9. CTA cuối kèm form tư vấn trực tiếp */}
        <ClosingCta data={homepageData.closingCta} />
      </main>

      {/* Global Corporate Footer */}
      <Footer />
    </div>
  );
}