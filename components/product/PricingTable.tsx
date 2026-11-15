import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PricingPlan } from "@/types/content";

interface PricingTableProps {
  plans: PricingPlan[];
  productName: string;
  productSlug: string;
}

export function PricingTable({ plans, productName, productSlug }: PricingTableProps) {
  return (
    <section id="pricing" className="py-12 sm:py-16 bg-surface border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Bảng gói cước & dịch vụ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            Bảng giá {productName}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Lựa chọn gói dịch vụ tối ưu theo nhu cầu và thời hạn sử dụng của tổ chức
          </p>
        </div>

        <div
          className={`grid gap-8 items-stretch ${
            plans.length === 1
              ? "max-w-md mx-auto grid-cols-1"
              : plans.length === 2
              ? "max-w-3xl mx-auto grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 md:grid-cols-3"
          }`}
        >
          {plans.map((plan) => {
            const isUnconfirmed = plan.priceDisplay.includes("TODO");

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl p-6 sm:p-8 border transition-all duration-200 relative ${
                  plan.isPopular
                    ? "border-primary shadow-xl shadow-primary/10 bg-gradient-to-b from-primary-50/50 to-white ring-2 ring-primary"
                    : "border-border bg-card shadow-sm hover:border-primary/40 hover:shadow-md"
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow">
                    Gói khuyên dùng
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      {plan.name}
                    </h3>
                    <div className="text-xs text-muted-foreground mt-1">
                      Thời hạn sử dụng: {plan.durationMonths} tháng
                    </div>
                  </div>

                  {/* Price Box */}
                  <div className="rounded-xl bg-surface p-4 border border-border/80">
                    <div className="text-xs text-muted-foreground mb-1">Chi phí đầu tư</div>
                    {isUnconfirmed ? (
                      <div className="text-lg font-bold text-primary">
                        Liên hệ nhận báo giá ưu đãi
                      </div>
                    ) : (
                      <div className="text-2xl font-extrabold text-primary">
                        {plan.priceDisplay}
                      </div>
                    )}
                    {plan.includedTokens && (
                      <div className="text-xs text-foreground/80 mt-1 font-medium">
                        {plan.includedTokens}
                      </div>
                    )}
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-2.5 pt-2 text-xs sm:text-sm">
                    <div className="font-semibold text-foreground text-xs uppercase tracking-wider text-muted-foreground">
                      Quyền lợi bao gồm:
                    </div>
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        <span className="text-foreground leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 mt-6 border-t border-border/80">
                  <Link
                    href={`/quote?product=${productSlug}&plan=${plan.id}`}
                    className={buttonVariants({
                      variant: plan.isPopular ? "default" : "outline",
                      className: `w-full py-2.5 font-semibold rounded-lg justify-center ${
                        plan.isPopular
                          ? "bg-primary hover:bg-primary-hover text-white shadow-sm"
                          : "bg-surface hover:bg-muted text-foreground border border-input"
                      }`,
                    })}
                  >
                    Yêu cầu báo giá
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
