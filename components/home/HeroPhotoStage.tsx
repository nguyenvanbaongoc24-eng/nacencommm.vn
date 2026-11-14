"use client";

import React from "react";
import { CheckCircle2, ShieldCheck, Smartphone, FileCheck } from "lucide-react";

/**
 * HeroPhotoStage — G3 High-End Enterprise Photo & Real UI Showcase
 * - Ảnh chụp người doanh nhân bên phải (chất lượng studio, không gian sáng hiện đại)
 * - 3 thẻ nổi giao diện thật (đã che dữ liệu cá nhân, tuân thủ pháp lý)
 * - Quầng sáng xanh nhẹ công nghệ, không gradient tối nặng
 * - Tương phản chuẩn WCAG 2.1 AA
 */
export function HeroPhotoStage() {
  return (
    <div
      className="relative w-full max-w-2xl mx-auto lg:max-w-none select-none py-4 sm:py-6"
      data-visual="hero-photo-stage"
    >
      {/* Background Soft Blue Ambient Glow */}
      <div
        className="absolute -inset-4 sm:-inset-8 bg-gradient-to-tr from-primary/15 via-primary-50/50 to-transparent blur-3xl rounded-3xl pointer-events-none opacity-90"
        aria-hidden="true"
      />

      {/* Main Photo Container */}
      <div className="relative rounded-2xl overflow-hidden border border-border/80 bg-white shadow-xl shadow-primary/5">
        {/* Responsive Art-Directed Photo */}
        <picture>
          <source
            media="(max-width: 639px)"
            srcSet="/images/hero/hero-person-390.webp"
            type="image/webp"
          />
          <source
            media="(max-width: 1023px)"
            srcSet="/images/hero/hero-person-768.webp"
            type="image/webp"
          />
          <img
            src="/images/hero/hero-person-1440.webp"
            alt="Doanh nhân phê duyệt ký số an toàn trên thiết bị di động"
            width={1672}
            height={941}
            fetchPriority="high"
            className="w-full h-[360px] sm:h-[420px] lg:h-[480px] object-cover object-top sm:object-right transform hover:scale-[1.01] transition-transform duration-500"
          />
        </picture>

        {/* Soft edge blend gradient on left for desktop */}
        <div
          className="absolute inset-y-0 left-0 w-24 sm:w-36 bg-gradient-to-r from-white/40 via-white/10 to-transparent pointer-events-none hidden sm:block"
          aria-hidden="true"
        />

        {/* ========================================================= */}
        {/* FLOATING CARD 1: Ký số thành công (Góc trên bên trái) */}
        {/* ========================================================= */}
        <aside
          aria-label="Minh họa trạng thái ký số thành công"
          className="absolute top-4 left-4 sm:top-6 sm:left-6 rounded-xl border border-border/90 bg-white/95 backdrop-blur-md p-3 sm:p-4 shadow-lg shadow-black/5 max-w-[210px] sm:max-w-[250px] transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="flex items-center gap-2.5 mb-2">
            <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200">
              <FileCheck className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-foreground truncate">
                Hop_dong_2026.pdf
              </div>
              <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                <span>Trạng thái:</span>
                <span className="font-semibold text-emerald-600">ĐÃ KÝ SỐ</span>
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-border/60 flex flex-col gap-0.5 text-[11px]">
            <span className="text-muted-foreground font-medium">CA2 Remote Signing</span>
            <span className="text-emerald-600 font-semibold">Chứng thư số hợp lệ</span>
          </div>
        </aside>

        {/* ========================================================= */}
        {/* FLOATING CARD 2: App CA2 Xác thực Face ID (Góc dưới bên phải) */}
        {/* ========================================================= */}
        <aside
          aria-label="Minh họa xác thực ký số qua Face ID"
          className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 rounded-xl border border-border/90 bg-white/95 backdrop-blur-md p-3 sm:p-4 shadow-xl shadow-black/10 flex items-center gap-3 transition-transform duration-300 hover:-translate-y-1 max-w-[240px] sm:max-w-[270px]"
        >
          <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-primary-50 text-primary flex items-center justify-center shrink-0 border border-primary/20 relative">
            <Smartphone className="h-5 w-5 sm:h-5.5 sm:w-5.5" aria-hidden="true" />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold text-foreground">
              Xác thực bảo mật
            </div>
            <p className="text-[11px] text-muted-foreground leading-snug">
              Face ID &bull; Mã PIN bảo mật
            </p>
            <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-600 font-semibold">
              <CheckCircle2 className="h-3 w-3" />
              <span>Đã xác thực danh tính</span>
            </div>
          </div>
        </aside>

        {/* ========================================================= */}
        {/* FLOATING CARD 3: Chứng thư số hợp lệ (Góc dưới bên trái) */}
        {/* ========================================================= */}
        <aside
          aria-label="Minh họa chứng thư số công cộng CA2"
          className="hidden sm:flex absolute bottom-6 left-6 rounded-xl border border-border/90 bg-white/95 backdrop-blur-md p-3 shadow-lg items-center gap-2.5 max-w-[240px]"
        >
          <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 border border-primary/15">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-foreground truncate">
              Chứng thư số CA2
            </div>
            <div className="text-[11px] text-muted-foreground truncate">
              Chứng thư số hợp lệ — minh họa
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
