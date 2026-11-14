"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "tong-quan", label: "Tổng quan" },
  { id: "tinh-nang", label: "Tính năng" },
  { id: "phu-hop-voi-ai", label: "Phù hợp với ai" },
  { id: "bang-gia", label: "Bảng giá" },
  { id: "huong-dan", label: "Hướng dẫn" },
  { id: "faq", label: "FAQ" },
  { id: "tai-lieu", label: "Tài liệu" },
];

interface ProductNavStickyProps {
  productName: string;
  className?: string;
}

export function ProductNavSticky({ productName, className }: ProductNavStickyProps) {
  const [activeId, setActiveId] = useState<string>("tong-quan");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label={`Thanh điều hướng nhanh nội dung ${productName}`}
      className={cn(
        "sticky top-16 z-30 w-full border-b border-border/80 bg-white/95 backdrop-blur-md transition-all shadow-xs",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 overflow-x-auto py-2.5 scrollbar-none">
          <ul className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold whitespace-nowrap" role="menubar">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} role="none">
                  <Link
                    href={`#${item.id}`}
                    role="menuitem"
                    className={cn(
                      "inline-flex items-center px-3 py-1.5 rounded-full transition-all duration-150 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary",
                      isActive
                        ? "bg-primary text-white shadow-xs font-bold"
                        : "text-muted-foreground hover:text-foreground hover:bg-surface"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-2">
            <Link
              href="#bang-gia"
              className="text-xs font-bold text-primary hover:text-primary-hover px-3 py-1.5 rounded-md hover:bg-primary-50 transition-colors"
            >
              Xem báo giá &darr;
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
