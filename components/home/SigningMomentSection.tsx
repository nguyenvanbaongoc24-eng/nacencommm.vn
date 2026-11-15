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

const STEP_DURATION = 2400; // 2.4s per step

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
      id="signing-demo"
      ref={sectionRef}
      className="snap-section py-6 sm:py-8 lg:py-10 bg-paper border-b border-slate-200/80 scroll-mt-20 flex flex-col justify-center min-h-0"
      style={{
        maxHeight: "calc(100svh - var(--header-h, 72px))",
      }}
      aria-labelledby="signing-demo-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center">
        {/* Section Header: Compact & Centered */}
        <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-6 space-y-1">
          <div
            data-chip="true"
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold whitespace-nowrap"
          >
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>Trải nghiệm ký số từ xa</span>
          </div>
          <h2
            id="signing-demo-heading"
            className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-navy tracking-tight"
            style={{ textWrap: "balance" }}
          >
            Một chữ ký diễn ra như thế nào?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-snug">
            Phê duyệt và xác thực danh tính điện tử an toàn 4 bước qua CA2 Remote Signing.
          </p>
        </div>

        {/* 2-Column Responsive Layout with min-width: 0 & minmax(0, 1fr) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center max-w-4xl mx-auto w-full min-w-0">
          {/* Column 1: Smartphone Container with Real App Screen (Left - 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center min-w-0">
            {/* Phone CSS Device Frame with fixed compact height */}
            <div className="relative w-[260px] sm:w-[280px] h-[380px] sm:h-[410px] bg-slate-900 rounded-[38px] p-2.5 shadow-xl border-4 border-slate-700/80 ring-1 ring-slate-900/50 flex flex-col shrink-0 min-w-0">
              {/* Dynamic Island Speaker */}
              <div className="w-full flex justify-center py-0.5 shrink-0">
                <div className="w-20 h-3.5 bg-black rounded-full flex items-center justify-center gap-1.5">
                  <div className="h-1 w-1 rounded-full bg-slate-700" />
                  <div className="h-1.5 w-1.5 rounded-full bg-slate-800" />
                </div>
              </div>

              {/* Inner Phone Screen */}
              <div className="relative flex-1 bg-white rounded-[26px] overflow-hidden flex flex-col min-w-0">
                {/* App Mini Header */}
                <div className="px-2.5 py-1.5 bg-slate-100 border-b border-slate-200/80 flex items-center justify-between shrink-0 text-[10px] text-slate-500 min-w-0">
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-semibold text-slate-600 truncate px-1">
                    CA2 Remote Signing
                  </span>
                  <Lock className="h-3 w-3 text-emerald-600 shrink-0" />
                </div>

                {/* Step Views Layered with position: absolute + opacity (Fixed height, no layout jump) */}
                <div className="relative flex-1 min-w-0 overflow-hidden bg-slate-50/50">
                  {/* Step 0: Document Info */}
                  <div
                    className="absolute inset-0 p-3 flex flex-col justify-between transition-opacity duration-300 ease-out"
                    style={{
                      opacity: currentStep === 0 ? 1 : 0,
                      pointerEvents: currentStep === 0 ? "auto" : "none",
                    }}
                  >
                    <div className="space-y-2 text-center my-auto min-w-0">
                      <div className="h-11 w-11 rounded-xl bg-blue-50 text-primary mx-auto flex items-center justify-center border border-blue-100 shadow-sm">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div className="font-bold text-slate-800 text-xs sm:text-sm truncate">
                        Hợp đồng dịch vụ số #HD-2026
                      </div>
                      <p className="text-[11px] text-slate-500 leading-snug">
                        Ký số văn bản điện tử qua CA2 Remote Signing
                      </p>
                      <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-mono bg-white border border-slate-200/80 rounded px-2 py-1 max-w-[200px] mx-auto min-w-0">
                        <span className="shrink-0 text-slate-400">SHA-256:</span>
                        <span className="truncate">8f4a29c1...e05b</span>
                      </div>
                    </div>
                    <div className="text-center">
                      <span
                        data-chip="true"
                        className="inline-block px-2.5 py-0.5 rounded-full bg-blue-50 text-primary border border-blue-200/60 text-[10px] font-semibold whitespace-nowrap"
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
                    <div className="space-y-2.5 text-center my-auto min-w-0">
                      <div className="h-11 w-11 rounded-xl bg-amber-50 text-amber-500 mx-auto flex items-center justify-center border border-amber-200 shadow-sm">
                        <Bell className="h-6 w-6" />
                      </div>
                      <div className="font-bold text-slate-800 text-xs sm:text-sm">
                        Yêu cầu ký số mới
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug px-2">
                        Bạn có 01 tài liệu hợp đồng chờ phê duyệt từ Ban Điều hành.
                      </p>
                      <div className="flex items-center justify-between gap-2 bg-amber-50/90 border border-amber-200/80 rounded-lg px-2.5 py-1.5 text-[10px] text-amber-800 font-medium min-w-0">
                        <span className="shrink-0 font-bold">Thời hạn:</span>
                        <span className="truncate">Còn 14 phút 50 giây</span>
                      </div>
                    </div>
                    <div className="text-center">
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
                    className="absolute inset-0 transition-opacity duration-300 ease-out"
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
                        sizes="280px"
                      />
                      {/* Biometric Scan Overlay */}
                      <div className="absolute inset-0 bg-navy/30 backdrop-blur-[1px] flex flex-col items-center justify-center p-3">
                        <div className="px-3 py-2.5 rounded-xl bg-white/95 shadow-lg border border-white flex flex-col items-center gap-1.5 max-w-[190px] text-center">
                          <ScanFace className="h-6 w-6 text-primary" />
                          <span className="text-[11px] font-bold text-navy whitespace-nowrap">
                            Xác thực sinh trắc học
                          </span>
                          <span className="text-[9px] text-slate-500 whitespace-nowrap">
                            Đang quét Face ID...
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Digital Stamp (ĐÃ KÝ SỐ – CHỨNG THƯ HỢP LỆ) Max 2 lines & <= 340px */}
                  <div
                    className="absolute inset-0 p-3 flex flex-col justify-between transition-opacity duration-300 ease-out"
                    style={{
                      opacity: currentStep === 3 ? 1 : 0,
                      pointerEvents: currentStep === 3 ? "auto" : "none",
                    }}
                  >
                    <div className="space-y-2 text-center my-auto min-w-0">
                      {/* Official Digital Stamp Box */}
                      <div className="border-2 border-emerald-600 rounded-xl p-2.5 bg-emerald-50/70 shadow-sm text-center space-y-1 max-h-[170px] overflow-hidden">
                        <div className="flex items-center justify-center gap-1 text-emerald-700">
                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                          <span className="font-extrabold text-[11px] leading-tight tracking-tight uppercase whitespace-nowrap">
                            ĐÃ KÝ SỐ – HỢP LỆ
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

                      {/* Key-Value Details with truncate */}
                      <div className="bg-white border border-slate-200/90 rounded-lg p-2 text-[10px] text-slate-600 space-y-1 text-left min-w-0">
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

                    <div className="text-center">
                      <span
                        data-chip="true"
                        className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold whitespace-nowrap shadow-sm"
                      >
                        Hoàn tất
                      </span>
                    </div>
                  </div>
                </div>

                {/* Phone Bottom Home Bar */}
                <div className="py-1 flex justify-center shrink-0">
                  <div className="w-20 h-1 bg-slate-300 rounded-full" />
                </div>
              </div>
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
                        ? "bg-primary text-white shadow-sm"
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

            {/* Replay Button & Business Note */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                onClick={handleReplay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold transition-colors shadow-sm whitespace-nowrap text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Xem lại quy trình</span>
              </button>
              <span className="text-[10px] text-slate-500 italic truncate max-w-[280px]">
                Theo chuẩn Luật Giao dịch điện tử 2023
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
