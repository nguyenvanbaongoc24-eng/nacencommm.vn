"use client";

import { Users, Building, ShieldCheck } from "lucide-react";

export function TrustBanner() {
  return (
    <section className="bg-white border-y border-slate-100 py-6 sm:py-8 shadow-xs" aria-label="Dải tin cậy & Chứng nhận">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Metrics & Identity */}
          <div className="md:col-span-5 flex flex-wrap items-center gap-6 sm:gap-8 justify-start">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-navy tracking-tight">280.000+</div>
                <div className="text-xs text-muted-foreground font-medium">Khách hàng tin dùng</div>
              </div>
            </div>

            <div className="h-8 w-px bg-slate-200 hidden sm:block" />

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary-600 shrink-0">
                <Building className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-navy">Tập đoàn Hanel</div>
                <div className="text-xs text-muted-foreground">Đơn vị thành viên</div>
              </div>
            </div>
          </div>

          {/* Divider on desktop */}
          <div className="hidden md:block md:col-span-1 text-center">
            <div className="h-10 w-px bg-slate-200 mx-auto" />
          </div>

          {/* Trust Marks & International Certifications */}
          <div className="md:col-span-6 flex items-center justify-between sm:justify-end gap-5 sm:gap-8 overflow-x-auto py-1">
            <div className="flex items-center gap-2 shrink-0">
              <ShieldCheck className="h-4 w-4 text-emerald-600 hidden sm:block" />
              <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Chuẩn mực:</span>
            </div>

            <div className="flex items-center gap-6 shrink-0">
              <div className="flex items-center gap-1.5 grayscale hover:grayscale-0 transition-all opacity-85 hover:opacity-100" title="Hệ thống quản lý an toàn thông tin CA2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/trust/ic_iso.png"
                  alt="An toàn thông tin CA2"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </div>

              <div className="flex items-center gap-1.5 grayscale hover:grayscale-0 transition-all opacity-85 hover:opacity-100" title="CMMI Level 3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/trust/cmmi.png"
                  alt="Chứng nhận CMMI"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </div>

              <div className="flex items-center gap-1.5 grayscale hover:grayscale-0 transition-all opacity-85 hover:opacity-100" title="Chuẩn ETSI">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/trust/logo_etsi.png"
                  alt="Chứng nhận ETSI"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </div>

              <div className="flex items-center gap-1.5 grayscale hover:grayscale-0 transition-all opacity-85 hover:opacity-100" title="Quy chuẩn kỹ thuật chữ ký số">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/brand/trust/EU_trust_mark_logo.png"
                  alt="Chứng nhận EU Trust Mark"
                  className="h-7 sm:h-8 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
