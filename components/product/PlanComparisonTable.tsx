"use client";

import Link from "next/link";
import { Check, Minus, Sparkles } from "lucide-react";
import { PricingPlan } from "@/types/content";
import { buttonVariants } from "@/components/ui/button";

interface PlanComparisonTableProps {
  plans?: PricingPlan[];
  productName: string;
  productSlug: string;
}

interface FeatureComparisonRow {
  name: string;
  category?: string;
  getValue: (plan: PricingPlan, index: number) => React.ReactNode;
}

export function PlanComparisonTable({
  plans = [],
  productName,
  productSlug,
}: PlanComparisonTableProps) {
  if (!Array.isArray(plans) || plans.length < 2) {
    return null;
  }

  const comparisonRows: FeatureComparisonRow[] = [
    {
      name: "Thời hạn chứng thư số",
      getValue: (plan) => (
        <span className="font-bold text-foreground">{plan.durationMonths} tháng</span>
      ),
    },
    {
      name: "Phần mềm / Ứng dụng bản quyền",
      getValue: () => (
        <span className="inline-flex items-center gap-1 text-success font-medium">
          <Check className="h-4 w-4" /> Kèm theo
        </span>
      ),
    },
    {
      name: "Số lượng văn bản & hóa đơn ký",
      getValue: () => (
        <span className="font-semibold text-foreground">Không giới hạn</span>
      ),
    },
    {
      name: "Kê khai Thuế & Hải quan điện tử",
      getValue: () => (
        <span className="inline-flex items-center justify-center text-success">
          <Check className="h-4 w-4" />
        </span>
      ),
    },
    {
      name: "Bảo hiểm xã hội & Cổng Dịch vụ công",
      getValue: () => (
        <span className="inline-flex items-center justify-center text-success">
          <Check className="h-4 w-4" />
        </span>
      ),
    },
    {
      name: "Tích hợp ký số PDF, Word, Excel",
      getValue: () => (
        <span className="inline-flex items-center justify-center text-success">
          <Check className="h-4 w-4" />
        </span>
      ),
    },
    {
      name: "Thiết bị phần cứng đi kèm",
      getValue: (plan) =>
        plan.includedTokens ? (
          <span className="text-xs font-semibold text-primary">{plan.includedTokens}</span>
        ) : (
          <span className="text-xs text-muted-foreground">Ký số đám mây / Tùy chọn</span>
        ),
    },
    {
      name: "Hỗ trợ kỹ thuật từ xa 24/7",
      getValue: (plan, index) =>
        index === plans.length - 1 ? (
          <span className="text-xs font-bold text-primary bg-primary-50 px-2 py-0.5 rounded">
            Ưu tiên chuyên biệt
          </span>
        ) : (
          <span className="inline-flex items-center justify-center text-success">
            <Check className="h-4 w-4" />
          </span>
        ),
    },
    {
      name: "Ưu đãi khi gia hạn kỳ tiếp theo",
      getValue: (_, index) =>
        index > 0 ? (
          <span className="inline-flex items-center justify-center text-success">
            <Check className="h-4 w-4" />
          </span>
        ) : (
          <span className="inline-flex items-center justify-center text-muted-foreground/60">
            <Minus className="h-4 w-4" />
          </span>
        ),
    },
  ];

  return (
    <section aria-labelledby="plan-comparison-heading" className="py-12 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>SO SÁNH CHI TIẾT</span>
          </div>
          <h3 id="plan-comparison-heading" className="text-xl sm:text-2xl font-bold text-foreground">
            So sánh quyền lợi giữa các gói {productName}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Chi tiết các quyền lợi, tính năng và cam kết dịch vụ để doanh nghiệp lựa chọn đúng thời hạn
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-border shadow-xs">
          <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-surface/80 border-b border-border">
                <th scope="col" className="p-4 sm:p-5 font-bold text-foreground w-1/3">
                  Tiêu chí & Quyền lợi dịch vụ
                </th>
                {plans.map((plan) => (
                  <th
                    key={plan.id}
                    scope="col"
                    className={`p-4 sm:p-5 font-bold text-center ${
                      plan.isPopular ? "bg-primary-50/70 text-primary" : "text-foreground"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      {plan.isPopular && (
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-primary text-white px-2 py-0.5 rounded-full">
                          Khuyên dùng
                        </span>
                      )}
                      <span className="text-sm sm:text-base font-bold">{plan.name}</span>
                      <span className="text-xs font-normal text-muted-foreground">
                        {plan.durationMonths} tháng
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {comparisonRows.map((row, idx) => (
                <tr
                  key={idx}
                  className={`transition-colors hover:bg-surface/50 ${
                    idx % 2 === 0 ? "bg-white" : "bg-surface/30"
                  }`}
                >
                  <th scope="row" className="p-4 sm:p-4.5 font-medium text-foreground">
                    {row.name}
                  </th>
                  {plans.map((plan, pIdx) => (
                    <td
                      key={plan.id}
                      className={`p-4 sm:p-4.5 text-center ${
                        plan.isPopular ? "bg-primary-50/20" : ""
                      }`}
                    >
                      <div className="flex justify-center items-center">
                        {row.getValue(plan, pIdx)}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
              {/* Bottom Action Row */}
              <tr className="bg-surface/80">
                <td className="p-4 font-semibold text-muted-foreground text-xs">
                  Hành động
                </td>
                {plans.map((plan) => (
                  <td key={plan.id} className="p-4 text-center">
                    <Link
                      href={`/quote?product=${productSlug}&plan=${plan.id}`}
                      className={buttonVariants({
                        variant: plan.isPopular ? "default" : "outline",
                        className: `w-full text-xs font-bold py-2 ${
                          plan.isPopular
                            ? "bg-primary hover:bg-primary-hover text-white shadow-xs"
                            : "bg-white hover:bg-muted text-foreground border-border"
                        }`,
                      })}
                    >
                      Chọn gói này
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
