"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import {
  FileText,
  Bell,
  ScanFace,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  Lock,
  Wifi,
} from "lucide-react";

interface StepInfo {
  number: string;
  title: string;
  subtitle: string;
  detail: string;
  icon: React.ReactNode;
}

const STEPS: StepInfo[] = [
  {
    number: "01",
    title: "Tiếp nhận văn bản",
    subtitle: "Khởi tạo hợp đồng",
    detail: "Tài liệu điện tử được tải lên hệ thống và tạo chuỗi mã băm bảo mật SHA-256.",
    icon: <FileText className="h-4 w-4 text-primary shrink-0" />,
  },
  {
    number: "02",
    title: "Gửi yêu cầu ký",
    subtitle: "Thông báo tức thì",
    detail: "Thông báo đẩy gửi an toàn đến ứng dụng CA2 Remote Signing trên điện thoại người ký.",
    icon: <Bell className="h-4 w-4 text-amber-500 shrink-0" />,
  },
  {
    number: "03",
    title: "Xác thực danh tính",
    subtitle: "Face ID / PIN cá nhân",
    detail: "Người ký xác thực sinh trắc học Face ID hoặc vân tay để mở khóa chứng thư số.",
    icon: <ScanFace className="h-4 w-4 text-indigo-500 shrink-0" />,
  },
  {
    number: "04",
    title: "Hoàn tất ký số",
    subtitle: "Đã ký & Đóng dấu TSA",
    detail: "Khóa ký thực thi tại HSM Cloud, đóng dấu thời gian chống chối bỏ, tài liệu có giá trị pháp lý.",
    icon: <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />,
  },
];

const STEP_DURATION = 6000; // 6 seconds per step as requested

export function SigningMomentSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-reset to Step 1 whenever the user scrolls down into this section
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let wasOutOfView = true;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          if (wasOutOfView) {
            // User scrolled into view -> Always reset to Step 1 (index 0)
            setCurrentStep(0);
            wasOutOfView = false;
          }
          setIsIntersecting(true);
        } else {
          wasOutOfView = true;
          setIsIntersecting(false);
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // 6-second auto-advancing step runner
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % STEPS.length);
    }, STEP_DURATION);
  }, []);

  useEffect(() => {
    if (!isIntersecting) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    startTimer();

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isIntersecting, currentStep, startTimer]);

  const handleSelectStep = (idx: number) => {
    setCurrentStep(idx);
    startTimer();
  };

  const handleReplay = () => {
    setCurrentStep(0);
    startTimer();
  };

  return (
    <section
      ref={sectionRef}
      id="signing-moment-demo"
      className="snap-section py-8 sm:py-12 lg:py-16 bg-gradient-to-b from-surface/60 via-white to-surface/40 border-b border-border/80 flex flex-col justify-center h-auto max-h-none lg:max-h-[calc(100svh-var(--header-h,72px))] min-h-0 lg:min-h-[540px]"
      aria-labelledby="demo-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8 space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Quy trình ký số di động</span>
          </div>
          <h2
            id="demo-heading"
            className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-foreground tracking-tight"
          >
            Một chữ ký số diễn ra như thế nào?
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Trải nghiệm 4 bước ký số từ xa an toàn và hợp pháp với xác thực sinh trắc học Face ID & mã PIN cá nhân (tự động chuyển sau mỗi 6 giây)
          </p>
        </div>

        {/* 2-Column Responsive Layout: Left Phone Mockup, Right 4 Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center max-w-5xl mx-auto min-w-0">
          {/* Column 1: iPhone 17 Pro Max Mockup (Left - 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center min-w-0">
            {/* iPhone Frame Container (Exact ratio 389/800 = 0.48625, max-h 70vh) */}
            <div className="relative aspect-[389/800] h-[410px] sm:h-[460px] lg:h-[490px] max-h-[70vh] w-auto flex items-center justify-center shrink-0 drop-shadow-2xl">
              {/* Full Screen Content Layer (Covers 100% of the active display without chops or gaps) */}
              <div className="absolute top-[1.2%] bottom-[1.2%] left-[2.8%] right-[2.8%] rounded-[46px] overflow-hidden bg-slate-950 flex flex-col z-10 select-none">
                {/* Unified iOS Status Bar (Adapts smoothly to step theme) */}
                <div
                  className={`relative z-30 pt-3 pb-1.5 px-6 flex items-center justify-between text-[11px] font-semibold border-b shrink-0 transition-colors duration-300 ${
                    currentStep === 2
                      ? "bg-slate-900/95 text-white/90 border-white/10"
                      : "bg-slate-50/95 text-slate-800 border-slate-200/60"
                  }`}
                >
                  <span className="font-mono tracking-tight font-bold">9:41</span>
                  <div className="flex items-center gap-1.5">
                    <Wifi className="h-3 w-3" />
                    <span className="text-[9px] font-bold font-mono">5G</span>
                    <div className={`w-5 h-2.5 rounded-sm border p-0.5 flex items-center ${
                      currentStep === 2 ? "border-white/80" : "border-slate-700"
                    }`}>
                      <div className={`h-full w-full rounded-2xs ${
                        currentStep === 2 ? "bg-white/80" : "bg-slate-700"
                      }`} />
                    </div>
                  </div>
                </div>

                {/* Sub-header: App Title Bar */}
                <div
                  className={`relative z-30 px-4 py-1.5 border-b flex items-center justify-between text-xs shrink-0 transition-colors duration-300 ${
                    currentStep === 2
                      ? "bg-slate-950/90 text-white border-white/10"
                      : "bg-slate-100/90 text-navy border-slate-200/80"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-[11px]">
                    <span className="h-2 w-2 rounded-full bg-accent-cyan" />
                    <span>CA2 Remote Signing</span>
                  </div>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border ${
                    currentStep === 2
                      ? "bg-white/10 text-accent-cyan border-accent-cyan/30"
                      : "bg-emerald-50 text-emerald-700 border-emerald-200"
                  }`}>
                    <Lock className="h-2.5 w-2.5 text-accent-cyan" />
                    TT 16/2019/TT-BTTTT
                  </span>
                </div>

                {/* 4 Step Screen Views: Full bleed inside screen frame */}
                <div className="relative flex-1 min-w-0 w-full overflow-hidden bg-white text-slate-800 flex flex-col">
                  {/* Step 0: Document Info */}
                  <div
                    className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-b from-white via-slate-50 to-blue-50/30 transition-opacity duration-500 ease-out"
                    style={{
                      opacity: currentStep === 0 ? 1 : 0,
                      pointerEvents: currentStep === 0 ? "auto" : "none",
                    }}
                  >
                    <div className="space-y-3 text-center my-auto min-w-0">
                      <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary mx-auto flex items-center justify-center border border-primary/20 shadow-xs">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div className="font-bold text-navy text-sm sm:text-base leading-tight px-1">
                        Hợp đồng Dịch vụ Số #2026/CA2
                      </div>
                      <p className="text-xs text-slate-600 leading-snug px-2">
                        Văn bản điện tử sẵn sàng ký số trực tiếp qua ứng dụng di động
                      </p>
                      <div className="bg-white border border-slate-200 rounded-xl p-2.5 text-[11px] text-slate-600 font-mono shadow-xs max-w-[210px] mx-auto min-w-0 space-y-1 text-left">
                        <div className="flex justify-between text-slate-600 text-[10px]">
                          <span>Định dạng:</span>
                          <span className="font-bold text-slate-700">PDF/A-1b</span>
                        </div>
                        <div className="flex justify-between text-slate-600 text-[10px]">
                          <span>Mã băm SHA-256:</span>
                          <span className="text-primary font-bold">8f4a29...e05b</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-center pb-2">
                      <span
                        data-chip="true"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-primary border border-blue-200 text-xs font-bold whitespace-nowrap shadow-xs"
                      >
                        <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                        Chờ xác nhận từ người ký
                      </span>
                    </div>
                  </div>

                  {/* Step 1: Push Notification */}
                  <div
                    className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-b from-amber-50/40 via-white to-amber-50/20 transition-opacity duration-500 ease-out"
                    style={{
                      opacity: currentStep === 1 ? 1 : 0,
                      pointerEvents: currentStep === 1 ? "auto" : "none",
                    }}
                  >
                    <div className="space-y-3 text-center my-auto min-w-0">
                      <div className="h-12 w-12 rounded-2xl bg-amber-100 text-amber-700 mx-auto flex items-center justify-center border border-amber-300 shadow-xs">
                        <Bell className="h-6 w-6 animate-bounce" />
                      </div>
                      <div className="font-bold text-navy text-sm sm:text-base leading-tight px-1">
                        Yêu cầu ký số mới nhận được
                      </div>
                      <p className="text-xs text-slate-600 leading-snug px-2">
                        Hệ thống CA2 Remote Signing gửi thông báo bảo mật đến điện thoại
                      </p>
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-950 font-medium space-y-1 text-left max-w-[210px] mx-auto shadow-xs min-w-0">
                        <div className="font-bold text-amber-900 flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-amber-500" />
                          Thời hạn phê duyệt:
                        </div>
                        <div className="font-mono text-amber-800 font-bold text-sm">Còn 14 phút 50 giây</div>
                      </div>
                    </div>
                    <div className="text-center pb-2">
                      <span
                        data-chip="true"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold whitespace-nowrap shadow-md"
                      >
                        Yêu cầu mới • Chạm để mở
                      </span>
                    </div>
                  </div>

                  {/* Step 2: Real App UI Face ID Verification */}
                  <div
                    className="absolute inset-0 transition-opacity duration-500 ease-out bg-slate-900"
                    style={{
                      opacity: currentStep === 2 ? 1 : 0,
                      pointerEvents: currentStep === 2 ? "auto" : "none",
                    }}
                  >
                    <div className="relative h-full w-full">
                      <Image
                        src="/images/solutions/ui-remote-signing-form.webp"
                        alt="Giao diện xác thực Face ID trên ứng dụng CA2 Remote Signing"
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 640px) 260px, 340px"
                      />
                      {/* Biometric Scan Overlay HUD */}
                      <div className="absolute inset-0 bg-navy/40 backdrop-blur-[1.5px] flex flex-col items-center justify-center p-4">
                        <div className="px-4 py-3 rounded-2xl bg-white/95 shadow-2xl border border-white flex flex-col items-center gap-2 max-w-[200px] text-center">
                          <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <ScanFace className="h-7 w-7 text-primary animate-pulse" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-navy whitespace-nowrap">
                              Xác thực Face ID
                            </div>
                            <div className="text-[10px] text-emerald-600 font-semibold whitespace-nowrap mt-0.5">
                              Đang nhận diện khuôn mặt...
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Digital Stamp (ĐÃ KÝ SỐ – CHỨNG THƯ HỢP LỆ) */}
                  <div
                    className="absolute inset-0 p-4 flex flex-col justify-between bg-gradient-to-b from-emerald-50/50 via-white to-emerald-50/30 transition-opacity duration-500 ease-out"
                    style={{
                      opacity: currentStep === 3 ? 1 : 0,
                      pointerEvents: currentStep === 3 ? "auto" : "none",
                    }}
                  >
                    <div className="space-y-3 text-center my-auto min-w-0">
                      {/* Official Digital Stamp Box */}
                      <div className="border-2 border-emerald-600 rounded-2xl p-3 bg-emerald-50/90 shadow-md text-center space-y-1.5 max-h-[175px] overflow-hidden">
                        <div className="flex items-center justify-center gap-1.5 text-emerald-700">
                          <CheckCircle2 className="h-5 w-5 shrink-0" />
                          <span className="font-extrabold text-xs sm:text-sm leading-tight tracking-tight uppercase whitespace-nowrap">
                            ĐÃ KÝ SỐ HỢP LỆ
                          </span>
                        </div>
                        <div className="text-[11px] font-bold text-navy truncate">
                          NGUYỄN VĂN A — TỔNG GIÁM ĐỐC
                        </div>
                        <div className="text-[10px] text-emerald-800 font-mono flex items-center justify-center gap-1 truncate">
                          <span>CA2 ROOT CA</span>
                          <span>•</span>
                          <span>TSA 2026</span>
                        </div>
                      </div>

                      {/* Key-Value Details */}
                      <div className="bg-white border border-slate-200 rounded-xl p-2.5 text-[11px] text-slate-700 space-y-1 text-left min-w-0 shadow-xs">
                        <div className="flex items-center justify-between gap-1 min-w-0">
                          <span className="text-slate-600 shrink-0 text-[10px]">Trạng thái:</span>
                          <span className="font-bold text-emerald-600 truncate text-[11px] whitespace-nowrap">
                            Chứng thư hợp pháp
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1 min-w-0">
                          <span className="text-slate-600 shrink-0 text-[10px]">Dấu thời gian:</span>
                          <span className="font-mono text-slate-700 truncate text-[10px]">
                            2026-11-16 00:45:00
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-center pb-2">
                      <span
                        data-chip="true"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold whitespace-nowrap shadow-md"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Ký số hoàn tất thành công
                      </span>
                    </div>
                  </div>
                </div>

                {/* Native iOS Home Indicator Bar */}
                <div className="relative z-30 py-2 bg-slate-50 border-t border-slate-200/50 flex justify-center shrink-0">
                  <div className="w-28 h-1 bg-slate-400/80 rounded-full" />
                </div>
              </div>

              {/* Hardware Mockup Layer on Top (Precise physical bezel, Dynamic Island, and glass reflections) */}
              <Image
                src="/images/mockups/iphone-17-pro-max.webp"
                alt="Khung điện thoại iPhone 17 Pro Max"
                fill
                className="pointer-events-none object-contain z-20"
                priority
                sizes="(max-width: 640px) 260px, 340px"
              />
            </div>

            <p className="text-[10px] text-slate-500 mt-2 text-center italic">
              Minh họa giao diện ứng dụng CA2 Remote Signing trên iOS
            </p>
          </div>

          {/* Column 2: 4-Step Interactive Flow (Right - 7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-2.5 min-w-0">
            {STEPS.map((step, idx) => {
              const isActive = idx === currentStep;
              const isPast = idx < currentStep;

              return (
                <div
                  key={step.number}
                  onClick={() => handleSelectStep(idx)}
                  className={`relative p-3 sm:p-3.5 rounded-xl border transition-all duration-300 cursor-pointer flex items-start gap-3 min-w-0 overflow-hidden ${
                    isActive
                      ? "bg-white border-primary shadow-lg ring-1 ring-primary/30"
                      : isPast
                        ? "bg-white/80 border-slate-200 hover:border-slate-300"
                        : "bg-slate-50/70 border-slate-200/60 opacity-80 hover:opacity-100"
                  }`}
                >
                  {/* 6-second countdown progress bar for active step */}
                  {isActive && (
                    <div
                      key={`progress-${idx}`}
                      className="absolute bottom-0 left-0 h-1 bg-primary z-10 transition-all"
                      style={{
                        animation: "stepProgress 6000ms linear forwards",
                      }}
                    />
                  )}

                  {/* Step Number / Icon Badge */}
                  <div
                    className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs transition-colors ${
                      isActive
                        ? "bg-primary text-white shadow-sm"
                        : isPast
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                          : "bg-slate-100 text-slate-700 border border-slate-200"
                    }`}
                  >
                    {isPast ? <CheckCircle2 className="h-4 w-4" /> : step.icon}
                  </div>

                  {/* Step Content with ellipsis & clamp */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 min-w-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-[11px] font-mono text-slate-600 shrink-0 font-semibold">
                          Bước {step.number}
                        </span>
                        <span className="text-slate-300 shrink-0">•</span>
                        <h3 className="font-bold text-xs sm:text-sm text-navy truncate">
                          {step.title}
                        </h3>
                      </div>
                      <span
                        className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0 transition-colors ${
                          isActive
                            ? "bg-primary text-white font-bold"
                            : isPast
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {isActive ? "Đang xử lý (6s)" : isPast ? "Đã xong" : "Chờ"}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-snug mt-1 line-clamp-2">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Replay & Hint Bar */}
            <div className="flex items-center justify-between pt-1.5 text-xs">
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold transition-colors shadow-xs whitespace-nowrap text-xs cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-primary" />
                <span>Xem lại từ Bước 1</span>
              </button>
              <span className="text-[11px] text-slate-500 italic truncate max-w-[280px]">
                Tự động chuyển bước sau mỗi 6 giây
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
