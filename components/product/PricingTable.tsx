import Link from "next/link";
import { Check, Sparkles, PhoneCall } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PricingPlan } from "@/types/content";
import { SITE_CONFIG } from "@/lib/site-config";

interface PricingTableProps {
  plans?: PricingPlan[];
  productName: string;
  productSlug: string;
}

export function PricingTable({ plans = [], productName, productSlug }: PricingTableProps) {
  const hasPlans = Array.isArray(plans) && plans.length > 0;

  return (
    <section id="bang-gia" className="py-12 sm:py-16 bg-surface border-y border-border scroll-mt-20 relative">
      <span id="pricing" className="absolute -top-20" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>BẢNG GÓI CƯỚC & DỊCH VỤ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            Bảng giá {productName}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Lựa chọn gói dịch vụ tối ưu theo nhu cầu và thời hạn sử dụng của tổ chức
          </p>
        </div>

        {!hasPlans ? (
          <div className="max-w-xl mx-auto text-center rounded-2xl border border-dashed border-border bg-card p-8 sm:p-12 space-y-5 shadow-xs">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center text-primary">
              <PhoneCall className="h-7 w-7" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-foreground">
                Gói cước theo nhu cầu đặc thù
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Sản phẩm này hiện áp dụng chính sách báo giá linh hoạt theo quy mô và mô hình triển khai của doanh nghiệp.
              </p>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href={`/quote?product=${productSlug}`}
                className={buttonVariants({
                  variant: "default",
                  className: "w-full sm:w-auto px-6 py-2.5 font-semibold bg-primary hover:bg-primary-hover text-white shadow-sm",
                })}
              >
                Liên hệ để nhận báo giá
              </Link>
              <a
                href={SITE_CONFIG.hotlineTel}
                className={buttonVariants({
                  variant: "outline",
                  className: "w-full sm:w-auto px-5 py-2.5 font-medium border-border hover:bg-muted text-foreground",
                })}
              >
                Hotline {SITE_CONFIG.hotline}
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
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
        )}
      </div>
    </section>
  );
}
