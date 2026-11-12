import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { TrustBadges } from "@/components/home/TrustBadges";
import { SolutionGroups } from "@/components/home/SolutionGroups";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { RegistrationSteps } from "@/components/home/RegistrationSteps";
import { CustomerStats } from "@/components/home/CustomerStats";
import { KnowledgeNews } from "@/components/home/KnowledgeNews";
import { ClosingCta } from "@/components/home/ClosingCta";

// Mock data structured from data/mock/homepage.json (ready to swap with CMS/Strapi later)
import homepageData from "@/data/mock/homepage.json";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* 1. Global Navigation Header */}
      <Header />

      <main className="flex-1">
        {/* 2. Hero Section: Direction A "Tài liệu đã ký" (1 message, 2 CTAs, HTML mock) */}
        <Hero data={homepageData.hero} />

        {/* 3. Dải giấy phép và chứng nhận tiêu chuẩn pháp lý */}
        <TrustBadges data={homepageData.trustBadges} />

        {/* 4. Bốn nhóm giải pháp số cốt lõi */}
        <SolutionGroups data={homepageData.solutionGroups} />

        {/* 5. Bảng so sánh 3 loại hình: Chữ ký số từ xa, USB Token, HSM Server */}
        <ComparisonSection data={homepageData.comparison} />

        {/* 6. Quy trình đăng ký nhanh gọn 3 bước */}
        <RegistrationSteps data={homepageData.registrationSteps} />

        {/* 7. Số liệu khách hàng & năng lực hệ thống */}
        <CustomerStats data={homepageData.customerStats} />

        {/* 8. Tin kiến thức & hướng dẫn nghiệp vụ */}
        <KnowledgeNews data={homepageData.knowledgeNews} />

        {/* 9. Băng CTA chốt chuyển đổi cuối trang (nền Navy uy tín) */}
        <ClosingCta data={homepageData.closingCta} />
      </main>

      {/* 10. Global Corporate Footer */}
      <Footer />
    </div>
  );
}
