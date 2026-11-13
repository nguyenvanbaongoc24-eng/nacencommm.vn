"use client";

import React from "react";
import Image from "next/image";
import {
  CheckCircle2,
  ShieldCheck,
  FileText,
  Receipt,
  Lock,
  Clock,
  Check,
  ArrowRight,
} from "lucide-react";

/**
 * HeroProductShowcase — Layered SaaS Product Architecture
 * Built with React/Tailwind CSS/SVG + Official Sanitized App Screen.
 *
 * Layers:
 * 1. Base Layer: Desktop Browser Workspace (Neutral label "Cổng ký số (minh họa)", Document Queue: "Chờ ký", "Đã ký")
 * 2. Mobile Layer: Smartphone Device displaying sanitized official CA2 Remote Signing app screen
 * 3. Floating Card 1: Thông báo ký số ("Ký số thành công", nhãn "ĐÃ KÝ")
 * 4. Floating Card 2: Thẻ chứng thư số mẫu (Serial 00:00:00:00:00, Thuê bao NGUYỄN VĂN MẪU, nhãn "Minh họa")
 * 5. Floating Card 3: Trạng thái xác thực trên ứng dụng ("Đăng nhập bằng Face ID • Mã PIN")
 */
export function HeroProductShowcase() {
  return (
    <div
      className="relative w-full max-w-2xl mx-auto lg:max-w-none select-none py-4 sm:py-6"
      data-visual="hero-saas-showcase"
    >
      {/* Background Soft Blue Ambient Glow (DESIGN.md specification) */}
      <div
        className="absolute -inset-2 sm:-inset-6 bg-gradient-to-tr from-primary/10 via-primary-50/50 to-transparent blur-2xl rounded-3xl pointer-events-none opacity-80"
        aria-hidden="true"
      />

      {/* ========================================================= */}
      {/* LAYER 1: BROWSER WORKSPACE WINDOW */}
      {/* ========================================================= */}
      <div className="relative rounded-2xl border border-border/90 bg-card shadow-2xl shadow-primary/10 overflow-hidden transition-all duration-300">
        {/* Browser Top Navigation Bar (Traffic lights + Neutral Title Bar) */}
        <div className="flex items-center justify-between border-b border-border bg-slate-50/90 px-3 sm:px-4 py-2.5 backdrop-blur-sm">
          {/* Traffic Light Controls */}
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80 inline-block" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80 inline-block" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80 inline-block" />
          </div>

          {/* Neutral Window Label (No unverified domain name) */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white border border-border/80 text-[11px] text-muted-foreground shadow-xs max-w-[210px] sm:max-w-xs truncate mx-2">
            <Lock className="h-3 w-3 text-emerald-600 shrink-0" />
            <span className="text-slate-700 font-semibold truncate">
              Cổng ký số (minh họa)
            </span>
          </div>

          {/* Environment Label Tag: Small "Minh họa" tag */}
          <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-50 text-primary-700 border border-primary/20 shrink-0">
            <ShieldCheck className="h-3 w-3 text-primary" />
            <span>Minh họa</span>
          </div>
        </div>

        {/* Workbench Inner Application Interface */}
        <div className="p-3.5 sm:p-5 space-y-3.5 sm:space-y-4 bg-gradient-to-b from-white to-surface/50 lg:pr-44">
          {/* Workspace Tabs & Time Status */}
          <div className="flex items-center justify-between border-b border-border/70 pb-3">
            <div className="flex items-center gap-3 sm:gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 text-primary border-b-2 border-primary pb-1.5 -mb-3 px-1 font-bold">
                Văn bản chờ ký
                <span className="px-1.5 py-0.2 rounded-full bg-primary-50 text-[10px] font-mono">1</span>
              </span>
              <span className="flex items-center gap-1 text-muted-foreground hover:text-foreground pb-1.5 px-1 cursor-pointer transition-colors">
                <span>Đã ký</span>
                <span className="text-[10px] text-slate-400 font-mono">(14)</span>
              </span>
            </div>

            <div className="text-[11px] font-medium text-muted-foreground flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-primary" />
              <span className="hidden sm:inline">Trạng thái</span>
              <span className="font-mono text-foreground font-bold">Sẵn sàng</span>
            </div>
          </div>

          {/* Document Queue (Simulated Document Items) */}
          <div className="space-y-2.5">
            {/* Document Row 1: High-Priority Document - "Chờ ký" */}
            <div className="rounded-xl border border-border bg-white p-2.5 sm:p-3 shadow-xs hover:border-primary/40 transition-colors flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 border border-primary/10">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-foreground truncate">
                    Hop_dong_dich_vu_CNTT_2026.pdf
                  </div>
                  <div className="text-[11px] text-muted-foreground truncate flex items-center gap-1.5">
                    <span>Doanh nghiệp mẫu (Minh họa)</span>
                    <span className="hidden sm:inline">• 1.4 MB</span>
                    <span className="hidden sm:inline font-mono text-primary font-medium">• CA2 Remote Signing</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-semibold border border-amber-200">
                  Chờ ký
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary text-white text-xs font-semibold shadow-xs">
                  <span>Ký ngay</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </div>

            {/* Document Row 2: Electronic Invoice - Result "Đã ký" */}
            <div className="rounded-xl border border-border bg-white p-2.5 sm:p-3 shadow-xs hover:border-primary/40 transition-colors flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 border border-emerald-100">
                  <Receipt className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-foreground truncate">
                    Hoa_don_GTGT_0028491.xml
                  </div>
                  <div className="text-[11px] text-muted-foreground truncate flex items-center gap-1.5">
                    <span>Chứng từ điện tử mẫu</span>
                    <span>• Chữ ký số hợp lệ</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-semibold border border-emerald-200 flex items-center gap-1">
                  <Check className="h-3 w-3" />
                  <span>Đã ký</span>
                </span>
              </div>
            </div>
          </div>

          {/* Workbench Verification Footer Bar */}
          <div className="rounded-lg bg-surface/80 border border-border/80 px-3 py-2 flex items-center justify-between text-[10px] sm:text-[11px] text-muted-foreground font-mono">
            <span className="flex items-center gap-1.5 truncate">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">Chứng thư số công cộng CA2 • Nghị định 130/2018/NĐ-CP</span>
            </span>
            <span className="text-slate-400 shrink-0 pl-1">[Minh họa]</span>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* LAYER 2: SMARTPHONE FRAME (Official Sanitized CA2 Remote Signing Screen) */}
      {/* ========================================================= */}
      <div
        className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-3 w-[180px] sm:w-[195px] mx-auto sm:mx-0 rounded-[26px] border-4 border-slate-800 bg-slate-900 p-1 shadow-2xl ring-1 ring-white/20 z-20 transition-transform duration-300 hover:scale-102"
        data-visual="smartphone-mockup"
      >
        <div className="relative rounded-[20px] overflow-hidden bg-white border border-border/60 aspect-[400/665]">
          <Image
            src="/images/official/ca2-remote-signing-screen.webp"
            alt="Giao diện ứng dụng CA2 Remote Signing trên điện thoại: đăng nhập bằng mã PIN hoặc Face ID (tài khoản mẫu đã che dữ liệu cá nhân)"
            width={400}
            height={867}
            priority
            sizes="(max-width: 640px) 180px, 195px"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      {/* ========================================================= */}
      {/* LAYER 3: FLOATING CARDS (Verified / Neutral Labels Only) */}
      {/* ========================================================= */}

      {/* Floating Card 1: Thông báo ký số (Kết quả: "Ký số thành công") - Top Left */}
      <div
        className="absolute -top-3 sm:-top-5 -left-1 sm:-left-5 rounded-xl border border-emerald-200/90 bg-white/95 backdrop-blur-md p-2 sm:p-2.5 shadow-xl shadow-emerald-500/10 flex items-center gap-2.5 z-20 animate-floating-card-1 max-w-[200px] sm:max-w-xs"
        role="status"
        aria-label="Thông báo kết quả ký số"
      >
        <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200">
          <CheckCircle2 className="h-4 w-4" />
        </div>
        <div className="min-w-0 text-left">
          <div className="text-[11px] sm:text-xs font-bold text-foreground flex items-center gap-1">
            <span>Ký số thành công</span>
            <span className="text-[8px] font-mono text-emerald-700 bg-emerald-50 px-1 rounded font-semibold">ĐÃ KÝ</span>
          </div>
          <div className="text-[9px] sm:text-[10px] text-muted-foreground truncate">
            Trạng thái văn bản (Minh họa)
          </div>
        </div>
      </div>

      {/* Floating Card 2: Thẻ chứng thư số mẫu - Bottom Left */}
      <div
        className="hidden sm:flex absolute -bottom-4 left-4 rounded-xl border border-blue-200/90 bg-white/95 backdrop-blur-md p-2.5 shadow-xl shadow-primary/10 items-start gap-2 z-20 animate-floating-card-2 max-w-[220px]"
        role="region"
        aria-label="Thông tin chứng thư số minh họa"
      >
        <div className="h-7 w-7 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 border border-primary/20 mt-0.5">
          <Lock className="h-3.5 w-3.5" />
        </div>
        <div className="min-w-0 text-left space-y-0.5">
          <div className="text-[10px] sm:text-[11px] font-bold text-foreground leading-tight flex items-center justify-between gap-1">
            <span>Chứng thư số CA2</span>
            <span className="text-[8px] font-mono px-1 rounded bg-slate-100 text-slate-500">Minh họa</span>
          </div>
          <div className="text-[9px] font-mono text-muted-foreground truncate">
            Serial: 00:00:00:00:00
          </div>
          <div className="text-[8px] font-mono text-primary-700 font-semibold truncate">
            Thuê bao: NGUYỄN VĂN MẪU
          </div>
        </div>
      </div>

      {/* Floating Card 3: Phương thức đăng nhập khớp ảnh ứng dụng thật - Top Right */}
      <div
        className="hidden sm:flex absolute -top-4 right-6 rounded-xl border border-primary/20 bg-white/95 backdrop-blur-md p-2 shadow-lg shadow-primary/5 items-center gap-2 z-10 max-w-[210px]"
        role="status"
        aria-label="Phương thức xác thực trên ứng dụng"
      >
        <div className="h-6 w-6 rounded-md bg-primary-50 text-primary flex items-center justify-center shrink-0">
          <ShieldCheck className="h-3.5 w-3.5" />
        </div>
        <div className="min-w-0 text-left">
          <div className="text-[10px] font-bold text-foreground flex items-center gap-1">
            <span>Xác thực ứng dụng</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="text-[8px] text-muted-foreground truncate font-mono">
            Đăng nhập Face ID • Mã PIN
          </div>
        </div>
      </div>
    </div>
  );
}
