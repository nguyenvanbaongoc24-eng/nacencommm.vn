"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneCall, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

/**
 * ContactDock - Floating quick contact toolbar
 * 
 * Provides 3 fast contact actions:
 * 1. Hotline: Call official CA2 support (1900 54 54 07)
 * 2. Zalo: Direct chat via official Zalo channel
 * 3. Nhận tư vấn: Direct link to consultation quote wizard (/quote?mode=tu-van)
 * 
 * Compliance & Design rules:
 * - Hidden on /quote and /studio to avoid form obstruction.
 * - Mobile safe: compact bottom-right floating stack, high z-index (z-40), does not obscure critical buttons.
 * - Respects prefers-reduced-motion (motion-reduce:transition-none).
 * - Accessible labels (WCAG AA).
 */
export function ContactDock() {
  const pathname = usePathname();

  // Hide on quote wizard, studio admin, and test pages
  if (
    !pathname ||
    pathname.startsWith("/quote") ||
    pathname.startsWith("/studio") ||
    pathname.startsWith("/test-")
  ) {
    return null;
  }

  return (
    <aside
      aria-label="Kênh liên hệ nhanh"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 print:hidden"
    >
      {/* 1. Hotline Action */}
      <a
        href={SITE_CONFIG.hotlineTel}
        className="group flex items-center gap-2 rounded-full bg-white/95 text-foreground px-3.5 py-2 text-xs font-semibold shadow-md ring-1 ring-border/80 hover:bg-surface hover:ring-primary/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200 motion-reduce:transition-none"
        aria-label={`Gọi hotline hỗ trợ ${SITE_CONFIG.hotline}`}
        title={`Gọi hotline hỗ trợ: ${SITE_CONFIG.hotline} (24/7)`}
      >
        <span className="hidden sm:inline text-muted-foreground group-hover:text-primary transition-colors motion-reduce:transition-none">
          Hotline: <strong className="text-foreground">{SITE_CONFIG.hotline}</strong>
        </span>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white shadow-sm">
          <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
        </div>
      </a>

      {/* 2. Zalo Chat Action */}
      <a
        href={SITE_CONFIG.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-2 rounded-full bg-white/95 text-foreground px-3.5 py-2 text-xs font-semibold shadow-md ring-1 ring-border/80 hover:bg-surface hover:ring-primary/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200 motion-reduce:transition-none"
        aria-label="Chat tư vấn qua Zalo"
        title="Chat tư vấn qua Zalo CA2"
      >
        <span className="hidden sm:inline text-muted-foreground group-hover:text-primary transition-colors motion-reduce:transition-none">
          Zalo tư vấn
        </span>
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0068FF] text-white shadow-sm font-bold text-[11px]">
          Z
        </div>
      </a>

      {/* 3. Nhận tư vấn Action */}
      <Link
        href="/quote?mode=tu-van"
        className="group flex items-center gap-2 rounded-full bg-primary text-white px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-lg hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all duration-200 motion-reduce:transition-none"
        aria-label="Đăng ký nhận tư vấn và báo giá"
        title="Đăng ký nhận tư vấn và báo giá miễn phí"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        <span>Nhận tư vấn</span>
      </Link>
    </aside>
  );
}
