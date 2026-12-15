"use client";

import { Suspense } from "react";
import Image from "next/image";
import { PhoneCall, ShieldCheck, Check } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import { LeadForm } from "@/components/forms/LeadForm";

interface ClosingCtaData {
  title?: string;
  description?: string;
  hotlineNote?: string;
}

export function ClosingCta({ data }: { data?: ClosingCtaData }) {
  return (
    <section
      id="consult-form"
      className="snap-section section relative overflow-hidden bg-navy text-white py-18 sm:py-24 lg:py-28"
    >
      {/* Background Subtle Gradient Glow */}
      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-primary/20 blur-[130px] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-accent-cyan/10 blur-[110px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full relative z-10" data-visual="consult-form-grid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: CTA Messaging, Consultant & Hotline (5 cols) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-accent-cyan text-xs font-semibold backdrop-blur border border-white/15 shadow-xs">
              <ShieldCheck className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
              <span>Tư vấn an ninh số &amp; chữ ký điện tử</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-[1.18]">
              {data?.title || "Sẵn sàng chuyển đổi số an toàn với Chữ ký số Nacencomm CA2?"}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              {data?.description ||
                "Để lại thông tin doanh nghiệp, chuyên viên an ninh số của Nacencomm sẽ liên hệ hỗ trợ bạn chọn giải pháp ký số tối ưu nhất."}
            </p>

            {/* Consultant Showcase & Key Commitments */}
            <div className="pt-2 flex flex-col sm:flex-row items-center sm:items-end gap-5">
              <div className="relative shrink-0 flex items-end justify-center">
                <Image
                  src="/images/people/person-consultant-headset.webp"
                  alt="Chuyên viên tư vấn giải pháp chữ ký số Nacencomm CA2"
                  width={200}
                  height={250}
                  className="w-40 sm:w-48 h-auto object-contain object-bottom drop-shadow-2xl"
                  sizes="(max-width: 640px) 160px, 192px"
                />
                <div className="absolute top-4 -left-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 px-3 py-1.5 text-xs text-white shadow-lg">
                  <div className="flex items-center gap-1.5 text-accent-cyan font-bold text-[11px]">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Tư vấn 1:1
                  </div>
                  <div className="text-[10px] text-white/80 mt-0.5">Hỗ trợ tận tâm</div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 pb-2">
                <div className="flex items-center gap-2 text-white font-medium">
                  <Check className="h-4 w-4 text-accent-cyan shrink-0" aria-hidden="true" />
                  <span>Phản hồi trực tiếp trong giờ làm việc</span>
                </div>
                <div className="flex items-center gap-2 text-white font-medium">
                  <Check className="h-4 w-4 text-accent-cyan shrink-0" aria-hidden="true" />
                  <span>Khảo sát nhu cầu &amp; tư vấn gói cước tối ưu</span>
                </div>
                <div className="flex items-center gap-2 text-white font-medium">
                  <Check className="h-4 w-4 text-accent-cyan shrink-0" aria-hidden="true" />
                  <span>Hỗ trợ kỹ thuật và thủ tục cấp phát 24/7</span>
                </div>
              </div>
            </div>

            {/* Hotline Callout */}
            <div className="pt-4 border-t border-white/15 flex items-center gap-3.5">
              <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center text-accent-cyan shrink-0 shadow-xs border border-white/10">
                <PhoneCall className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs text-slate-300 font-medium">Tổng đài tư vấn &amp; Hỗ trợ kỹ thuật 24/7</div>
                <a
                  href={COMPANY_INFO.hotline.href}
                  className="text-xl sm:text-2xl font-black text-accent-cyan hover:underline tracking-wide font-mono"
                >
                  {COMPANY_INFO.hotline.display}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Unified Real LeadForm (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/20 bg-white/[0.07] p-7 sm:p-10 lg:p-12 backdrop-blur-xl shadow-2xl">
              <Suspense fallback={<div className="min-h-[380px] rounded-2xl bg-white/5 animate-pulse" />}>
                <LeadForm
                  formType="consult"
                  theme="dark"
                  submitLabel="Gửi yêu cầu tư vấn ngay"
                  heading="Đăng ký nhận tư vấn giải pháp"
                  subheading="Hoàn thành biểu mẫu dưới đây để nhận báo giá chi tiết và tư vấn trực tiếp từ chuyên viên Nacencomm."
                  redirectToThankYou={true}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
