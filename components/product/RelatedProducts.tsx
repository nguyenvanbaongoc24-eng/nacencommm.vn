"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, ChevronRight } from "lucide-react";
import productsData from "@/data/mock/products.json";
import { Product } from "@/types/content";

interface RelatedProductsProps {
  currentSlug: string;
}

export function RelatedProducts({ currentSlug }: RelatedProductsProps) {
  const products: Product[] = productsData as Product[];
  const related = products.filter((p) => p.slug !== currentSlug).slice(0, 3);

  if (related.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="related-products-heading" className="py-14 sm:py-18 bg-white border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>HỆ SINH THÁI GIẢI PHÁP</span>
            </div>
            <h2 id="related-products-heading" className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Sản phẩm & Giải pháp liên quan
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Khám phá thêm các công nghệ chữ ký số và hóa đơn điện tử bổ trợ cho hoạt động của doanh nghiệp
            </p>
          </div>

          <Link
            href="/#solutions"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            <span>Xem toàn bộ danh mục sản phẩm</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-primary/40 hover:shadow-md transition-all duration-200"
            >
              <div className="space-y-4">
                {item.badge && (
                  <span className="inline-block text-[11px] font-semibold text-primary bg-primary-50 px-2.5 py-1 rounded-full border border-primary/20">
                    {item.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-bold text-foreground leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-2 line-clamp-2">
                    {item.tagline || item.description}
                  </p>
                </div>

                {Array.isArray(item.highlights) && item.highlights.length > 0 && (
                  <ul className="space-y-1.5 text-xs text-muted-foreground pt-1 border-t border-border/60">
                    {item.highlights.slice(0, 2).map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary font-bold">•</span>
                        <span className="line-clamp-1">{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-6 mt-6 border-t border-border/80 flex items-center justify-between gap-2">
                <Link
                  href={`/product/${item.slug}`}
                  className="text-xs font-bold text-primary hover:text-primary-hover inline-flex items-center gap-1"
                >
                  <span>Chi tiết</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <Link
                  href={`/quote?product=${item.slug}`}
                  className="px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-semibold text-foreground hover:bg-muted transition-colors"
                >
                  Xem báo giá
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
