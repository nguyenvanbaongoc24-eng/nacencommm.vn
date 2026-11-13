"use client";

import Link from "next/link";
import { PhoneCall, Calculator, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface MobileStickyCtaProps {
  productSlug: string;
  productShortName: string;
  className?: string;
}

export function MobileStickyCta({
  productSlug,
  productShortName,
  className,
}: MobileStickyCtaProps) {
  return (
    <aside
      aria-label={`Thao tác nhanh cho ${productShortName} trên di động`}
      className={cn(
        "sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-border shadow-2xl px-3 py-2.5 flex items-center gap-2 print:hidden",
        className
      )}
    >
      {/* Hotline Call Button */}
      <a
        href={SITE_CONFIG.hotlineTel}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface border border-border text-primary hover:bg-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
        aria-label={`Gọi hotline ${SITE_CONFIG.hotline}`}
      >
        <PhoneCall className="h-4 w-4" aria-hidden="true" />
      </a>

      {/* Xem báo giá */}
      <Link
        href={`/quote?product=${productSlug}`}
        className="flex-1 flex items-center justify-center gap-1.5 h-10 px-2 rounded-lg bg-primary text-white text-xs font-bold shadow-xs hover:bg-primary-hover active:scale-[0.98] transition-transform"
      >
        <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Xem báo giá</span>
      </Link>

      {/* Nhận tư vấn */}
      <Link
        href={`/quote?mode=tu-van&product=${productSlug}`}
        className="flex-1 flex items-center justify-center gap-1.5 h-10 px-2 rounded-lg bg-surface border border-border text-foreground text-xs font-semibold hover:bg-muted active:scale-[0.98] transition-transform"
      >
        <MessageSquare className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
        <span>Nhận tư vấn</span>
      </Link>
    </aside>
  );
}
