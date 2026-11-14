"use client";

import React from "react";
import Image from "next/image";
import {
  ShieldCheck,
  FileText,
  Receipt,
  Lock,
  Clock,
  Check,
  ArrowRight,
} from "lucide-react";

/**
 * HeroProductShowcase — P1.6 Visual Clean Architecture
 * - Desktop: Khung điện thoại lớn nổi bật phía trước (rộng ~290px), đặt lệch phải không che nội dung.
 * - Khung trình duyệt phía sau chỉ còn 2 dòng văn bản sạch sẽ.
 * - Thẻ chứng thư đặt cố định góc dưới bên trái, không che văn bản.
 * - Mọi cỡ chữ tối thiểu 12px, font sans đồng bộ, không dùng monospace cho nhãn tiếng Việt.
 */
export function HeroProductShowcase() {
  return (
    <div
      className="relative w-full max-w-2xl mx-auto lg:max-w-none select-none py-6 sm:py-8"
      data-visual="hero-saas-showcase"
    >
      {/* Background Soft Blue Ambient Glow */}
      <div
        className="absolute -inset-4 sm:-inset-6 bg-gradient-to-tr from-primary/10 via-primary-50/40 to-transparent blur-3xl rounded-3xl pointer-events-none opacity-80"
        aria-hidden="true"
      />

      {/* ========================================================= */}
      {/* LAYER 1: BROWSER WORKSPACE WINDOW (Nền phía sau) */}
      {/* ========================================================= */}
      <div className="relative rounded-2xl border border-border/90 bg-card shadow-xl shadow-primary/5 overflow-hidden transition-all duration-300 lg:mr-28">
        {/* Browser Top Navigation Bar */}
        <div className="flex items-center justify-between border-b border-border bg-slate-50 px-4 py-3">
          {/* Traffic Light Controls */}
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80 inline-block" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80 inline-block" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80 inline-block" />
          </div>

          {/* Neutral Window Label */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-border text-xs text-foreground font-semibold shadow-xs">
            <Lock className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>Cổng ký số (minh họa)</span>
          </div>

          {/* Environment Label Tag */}
          <div className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded bg-primary-50 text-primary border border-primary/20 shrink-0">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            <span>Minh họa</span>
          </div>
        </div>

        {/* Workbench Inner Interface: Chỉ 2 dòng văn bản rõ ràng */}
        <div className="p-4 sm:p-6 space-y-4 bg-gradient-to-b from-white to-surface/40 lg:pr-36">
          {/* Workspace Tabs & Time Status */}
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-4 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-primary border-b-2 border-primary pb-2 -mb-3 px-1">
                Văn bản chờ ký
                <span className="px-2 py-0.5 rounded-full bg-primary-50 text-xs font-mono font-bold">1</span>
              </span>
              <span className="flex items-center gap-1 text-muted-foreground pb-2 px-1">
                <span>Đã ký</span>
                <span className="text-xs text-muted-foreground font-mono">(14)</span>
              </span>
            </div>

            <div className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-primary" />
              <span>Trạng thái:</span>
              <span className="text-foreground font-semibold">Sẵn sàng</span>
            </div>
          </div>

          {/* Document Queue (2 dòng văn bản chuẩn mực) */}
          <div className="space-y-3">
            {/* Dòng 1: Hợp đồng dịch vụ CNTT */}
            <div className="rounded-xl border border-border bg-white p-3.5 shadow-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 border border-primary/10">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-foreground truncate">
                    Hop_dong_dich_vu_CNTT_2026.pdf
                  </div>
                  <div className="text-xs text-muted-foreground truncate flex items-center gap-2 mt-0.5">
                    <span>Doanh nghiệp mẫu</span>
                    <span>• 1.4 MB</span>
                    <span className="text-primary font-semibold">• CA2 Remote Signing</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold border border-amber-200">
                  Chờ ký
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-primary text-white text-xs font-semibold shadow-xs">
                  <span>Ký ngay</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>

            {/* Dòng 2: Hóa đơn điện tử GTGT */}
            <div className="rounded-xl border border-border bg-white p-3.5 shadow-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
                  <Receipt className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-foreground truncate">
                    Hoa_don_GTGT_0028491.xml
                  </div>
                  <div className="text-xs text-muted-foreground truncate flex items-center gap-2 mt-0.5">
                    <span>Chứng từ điện tử</span>
                    <span>• Chữ ký số hợp lệ</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200 flex items-center gap-1">
                  <Check className="h-3.5 w-3.5" />
                  <span>Đã ký</span>
                </span>
              </div>
            </div>
          </div>

          {/* Workbench Verification Footer Bar */}
          <div className="rounded-xl bg-surface border border-border/80 px-4 py-2.5 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-2 truncate">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span className="truncate font-medium">Chứng thư số công cộng CA2 • Nghị định 130/2018/NĐ‑CP</span>
            </span>
            <span className="text-muted-foreground font-semibold shrink-0 pl-2">[Minh họa]</span>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* LAYER 2: SMARTPHONE FRAME (Đặt nổi phía trước, rộng ~280-300px ở desktop) */}
      {/* ========================================================= */}
      <div
        className="mt-6 sm:mt-0 sm:absolute sm:-bottom-8 sm:right-0 w-[240px] sm:w-[285px] mx-auto sm:mx-0 rounded-[36px] border-4 border-slate-800 bg-slate-900 p-1.5 shadow-2xl ring-1 ring-white/20 z-20"
        data-visual="smartphone-mockup"
      >
        <div className="relative rounded-[30px] overflow-hidden bg-white border border-border/60 aspect-[400/760]">
          <Image
            src="/images/official/ca2-remote-signing-screen.webp"
            alt="Giao diện ứng dụng CA2 Remote Signing trên điện thoại: đăng nhập bằng mã PIN hoặc Face ID"
            width={400}
            height={867}
            priority
            sizes="(max-width: 640px) 240px, 285px"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      {/* ========================================================= */}
      {/* LAYER 3: FLOATING CARD CỐ ĐỊNH GÓC DƯỚI BÊN TRÁI (Không che văn bản) */}
      {/* ========================================================= */}
      <div
        className="hidden md:flex absolute -bottom-6 left-6 rounded-xl border border-primary/20 bg-white/95 backdrop-blur-md p-3 shadow-lg shadow-primary/10 items-start gap-2.5 z-20 max-w-[260px]"
        role="region"
        aria-label="Thông tin chứng thư số minh họa"
      >
        <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 border border-primary/20 mt-0.5">
          <Lock className="h-4 w-4" />
        </div>
        <div className="min-w-0 text-left space-y-0.5">
          <div className="text-xs font-bold text-foreground leading-tight flex items-center justify-between gap-1.5">
            <span>Chứng thư số CA2</span>
            <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">Minh họa</span>
          </div>
          <div className="text-xs font-mono text-muted-foreground truncate">
            Serial: 00:00:00:00:00
          </div>
          <div className="text-xs text-primary font-bold truncate">
            Thuê bao: NGUYỄN VĂN MẪU
          </div>
        </div>
      </div>
    </div>
  );
}
