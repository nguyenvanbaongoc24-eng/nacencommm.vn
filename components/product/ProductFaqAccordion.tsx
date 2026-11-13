"use client";

import React from "react";
import { HelpCircle, ChevronDown, MessageSquare } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProductFaqAccordionProps {
  faq?: FaqItem[];
  productShortName: string;
  productSlug: string;
  className?: string;
}

/**
 * FAQ Mua hàng & Dịch vụ chuẩn Accessibility (A11y):
 * Sử dụng HTML semantic details/summary hỗ trợ bàn phím, screen reader và không phụ thuộc JS phức tạp.
 */
export function ProductFaqAccordion({
  faq,
  productShortName,
  productSlug,
  className,
}: ProductFaqAccordionProps) {
  if (!faq || faq.length === 0) {
    return null;
  }

  return (
    <section
      id="faq"
      aria-label="Câu hỏi thường gặp"
      aria-labelledby="faq-heading"
      className={cn("py-12 sm:py-16 bg-surface/50 border-t border-border scroll-mt-20", className)}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>HỖ TRỢ & GIẢI ĐÁP</span>
          </div>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight"
          >
            Câu hỏi thường gặp về {productShortName}
          </h2>
          <p className="text-sm text-muted-foreground">
            Giải đáp các thắc mắc về hồ sơ đăng ký, kích hoạt và tính pháp lý của gói dịch vụ
          </p>
        </div>

        {/* Accessible Accordion list */}
        <div className="space-y-3" role="list">
          {faq.map((item, index) => (
            <details
              key={index}
              role="listitem"
              className="group rounded-xl border border-border bg-card p-5 shadow-xs transition-colors open:border-primary/40 open:shadow-sm"
            >
              <summary
                className="flex cursor-pointer items-center justify-between gap-4 font-semibold text-foreground select-none list-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary rounded-md"
                aria-label={item.question}
              >
                <span className="text-sm sm:text-base leading-snug">{item.question}</span>
                <span className="shrink-0 rounded-full p-1 text-muted-foreground transition-transform duration-200 group-open:rotate-180 group-open:text-primary">
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </summary>
              <div
                className="pt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/60 mt-3"
                role="region"
                aria-label={`Câu trả lời cho: ${item.question}`}
              >
                {item.answer}
              </div>
            </details>
          ))}
        </div>

        {/* Secondary Question CTA */}
        <div className="text-center pt-2">
          <Link
            href={`/quote?product=${productSlug}&mode=tu-van`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            <span>Còn câu hỏi khác về triển khai? Gửi yêu cầu tư vấn kỹ thuật ngay &rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ProductFaqAccordion;
