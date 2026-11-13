import React from "react";
import Link from "next/link";
import { ArrowRight, Headphones } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface PrimaryCtaPairProps {
  productSlug?: string;
  solutionSlug?: string;
  quoteLabel?: string;
  consultLabel?: string;
  className?: string;
  size?: "default" | "sm" | "lg";
  layout?: "row" | "col";
}

/**
 * Quy ước CTA nhất quán cho các trang Chi tiết Sản phẩm & Giải pháp:
 * 1. "Xem báo giá": Chuyển đổi tự phục vụ (Self-service pricing) -> dẫn /quote có sẵn ngữ cảnh
 * 2. "Nhận tư vấn": Hỗ trợ doanh nghiệp & tư vấn chuyên sâu -> dẫn /quote?mode=tu-van
 */
export function PrimaryCtaPair({
  productSlug,
  solutionSlug,
  quoteLabel = "Xem báo giá",
  consultLabel = "Nhận tư vấn",
  className,
  size = "lg",
  layout = "row",
}: PrimaryCtaPairProps) {
  // 1. Build link Xem báo giá
  let quoteHref = "/quote";
  if (productSlug) {
    quoteHref = `/quote?product=${productSlug}`;
  } else if (solutionSlug) {
    quoteHref = `/quote?solution=${solutionSlug}`;
  }

  // 2. Build link Nhận tư vấn
  let consultHref = "/quote?mode=tu-van";
  if (productSlug) {
    consultHref = `/quote?product=${productSlug}&mode=tu-van`;
  } else if (solutionSlug) {
    consultHref = `/quote?solution=${solutionSlug}&mode=tu-van`;
  }

  const isCol = layout === "col";

  return (
    <div
      className={cn(
        "flex gap-3",
        isCol ? "flex-col" : "flex-col sm:flex-row items-stretch sm:items-center",
        className,
      )}
    >
      {/* Primary: Xem báo giá */}
      <Link
        href={quoteHref}
        className={buttonVariants({
          size,
          className:
            "bg-primary hover:bg-primary-hover text-white font-semibold px-6 py-2.5 rounded-lg shadow-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer",
        })}
      >
        <span>{quoteLabel}</span>
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Link>

      {/* Secondary: Nhận tư vấn */}
      <Link
        href={consultHref}
        className={buttonVariants({
          variant: "outline",
          size,
          className:
            "border-input hover:bg-muted text-foreground font-semibold px-6 py-2.5 rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer",
        })}
      >
        <Headphones className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <span>{consultLabel}</span>
      </Link>
    </div>
  );
}

export default PrimaryCtaPair;
