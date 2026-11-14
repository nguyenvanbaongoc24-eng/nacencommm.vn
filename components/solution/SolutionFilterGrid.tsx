"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Solution, Audience } from "@/types/content";
import { PrimaryCtaPair } from "@/components/cta/PrimaryCtaPair";
import {
  Building2,
  Landmark,
  Calculator,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import productsData from "@/data/mock/products.json";

interface SolutionFilterGridProps {
  solutions: Solution[];
}

type AudienceFilter = "all" | Audience;

const AUDIENCE_TABS: { id: AudienceFilter; label: string; description: string }[] = [
  { id: "all", label: "Tất cả mô hình", description: "Toàn bộ giải pháp số hóa cho doanh nghiệp" },
  { id: "ke-toan", label: "Kế toán & Tài chính", description: "Khai thuế, nộp BHXH & hóa đơn điện tử" },
  { id: "lanh-dao", label: "Ban Lãnh đạo", description: "Ký duyệt cơ động trên điện thoại, an toàn" },
  { id: "he-thong-lon", label: "Hệ thống Lớn", description: "Ký tự động hàng loạt với Server HSM & TSA" },
  { id: "doanh-nghiep-sme", label: "Doanh nghiệp SME", description: "Gói khởi tạo và vận hành số trọn bộ" },
];

export function SolutionFilterGrid({ solutions }: SolutionFilterGridProps) {
  const [activeAudience, setActiveAudience] = useState<AudienceFilter>("all");

  const filteredSolutions = useMemo(() => {
    if (activeAudience === "all") return solutions;
    return solutions.filter((s) => s.targetAudiences?.includes(activeAudience));
  }, [solutions, activeAudience]);

  const getIcon = (slug: string) => {
    if (slug.includes("ke-toan")) return <Calculator className="h-6 w-6" />;
    if (slug.includes("lanh-dao")) return <ShieldCheck className="h-6 w-6" />;
    if (slug.includes("enterprise") || slug.includes("tai-chinh")) return <Landmark className="h-6 w-6" />;
    return <Building2 className="h-6 w-6" />;
  };

  return (
    <div className="space-y-10">
      {/* Audience Filter Tabs */}
      <div className="space-y-3">
        <div
          role="tablist"
          aria-label="Lọc giải pháp theo đối tượng"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {AUDIENCE_TABS.map((tab) => {
            const isSelected = activeAudience === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveAudience(tab.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 motion-reduce:transition-none focus:outline-none focus:ring-2 focus:ring-primary ${
                  isSelected
                    ? "bg-primary text-white shadow-sm ring-1 ring-primary"
                    : "bg-surface text-muted-foreground hover:text-foreground hover:bg-border/60"
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Description subtext */}
        <p className="text-center text-xs text-muted-foreground">
          {AUDIENCE_TABS.find((t) => t.id === activeAudience)?.description}
        </p>
      </div>

      {/* Grid of Solutions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredSolutions.map((sol) => {
          const recProducts = productsData.filter((p) =>
            sol.recommendedProductSlugs.includes(p.slug)
          );

          return (
            <div
              key={sol.id}
              className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary">
                    {getIcon(sol.slug)}
                  </div>
                  <div className="flex flex-wrap gap-1.5 justify-end">
                    {sol.targetAudiences?.map((aud) => (
                      <span
                        key={aud}
                        className="px-2 py-0.5 rounded-md bg-surface text-muted-foreground text-[11px] font-medium border border-border"
                      >
                        {aud === "ke-toan" && "Kế toán"}
                        {aud === "lanh-dao" && "Lãnh đạo"}
                        {aud === "he-thong-lon" && "Hệ thống lớn"}
                        {aud === "doanh-nghiep-sme" && "SME"}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                    <Link
                      href={`/solution/${sol.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {sol.title}
                    </Link>
                  </h2>

                  <p className="text-sm font-medium text-primary">
                    {sol.subtitle}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {sol.summary}
                </p>

                {/* Key Benefits */}
                <div className="pt-4 border-t border-border/80 space-y-2.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Lợi ích nổi bật:
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm">
                    {sol.solutionBenefits.slice(0, 3).map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        <span className="text-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Products */}
                {recProducts.length > 0 && (
                  <div className="pt-3 border-t border-border/80 space-y-2">
                    <div className="text-xs font-semibold text-muted-foreground">
                      Sản phẩm khuyến nghị trong bộ giải pháp:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {recProducts.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/product/${prod.slug}`}
                          className="px-2.5 py-1 rounded-md bg-surface hover:bg-primary-50 hover:text-primary border border-border text-xs font-medium text-foreground transition-colors inline-flex items-center gap-1"
                        >
                          <span>{prod.shortName}</span>
                          <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons using PrimaryCtaPair */}
              <div className="pt-4 border-t border-border/80">
                <PrimaryCtaPair
                  solutionSlug={sol.slug}
                  quoteLabel="Xem báo giá"
                  consultLabel="Nhận tư vấn"
                  layout="row"
                  size="sm"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
