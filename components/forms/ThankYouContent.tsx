"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, PhoneCall, Home, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function ThankYouContent() {
  const searchParams = useSearchParams();
  const ref = searchParams?.get("ref") || "";
  const type = searchParams?.get("type") || "consult";
  const product = searchParams?.get("product") || "";

  useEffect(() => {
    const payload = {
      event: "lead_submitted",
      lead_ref: ref,
      form_type: type,
      product_slug: product,
    };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    window.dispatchEvent(new CustomEvent("nacencomm:lead_submitted", { detail: payload }));
  }, [ref, type, product]);

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-8 sm:p-10 text-center shadow-sm space-y-6">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
          Cảm ơn quý khách đã gửi yêu cầu
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Thông tin liên hệ của quý khách đã được hệ thống Nacencomm CA2 ghi nhận thành công. Chuyên viên tư vấn sẽ liên hệ hỗ trợ trong thời gian sớm nhất.
        </p>
      </div>

      {ref && (
        <div className="inline-block rounded-xl border border-border bg-surface px-4 py-2.5 text-xs text-muted-foreground">
          Mã yêu cầu của quý khách:{" "}
          <span className="font-mono font-bold text-foreground">{ref}</span>
        </div>
      )}

      <div className="rounded-xl border border-primary/20 bg-primary-50/60 p-4 text-sm text-foreground">
        Cần hỗ trợ khẩn cấp? Gọi ngay tổng đài 24/7:{" "}
        <a href={COMPANY_INFO.hotline.href} className="inline-flex items-center gap-1 font-bold text-primary hover:underline">
          <PhoneCall className="h-4 w-4" aria-hidden="true" />
          <span>{COMPANY_INFO.hotline.display}</span>
        </a>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <Link
          href="/"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover transition-colors"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Về trang chủ</span>
        </Link>
        <Link
          href="/solution"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-border bg-background px-6 py-2.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
        >
          <span>Khám phá giải pháp</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
