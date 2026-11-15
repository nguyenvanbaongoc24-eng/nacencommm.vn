"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  FileText,
  Smartphone,
  ScanFace,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  Lock,
  Clock,
  Sparkles,
} from "lucide-react";

type SigningStep = 1 | 2 | 3 | 4;

export function SigningMomentDemo() {
  const [currentStep, setCurrentStep] = useState<SigningStep>(1);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const timerRef = useRef<NodeJS.Timeout[]>([]);

  const clearAllTimers = () => {
    timerRef.current.forEach((t) => clearTimeout(t));
    timerRef.current = [];
  };

  useEffect(() => {
    const t1 = setTimeout(() => setCurrentStep(2), 1200);
    const t2 = setTimeout(() => setCurrentStep(3), 2500);
    const t3 = setTimeout(() => {
      setCurrentStep(4);
      setIsPlaying(false);
    }, 3800);

    timerRef.current = [t1, t2, t3];
    return () => {
      timerRef.current.forEach((t) => clearTimeout(t));
      timerRef.current = [];
    };
  }, []);

  const handleReplay = () => {
    clearAllTimers();
    setCurrentStep(1);
    setIsPlaying(true);

    const t1 = setTimeout(() => setCurrentStep(2), 1200);
    const t2 = setTimeout(() => setCurrentStep(3), 2500);
    const t3 = setTimeout(() => {
      setCurrentStep(4);
      setIsPlaying(false);
    }, 3800);

    timerRef.current = [t1, t2, t3];
  };

  return (
    <div
      className="relative w-full max-w-xl mx-auto lg:max-w-none select-none"
      data-visual="hero-signing-moment"
    >
      {/* Background Subtle Security Glow */}
      <div
        className="absolute -inset-4 bg-gradient-to-tr from-primary/10 via-accent-cyan/10 to-transparent blur-2xl rounded-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Container Card */}
      <div className="relative rounded-2xl border border-border bg-white shadow-xl shadow-navy/5 overflow-hidden">
        {/* Top Header & Replay Control */}
        <div className="flex items-center justify-between border-b border-border bg-[#F8FAFC] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 font-mono text-[11px] font-semibold text-slate-500">
              demo.ca2.vn/ky-so-tu-xa
            </span>
          </div>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-navy hover:text-primary bg-white border border-border shadow-xs hover:border-primary/40 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            title="Xem lại quy trình ký số"
          >
            <RotateCcw className={`h-3.5 w-3.5 text-primary ${isPlaying ? "animate-spin" : ""}`} />
            <span>Xem lại</span>
          </button>
        </div>

        {/* 4-Step Progress Indicator */}
        <div className="bg-surface border-b border-border px-3 sm:px-4 py-2.5">
          <div className="grid grid-cols-4 gap-1.5 sm:gap-2 text-center">
            <div
              className={`pb-1 border-b-2 text-[10px] sm:text-[11px] font-medium transition-all ${
                currentStep >= 1
                  ? "border-primary text-primary font-bold"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              1. Hợp đồng
            </div>
            <div
              className={`pb-1 border-b-2 text-[10px] sm:text-[11px] font-medium transition-all ${
                currentStep >= 2
                  ? "border-primary text-primary font-bold"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              2. Yêu cầu
            </div>
            <div
              className={`pb-1 border-b-2 text-[10px] sm:text-[11px] font-medium transition-all ${
                currentStep >= 3
                  ? "border-accent-cyan text-[#0891b2] font-bold"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              3. Face ID/PIN
            </div>
            <div
              className={`pb-1 border-b-2 text-[10px] sm:text-[11px] font-medium transition-all ${
                currentStep >= 4
                  ? "border-accent-green text-accent-green font-bold"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              4. Đã ký số
            </div>
          </div>
        </div>

        {/* Interactive Workspace Area */}
        <div className="p-3.5 sm:p-6 bg-gradient-to-b from-white to-surface/40 min-h-[380px] flex flex-col justify-between relative">
          {/* Document Content View */}
          <div className="relative rounded-xl border border-border/80 bg-white p-3.5 sm:p-5 shadow-xs">
            {/* Header of simulated document */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-border/60 pb-3 mb-3">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 border border-primary/10">
                  <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-foreground">
                    Hợp đồng Dịch vụ Công nghệ #2026/CA2
                  </h3>
                  <div className="text-[10px] sm:text-[11px] text-muted-foreground font-mono flex items-center gap-2 mt-0.5">
                    <span>Định dạng: PDF/A-1b</span>
                    <span>• 1.2 MB</span>
                  </div>
                </div>
              </div>

              {/* Status Tag */}
              <div className="self-start sm:self-auto">
                {currentStep < 4 ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                    <Clock className="h-3 w-3" />
                    <span>Chờ xác thực ký</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold bg-emerald-50 text-accent-green border border-emerald-200 animate-stamp">
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent-green" />
                    <span>ĐÃ KÝ SỐ HỢP LỆ</span>
                  </span>
                )}
              </div>
            </div>

            {/* Document Body Skeleton Mockup */}
            <div className="space-y-2 py-1 text-xs text-muted-foreground leading-relaxed">
              <div className="flex justify-between text-[11px] font-medium border-b border-slate-100 pb-1">
                <span>Bên A: Tập đoàn Công nghệ Doanh nghiệp</span>
                <span>MST: 0101234567</span>
              </div>
              <div className="flex justify-between text-[11px] font-medium border-b border-slate-100 pb-1">
                <span>Bên B: Công ty Cổ phần Thẻ Nacencomm</span>
                <span>Mã CA: CA2 Public Root</span>
              </div>
              <p className="text-[11px] text-slate-500 pt-1">
                Hai bên đồng thuận ký số văn bản thông qua giải pháp Remote Signing theo tiêu chuẩn eIDAS và Luật Giao dịch điện tử.
              </p>
            </div>

            {/* Stamp Overlay: Appears dramatically on Step 4 ("Khoảnh Khắc Ký") */}
            {currentStep >= 4 && (
              <div className="mt-4 p-3 rounded-lg border-2 border-accent-green bg-emerald-50/70 text-accent-green animate-stamp flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-full bg-accent-green text-white flex items-center justify-center shrink-0 shadow-sm">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <div className="font-heading text-xs font-black tracking-wider uppercase text-accent-green">
                      ĐÃ KÝ SỐ — CHỨNG THƯ HỢP LỆ
                    </div>
                    <div className="text-[10px] font-mono text-emerald-800 font-medium">
                      Ký bởi: NGUYỄN VĂN MẪU • CA2 Root CA
                    </div>
                  </div>
                </div>
                <div className="text-right font-mono text-[9px] text-emerald-700 hidden sm:block">
                  <div>TSA RFC 3161</div>
                  <div>SHA-256 / RSA</div>
                </div>
              </div>
            )}
          </div>

          {/* Smartphone Verification Drawer / Floating Device */}
          <div className="mt-3">
            <div className="rounded-xl border border-border bg-slate-900 text-white p-3.5 shadow-lg flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {/* Device Icon / Avatar */}
                <div className="h-9 w-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                  {currentStep === 1 && <Smartphone className="h-4 w-4 text-slate-400" />}
                  {currentStep === 2 && <Smartphone className="h-4 w-4 text-primary animate-bounce" />}
                  {currentStep === 3 && <ScanFace className="h-4 w-4 text-accent-cyan" />}
                  {currentStep === 4 && <CheckCircle2 className="h-4 w-4 text-accent-green" />}
                </div>

                <div className="text-left">
                  <div className="text-xs font-bold flex items-center gap-1.5">
                    {currentStep === 1 && <span className="text-slate-300">Sẵn sàng nhận lệnh ký từ xa</span>}
                    {currentStep === 2 && (
                      <span className="text-white flex items-center gap-1">
                        <Sparkles className="h-3 w-3 text-amber-400" />
                        Điện thoại nhận yêu cầu ký số
                      </span>
                    )}
                    {currentStep === 3 && (
                      <span className="text-accent-cyan flex items-center gap-1">
                        <Lock className="h-3 w-3" />
                        Đang quét Face ID & mã PIN...
                      </span>
                    )}
                    {currentStep === 4 && (
                      <span className="text-accent-green">
                        Xác thực danh tính số thành công
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] font-mono text-slate-400">
                    {currentStep === 1 && "Ứng dụng CA2 Remote Signing kết nối Cloud HSM"}
                    {currentStep === 2 && "Văn bản: Hop_dong_2026.pdf (Cần xác thực)"}
                    {currentStep === 3 && "Sinh trắc học hợp lệ • Mở khóa chứng thư số CA2"}
                    {currentStep === 4 && "Khóa bí mật đã ký niêm phong tài liệu"}
                  </div>
                </div>
              </div>

              {/* State Pill */}
              <div className="shrink-0">
                {currentStep === 1 && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-400">
                    Sẵn sàng
                  </span>
                )}
                {currentStep === 2 && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-primary text-white font-bold">
                    Yêu cầu mới
                  </span>
                )}
                {currentStep === 3 && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#19C2D8]/20 text-accent-cyan border border-accent-cyan/40 font-bold">
                    Đang quét...
                  </span>
                )}
                {currentStep === 4 && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-accent-green border border-accent-green/50 font-bold">
                    Hoàn tất
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Cryptographic Proof Verification Footer */}
          <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-muted-foreground px-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="h-3 w-3 text-primary" />
              <span>Tiêu chuẩn X.509 • TSA RFC 3161</span>
            </span>
            <span className="text-slate-400">Mẫu minh họa giao diện</span>
          </div>
        </div>
      </div>
    </div>
  );
}
