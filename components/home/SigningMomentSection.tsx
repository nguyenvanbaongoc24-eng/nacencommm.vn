"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FileText,
  Bell,
  ScanFace,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  ArrowRight,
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
    icon: <FileText className="h-5 w-5 text-primary" />,
  },
  {
    number: "02",
    title: "Gửi yêu cầu ký",
    subtitle: "Thông báo tức thì",
    detail: "Thông báo đẩy gửi an toàn đến ứng dụng CA2 Remote Signing trên điện thoại người ký.",
    icon: <Bell className="h-5 w-5 text-amber-500" />,
  },
  {
    number: "03",
    title: "Xác thực danh tính",
    subtitle: "Face ID / PIN cá nhân",
    detail: "Người ký xác thực sinh trắc học Face ID hoặc vân tay để mở khóa chứng thư số.",
    icon: <ScanFace className="h-5 w-5 text-indigo-500" />,
  },
  {
    number: "04",
    title: "Hoàn tất ký số",
    subtitle: "Đã ký & Đóng dấu TSA",
    detail: "Khóa ký thực thi tại HSM Cloud, đóng dấu thời gian chống chối bỏ, tài liệu có giá trị pháp lý.",
    icon: <CheckCircle2 className="h-5 w-5 text-emerald-500" />,
  },
];

const STEP_DURATION = 2200; // 2.2s per step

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
      { threshold: 0.3 },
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
      className="snap-section py-14 sm:py-18 lg:py-20 bg-paper border-b border-slate-200/80 scroll-mt-20 flex flex-col justify-center"
      aria-labelledby="signing-demo-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <p className="text-sm font-semibold text-primary">
            Trải nghiệm trực quan
          </p>
          <h2
            id="signing-demo-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight"
          >
            Một thao tác ký số diễn ra như thế nào?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Quy trình phê duyệt và xác thực danh tính điện tử an toàn 4 bước trên ứng dụng CA2 Remote Signing.
          </p>
        </div>

        {/* 2-Column Responsive Layout: Phone Mockup (Left) vs 4-Step Interactive Flow (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-5xl mx-auto">
          {/* Column 1: Smartphone Container with Real App Screen (Left - 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Phone CSS Device Frame */}
            <div className="relative w-[280px] sm:w-[310px] h-[540px] bg-slate-900 rounded-[44px] p-3 shadow-2xl border-4 border-slate-700/80 ring-1 ring-slate-900/50 flex flex-col">
              {/* Phone Speaker & Dynamic Island */}
              <div className="w-full flex justify-center py-1 shrink-0">
                <div className="w-24 h-4 bg-black rounded-full flex items-center justify-center gap-1.5">
                  <div className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                  <div className="h-2 w-2 rounded-full bg-slate-800" />
                </div>
              </div>

              {/* Inner Phone Screen */}
              <div className="relative flex-1 bg-white rounded-[32px] overflow-hidden flex flex-col">
                {/* Browser/App Mini Header */}
                <div className="px-3 py-2 bg-slate-100 border-b border-slate-200/80 flex items-center justify-between shrink-0 text-[10px] text-slate-500">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-semibold text-slate-600">CA2 Remote Signing</span>
                  <ShieldCheck className="h-3 w-3 text-emerald-600" />
                </div>

                {/* Step-specific Mobile View */}
                <div className="relative flex-1 p-3 flex flex-col justify-between overflow-hidden">
                  {currentStep === 0 && (
                    <div className="space-y-3 animate-fadeIn flex flex-col justify-center h-full text-center p-2">
                      <div className="h-14 w-14 rounded-2xl bg-blue-50 text-primary mx-auto flex items-center justify-center border border-blue-100">
                        <FileText className="h-7 w-7" />
                      </div>
                      <div className="font-bold text-slate-800 text-sm">Hợp đồng dịch vụ số #HD-2026</div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Ký số văn bản điện tử qua CA2 Remote Signing
                      </p>
                      <div className="inline-block mx-auto px-2.5 py-1 rounded bg-slate-100 text-[10px] font-mono text-slate-600">
                        SHA-256: 8f4a...29c1
                      </div>
                    </div>
                  )}

                  {currentStep === 1 && (
                    <div className="space-y-3 animate-fadeIn flex flex-col justify-center h-full text-center p-2">
                      <div className="h-14 w-14 rounded-2xl bg-amber-50 text-amber-500 mx-auto flex items-center justify-center border border-amber-100 animate-bounce">
                        <Bell className="h-7 w-7" />
                      </div>
                      <div className="font-bold text-slate-800 text-sm">Yêu cầu ký số mới</div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        Bạn có 01 tài liệu hợp đồng chờ phê duyệt từ Ban Điều hành.
                      </p>
                      <div className="bg-amber-50/80 border border-amber-200/70 rounded-lg p-2 text-[10px] text-amber-800 font-medium">
                        Hạn xử lý: Trong 15 phút
                      </div>
                    </div>
                  )}

                  {currentStep === 2 && (
                    <div className="relative h-full w-full rounded-xl overflow-hidden animate-fadeIn border border-slate-200">
                      <Image
                        src="/images/solutions/ui-remote-signing-form.webp"
                        alt="Giao diện xác thực Face ID trên ứng dụng CA2 Remote Signing"
                        fill
                        className="object-cover object-top"
                      />
                      {/* Floating Face ID Overlay */}
                      <div className="absolute inset-0 bg-navy/20 backdrop-blur-[1px] flex flex-col items-center justify-center p-4">
                        <div className="p-3.5 rounded-2xl bg-white/95 shadow-xl border border-white flex flex-col items-center gap-2">
                          <ScanFace className="h-8 w-8 text-primary animate-pulse" />
                          <span className="text-xs font-bold text-slate-800">Xác thực Face ID</span>
                          <span className="text-[10px] text-slate-500">Đang quét sinh trắc học...</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {currentStep === 3 && (
                    <div className="space-y-3 animate-fadeIn flex flex-col justify-center h-full text-center p-2">
                      <div className="h-14 w-14 rounded-2xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center border border-emerald-100">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <div className="font-bold text-emerald-700 text-base">ĐÃ KÝ SỐ HỢP LỆ</div>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        Chứng thư số CA2 công cộng đã đóng dấu thời gian thành công.
                      </p>
                      <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-100 text-[10px] text-emerald-800 font-mono text-left space-y-0.5">
                        <div>Thuê bao: NGUYEN VAN A</div>
                        <div>Cấp bởi: CA2 ROOT CA</div>
                        <div>Thời gian: Khóa an toàn 2026</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Phone Bottom Home Bar */}
                <div className="py-2 flex justify-center shrink-0">
                  <div className="w-28 h-1 bg-slate-300 rounded-full" />
                </div>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground mt-3 text-center italic">
              Minh họa giao diện ứng dụng ký số CA2 Remote Signing
            </p>
          </div>

          {/* Column 2: 4-Step Interactive Flow (Right - 7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {STEPS.map((step, idx) => {
              const isActive = idx === currentStep;
              const isPast = idx < currentStep;

              return (
                <div
                  key={step.number}
                  onClick={() => {
                    setCurrentStep(idx);
                    setIsCompleted(idx === STEPS.length - 1);
                  }}
                  className={`cursor-pointer rounded-2xl p-4 sm:p-5 transition-all duration-300 border ${
                    isActive
                      ? "bg-white border-primary shadow-md scale-[1.01]"
                      : isPast
                        ? "bg-white/80 border-slate-200/90 text-slate-600"
                        : "bg-white/40 border-slate-200/50 opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Step Icon Badge */}
                    <div
                      className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-primary text-white shadow-xs"
                          : isPast
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                            : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {isPast ? <CheckCircle2 className="h-5 w-5" /> : step.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-primary">
                            BƯỚC {step.number}
                          </span>
                          <span className="text-slate-300">•</span>
                          <h3 className="font-bold text-foreground text-sm sm:text-base">
                            {step.title}
                          </h3>
                        </div>
                        {isActive && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary-50 text-primary">
                            Đang hiển thị
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Replay Button & CTA */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={handleReplay}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-white hover:bg-slate-50 text-xs font-semibold text-foreground transition-colors shadow-xs"
              >
                <RotateCcw className="h-3.5 w-3.5 text-primary" />
                <span>Xem lại toàn bộ quy trình</span>
              </button>

              <Link
                href="/product/chu-ky-so-tu-xa"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition-colors"
              >
                <span>Xem thông số kỹ thuật Remote Signing</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
