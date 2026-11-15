"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  FileText,
  Bell,
  ScanFace,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  Lock,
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

const STEP_DURATION = 2600; // 2.6s per step

export function SigningMomentSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Trigger auto-run once when scrolled into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  // Step runner
  useEffect(() => {
    if (!hasStarted || isCompleted) return;

    timerRef.current = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < STEPS.length - 1) {
          return prev + 1;
        } else {
          setIsCompleted(true);
          if (timerRef.current) clearInterval(timerRef.current);
          return prev;
        }
      });
    }, STEP_DURATION);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hasStarted, isCompleted]);

  const handleReplay = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setCurrentStep(0);
    setIsCompleted(false);
    setHasStarted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="signing-moment-demo"
      className="snap-section py-10 sm:py-14 lg:py-16 bg-gradient-to-b from-surface/60 via-white to-surface/40 border-b border-border/80 scroll-mt-20 flex flex-col justify-center max-h-[calc(100svh-var(--header-h,72px))] min-h-[540px]"
      aria-labelledby="demo-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Heading dạng câu */}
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
            Trải nghiệm 4 bước ký số từ xa an toàn tuyệt đối với xác thực sinh trắc học Face ID & mã PIN cá nhân
          </p>
        </div>

        {/* 2-Column Responsive Layout: Left Phone Mockup, Right 4 Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center max-w-5xl mx-auto min-w-0">
          {/* Column 1: Real iPhone 17 Pro Max Mockup (Left - 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center min-w-0">
            {/* iPhone Frame Container (Exact ratio 389/800 = 0.48625, max-h 70vh) */}
            <div className="relative aspect-[389/800] h-[400px] sm:h-[450px] lg:h-[480px] max-h-[70vh] w-auto flex items-center justify-center shrink-0 drop-shadow-2xl">
              {/* Screen Content Layer (Inside screen bounds: top 1.75%, bottom 1.75%, left 4.37%, right 4.37%) */}
              <div className="absolute top-[1.75%] bottom-[1.75%] left-[4.37%] right-[4.37%] rounded-[34px] sm:rounded-[38px] overflow-hidden bg-slate-900 flex flex-col z-10 pt-11 pb-2">
                {/* Status Bar Space under Dynamic Island */}
                <div className="px-4 py-1 flex items-center justify-between text-[10px] text-white/70 font-mono shrink-0">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <Lock className="h-2.5 w-2.5 text-emerald-400" />
                    <span className="text-[9px] font-sans">CA2</span>
                  </div>
                </div>

                {/* 4 Step Screen Views (Position Absolute + Opacity for Zero Layout Jump) */}
                <div className="relative flex-1 min-w-0 overflow-hidden bg-white text-slate-800">
                  {/* Step 0: Document Info */}
                  <div
                    className="absolute inset-0 p-3 flex flex-col justify-between transition-opacity duration-300 ease-out"
                    style={{
                      opacity: currentStep === 0 ? 1 : 0,
                      pointerEvents: currentStep === 0 ? "auto" : "none",
                    }}
                  >
                    <div className="space-y-2 text-center my-auto min-w-0">
                      <div className="h-10 w-10 rounded-xl bg-blue-50 text-primary mx-auto flex items-center justify-center border border-blue-100 shadow-xs">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="font-bold text-slate-800 text-xs sm:text-sm truncate px-1">
                        Hợp đồng dịch vụ số #HD-2026
                      </div>
                      <p className="text-[11px] text-slate-500 leading-snug px-2">
                        Văn bản điện tử sẵn sàng ký số qua CA2 Remote Signing
                      </p>
                      <div className="flex items-center justify-center gap-1 text-[10px] text-slate-500 font-mono bg-slate-50 border border-slate-200 rounded px-2 py-1 max-w-[190px] mx-auto min-w-0">
                        <span className="shrink-0 text-slate-400">Mã băm:</span>
                        <span className="truncate">8f4a29c1...e05b</span>
                      </div>
                    </div>
                    <div className="text-center pt-2">
                      <span
                        data-chip="true"
                        className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-primary border border-blue-200 text-[10px] font-semibold whitespace-nowrap"
                      >
                        Chờ xác nhận
                      </span>
                    </div>
                  </div>

                  {/* Step 1: Push Notification */}
                  <div
                    className="absolute inset-0 p-3 flex flex-col justify-between transition-opacity duration-300 ease-out"
                    style={{
                      opacity: currentStep === 1 ? 1 : 0,
                      pointerEvents: currentStep === 1 ? "auto" : "none",
                    }}
                  >
                    <div className="space-y-2 text-center my-auto min-w-0">
                      <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 mx-auto flex items-center justify-center border border-amber-200 shadow-xs">
                        <Bell className="h-5 w-5" />
                      </div>
                      <div className="font-bold text-slate-800 text-xs sm:text-sm px-1">
                        Yêu cầu ký số mới
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug px-2">
                        Bạn có 01 tài liệu hợp đồng chờ phê duyệt từ Ban Điều hành.
                      </p>
                      <div className="bg-amber-50/90 border border-amber-200/80 rounded-lg p-2 text-[10px] text-amber-900 font-medium space-y-0.5 text-left max-w-[190px] mx-auto min-w-0">
                        <div className="font-semibold text-amber-800">Thời hạn xác nhận:</div>
                        <div className="font-mono text-amber-700">Còn 14 phút 50 giây</div>
                      </div>
                    </div>
                    <div className="text-center pt-2">
                      <span
                        data-chip="true"
                        className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-semibold whitespace-nowrap"
                      >
                        Yêu cầu mới
                      </span>
                    </div>
                  </div>

                  {/* Step 2: Real App UI Face ID Verification */}
                  <div
                    className="absolute inset-0 transition-opacity duration-300 ease-out bg-slate-900"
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
                        className="object-cover object-top"
                        sizes="(max-width: 640px) 240px, 300px"
                      />
                      {/* Biometric Scan Overlay */}
                      <div className="absolute inset-0 bg-navy/35 backdrop-blur-[1px] flex flex-col items-center justify-center p-3">
                        <div className="px-3.5 py-2.5 rounded-xl bg-white/95 shadow-xl border border-white flex flex-col items-center gap-1.5 max-w-[190px] text-center">
                          <ScanFace className="h-6 w-6 text-primary animate-pulse" />
                          <span className="text-[11px] font-bold text-navy whitespace-nowrap">
                            Xác thực Face ID
                          </span>
                          <span className="text-[9px] text-slate-500 whitespace-nowrap">
                            Đang quét sinh trắc học...
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Digital Stamp (ĐÃ KÝ SỐ – CHỨNG THƯ HỢP LỆ) */}
                  <div
                    className="absolute inset-0 p-3 flex flex-col justify-between transition-opacity duration-300 ease-out"
                    style={{
                      opacity: currentStep === 3 ? 1 : 0,
                      pointerEvents: currentStep === 3 ? "auto" : "none",
                    }}
                  >
                    <div className="space-y-2 text-center my-auto min-w-0">
                      {/* Official Digital Stamp Box */}
                      <div className="border-2 border-emerald-600 rounded-xl p-2.5 bg-emerald-50/80 shadow-xs text-center space-y-1 max-h-[160px] overflow-hidden">
                        <div className="flex items-center justify-center gap-1 text-emerald-700">
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          <span className="font-extrabold text-[11px] leading-tight tracking-tight uppercase whitespace-nowrap">
                            ĐÃ KÝ SỐ HỢP LỆ
                          </span>
                        </div>
                        <div className="text-[9px] font-bold text-navy truncate">
                          NGUYỄN VĂN A — TỔNG GIÁM ĐỐC
                        </div>
                        <div className="text-[9px] text-emerald-800 font-mono flex items-center justify-center gap-1 truncate">
                          <span>CA2 ROOT CA</span>
                          <span>•</span>
                          <span>TSA 2026</span>
                        </div>
                      </div>

                      {/* Key-Value Details */}
                      <div className="bg-slate-50 border border-slate-200/90 rounded-lg p-2 text-[10px] text-slate-600 space-y-1 text-left min-w-0">
                        <div className="flex items-center justify-between gap-1 min-w-0">
                          <span className="text-slate-400 shrink-0">Trạng thái:</span>
                          <span className="font-bold text-emerald-600 truncate whitespace-nowrap">
                            Chứng thư hợp pháp
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-1 min-w-0">
                          <span className="text-slate-400 shrink-0">Thời gian:</span>
                          <span className="font-mono text-slate-700 truncate">
                            2026-11-15 19:45:00
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-center pt-2">
                      <span
                        data-chip="true"
                        className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold whitespace-nowrap shadow-xs"
                      >
                        Hoàn tất
                      </span>
                    </div>
                  </div>
                </div>

                {/* Home Indicator Bar */}
                <div className="py-1 flex justify-center shrink-0">
                  <div className="w-20 h-1 bg-white/40 rounded-full" />
                </div>
              </div>

              {/* Hardware Mockup Layer on Top (Transparent Screen in Mockup Reveals Screen Below) */}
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
              Minh họa giao diện ứng dụng CA2 Remote Signing
            </p>
          </div>

          {/* Column 2: 4-Step Interactive Flow (Right - 7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center gap-2 sm:gap-2.5 min-w-0">
            {STEPS.map((step, idx) => {
              const isActive = idx === currentStep;
              const isPast = idx < currentStep;

              return (
                <div
                  key={step.number}
                  onClick={() => setCurrentStep(idx)}
                  className={`relative p-2.5 sm:p-3 rounded-xl border transition-all duration-200 cursor-pointer flex items-start gap-3 min-w-0 ${
                    isActive
                      ? "bg-white border-primary shadow-md ring-1 ring-primary/20"
                      : isPast
                        ? "bg-white/80 border-slate-200 hover:border-slate-300"
                        : "bg-slate-50/70 border-slate-200/60 opacity-75 hover:opacity-100"
                  }`}
                >
                  {/* Step Number / Icon Badge */}
                  <div
                    className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 font-bold text-xs ${
                      isActive
                        ? "bg-primary text-white shadow-xs"
                        : isPast
                          ? "bg-emerald-50 text-emerald-600 border border-emerald-200"
                          : "bg-slate-100 text-slate-500 border border-slate-200"
                    }`}
                  >
                    {isPast ? <CheckCircle2 className="h-4 w-4" /> : step.icon}
                  </div>

                  {/* Step Content with ellipsis & clamp */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 min-w-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-[11px] font-mono text-slate-400 shrink-0">
                          Bước {step.number}
                        </span>
                        <span className="text-slate-300 shrink-0">•</span>
                        <h3 className="font-bold text-xs sm:text-sm text-navy truncate">
                          {step.title}
                        </h3>
                      </div>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${
                          isActive
                            ? "bg-primary/10 text-primary"
                            : isPast
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {isActive ? "Đang xử lý" : isPast ? "Đã xong" : "Chờ"}
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-xs text-slate-600 leading-snug mt-0.5 line-clamp-2">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Replay Button */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold transition-colors shadow-xs whitespace-nowrap text-xs cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Xem lại quy trình</span>
              </button>
              <span className="text-[10px] text-slate-500 italic truncate max-w-[280px]">
                Ký số an toàn trên thiết bị di động
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
