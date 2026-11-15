"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ClipboardList, ShieldCheck, Zap, CheckCircle2 } from "lucide-react";

interface StepItem {
  step: string;
  title: string;
  desc: string;
  image: string;
  imageAlt: string;
  isComplete?: boolean;
}

interface RegistrationStepsData {
  title?: string;
  subtitle?: string;
  steps?: {
    step: string;
    title: string;
    desc: string;
  }[];
}

const DEFAULT_STEPS: StepItem[] = [
  {
    step: "01",
    title: "Chọn giải pháp & Gửi hồ sơ",
    desc: "Điền thông tin doanh nghiệp, mã số thuế và lựa chọn loại chữ ký số phù hợp (Từ xa, USB Token hoặc HSM Server) qua form trực tuyến.",
    image: "/images/process/step-1-submit.webp",
    imageAlt: "Chọn giải pháp và gửi hồ sơ đăng ký chữ ký số trực tuyến",
  },
  {
    step: "02",
    title: "Thẩm định danh tính số",
    desc: "Nacencomm tiến hành xác thực hồ sơ pháp lý và danh tính người đại diện theo đúng quy định cấp phép của cơ quan nhà nước.",
    image: "/images/process/step-2-verify.webp",
    imageAlt: "Thẩm định danh tính số và hồ sơ pháp lý doanh nghiệp",
  },
  {
    step: "03",
    title: "Cấp chứng thư & Kích hoạt",
    desc: "Nhận chứng thư số CA2 hợp lệ, cài đặt ứng dụng hoặc nhận bàn giao USB Token và bắt đầu ký văn bản, hóa đơn điện tử ngay.",
    image: "/images/process/step-3-activate.webp",
    imageAlt: "Cấp chứng thư số CA2 và bàn giao thiết bị kích hoạt sử dụng",
    isComplete: true,
  },
];

export function RegistrationSteps({ data }: { data?: RegistrationStepsData }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    // If already in view or user prefers reduced motion, no need to observe
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const timer = setTimeout(() => setIsInView(true), 0);
      return () => clearTimeout(timer);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const steps: StepItem[] = DEFAULT_STEPS.map((step, idx) => {
    if (data?.steps && data.steps[idx]) {
      return {
        ...step,
        title: data.steps[idx].title || step.title,
        desc: data.steps[idx].desc || step.desc,
      };
    }
    return step;
  });

  const sectionTitle = data?.title || "Đăng ký chữ ký số trong 3 bước";
  const sectionSubtitle =
    data?.subtitle ||
    "Thủ tục thẩm định và kích hoạt chữ ký số tuân thủ nghiêm ngặt quy định của Bộ Thông tin & Truyền thông, nhanh chóng và chuẩn xác.";

  return (
    <section
      ref={sectionRef}
      id="register-steps"
      className="section relative overflow-hidden bg-navy text-white py-16 sm:py-20 lg:py-24 border-y border-white/10"
      data-visual="registration-steps-navy"
    >
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-accent-cyan text-xs font-semibold border border-white/15">
            Quy trình chuẩn mực
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            {sectionTitle}
          </h2>
          <p className="text-base sm:text-lg text-[#C7D2E8] leading-relaxed max-w-2xl mx-auto">
            {sectionSubtitle}
          </p>
        </div>

        {/* 3 Step Cards Grid with Progress Connector */}
        <div className="relative pl-5 sm:pl-6 md:pl-0">
          {/* Desktop Progress Line: 1px cyan 30% passing through behind cards */}
          <div
            className="hidden lg:block absolute top-[42px] left-[16%] right-[16%] h-[1px] bg-white/15 z-0 pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="h-full bg-accent-cyan/50 transition-all duration-1000 ease-out"
              style={{ width: isInView ? "100%" : "0%" }}
            />
          </div>

          {/* Mobile Vertical Progress Line: 1px cyan 30% running down the left */}
          <div
            className="md:hidden absolute top-6 bottom-6 left-1.5 w-[1px] bg-white/15 z-10 pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="w-full bg-accent-cyan/60 transition-all duration-1000 ease-out"
              style={{ height: isInView ? "100%" : "0%" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch relative z-10">
            {steps.map((item, idx) => {
              const isThird = item.isComplete || idx === 2;

              return (
                <div
                  key={item.step}
                  className={`flex flex-col justify-between rounded-2xl p-6 sm:p-7 relative transition-all duration-300 ${
                    isThird
                      ? "bg-navy-900/80 border border-accent-cyan/40 ring-1 ring-accent-cyan/25 shadow-xl shadow-black/30"
                      : "bg-white/[0.04] border border-white/10 shadow-lg shadow-black/20"
                  }`}
                >
                  {/* Mobile connector tick to vertical progress line */}
                  <div
                    className="md:hidden absolute -left-3.5 top-[27px] w-3.5 h-[1px] bg-accent-cyan/40 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div
                    className={`md:hidden absolute -left-[17.5px] top-[24px] h-1.5 w-1.5 rounded-full border border-navy ${
                      isThird ? "bg-accent-cyan" : "bg-white/60"
                    }`}
                    aria-hidden="true"
                  />
                  {/* Top: Icon + Step Counter */}
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`h-11 w-11 rounded-xl flex items-center justify-center border shadow-xs ${
                          isThird
                            ? "bg-accent-cyan/15 border-accent-cyan/30 text-accent-cyan"
                            : "bg-white/10 border-white/15 text-white"
                        }`}
                      >
                        {idx === 0 && <ClipboardList className="h-5 w-5" />}
                        {idx === 1 && <ShieldCheck className="h-5 w-5" />}
                        {idx === 2 && <Zap className="h-5 w-5" />}
                      </div>

                      <div className="flex items-center gap-2">
                        {isThird && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30 text-[11px] font-semibold tracking-wide">
                            <CheckCircle2 className="h-3 w-3 text-accent-cyan" />
                            <span>Hoàn tất</span>
                          </span>
                        )}
                        <span
                          className={`font-mono text-2xl sm:text-3xl font-extrabold ${
                            isThird ? "text-accent-cyan" : "text-white/80"
                          }`}
                        >
                          {item.step}
                        </span>
                      </div>
                    </div>

                    {/* Step Title */}
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
                      {item.title}
                    </h3>

                    {/* Step Description with high contrast on Navy */}
                    <p className="text-xs sm:text-sm text-[#C7D2E8] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  {/* Bottom: Dedicated 16:9 Illustration Frame (flush to bottom) */}
                  <div className="mt-6 pt-2">
                    <div
                      className="w-full aspect-[16/9] rounded-xl overflow-hidden relative flex items-center justify-center bg-navy-950/50 border border-white/5 p-2 sm:p-3"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at center, rgba(30, 58, 106, 0.45) 0%, transparent 70%)",
                      }}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        width={640}
                        height={360}
                        loading="lazy"
                        className={`h-full w-full object-contain relative z-10 ${
                          idx === 2 ? "saturate-[0.88]" : ""
                        }`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
