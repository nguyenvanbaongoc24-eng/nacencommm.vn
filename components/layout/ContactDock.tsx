"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneCall, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

/**
 * ContactDock - Floating quick contact toolbar
 * 
 * P1.9:
 * - Desktop: Bộ 3 nút tròn nhỏ gọn (gọi hotline, chat Zalo, nhận tư vấn) có tooltip rõ ràng, đặt góc dưới phải không che hero.
 * - Mobile (<640px): Thanh dưới màn hình gọn gàng cố định (fixed bottom bar), chia đều các hành động, không che nội dung.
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
    <>
      {/* Desktop View: Bộ nút tròn nổi góc phải dưới */}
      <aside
        aria-label="Kênh liên hệ nhanh"
        className="hidden sm:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3 print:hidden"
      >
        {/* Hotline */}
        <a
          href={SITE_CONFIG.hotlineTel}
          className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-white text-primary shadow-lg ring-1 ring-border/80 hover:bg-primary hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label={`Gọi hotline ${SITE_CONFIG.hotline}`}
        >
          <PhoneCall className="h-5 w-5" aria-hidden="true" />
          <span className="pointer-events-none absolute right-13 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-md whitespace-nowrap shadow-md">
            Hotline: {SITE_CONFIG.hotline}
          </span>
        </a>

        {/* Zalo */}
        <a
          href={SITE_CONFIG.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-card text-primary shadow-lg ring-1 ring-border/80 hover:bg-primary hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary"
          aria-label="Chat tư vấn qua Zalo"
        >
          <span className="font-bold text-sm">Z</span>
          <span className="pointer-events-none absolute right-13 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-md whitespace-nowrap shadow-md">
            Chat Zalo tư vấn
          </span>
        </a>

        {/* Nhận tư vấn */}
        <Link
          href="/quote?mode=tu-van"
          className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white shadow-xl hover:bg-primary-hover transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          aria-label="Đăng ký nhận tư vấn và báo giá"
        >
          <MessageSquare className="h-5 w-5" aria-hidden="true" />
          <span className="pointer-events-none absolute right-13 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-md whitespace-nowrap shadow-md">
            Nhận tư vấn & Báo giá
          </span>
        </Link>
      </aside>

      {/* Mobile View (< 640px): Thanh đáy mỏng gọn gàng cố định, có safe-area padding và chữ nowrap */}
      {!pathname.startsWith("/product") && (
        <aside
          aria-label="Kênh liên hệ nhanh di động"
          className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-border shadow-lg px-3 py-1.5 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] flex items-center justify-between gap-2 print:hidden"
        >
          <a
            href={SITE_CONFIG.hotlineTel}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-surface text-foreground text-xs font-semibold border border-border whitespace-nowrap truncate"
            aria-label={`Gọi hotline ${SITE_CONFIG.hotline}`}
          >
            <PhoneCall className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="whitespace-nowrap font-medium">{SITE_CONFIG.hotline}</span>
          </a>

          <a
            href={SITE_CONFIG.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-surface text-primary text-xs font-bold border border-primary/30 whitespace-nowrap"
            aria-label="Chat Zalo"
          >
            <span className="font-bold text-xs whitespace-nowrap">Zalo tư vấn</span>
          </a>

          <Link
            href="/quote?mode=tu-van"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-primary text-white text-xs font-bold shadow-xs whitespace-nowrap"
            aria-label="Nhận tư vấn"
          >
            <span className="whitespace-nowrap">Nhận tư vấn</span>
          </Link>
        </aside>
      )}
    </>
  );
}
