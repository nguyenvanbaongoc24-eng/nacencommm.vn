"use client";

import { AlertCircle, PhoneCall, MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";

interface LeadErrorFallbackProps {
  message: string;
  theme?: "light" | "dark";
}

/**
 * Hiển thị thông báo lỗi khi gửi /api/leads thất bại (503 / mất mạng),
 * giữ nguyên dữ liệu người dùng đã nhập và cung cấp kênh liên hệ trực tiếp từ lib/company.ts.
 */
export function LeadErrorFallback({ message, theme = "light" }: LeadErrorFallbackProps) {
  const isDark = theme === "dark";

  return (
    <div
      role="alert"
      className={`rounded-xl border p-3.5 space-y-2.5 text-xs ${
        isDark
          ? "border-rose-400/40 bg-rose-500/15 text-rose-100"
          : "border-destructive/30 bg-destructive/10 text-destructive"
      }`}
    >
      <div className="flex items-start gap-2 font-medium">
        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
        <span>{message}</span>
      </div>

      <div
        className={`flex flex-wrap items-center gap-2 pt-2 border-t ${
          isDark ? "border-rose-300/25 text-white" : "border-destructive/20 text-foreground"
        }`}
      >
        <span className="font-semibold">
          Gọi {COMPANY_INFO.hotline.display} hoặc nhắn Zalo ngay:
        </span>
        <a
          href={COMPANY_INFO.hotline.href}
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-bold transition-colors ${
            isDark
              ? "bg-white/15 text-accent-cyan hover:bg-white/25"
              : "bg-primary text-white hover:bg-primary-hover"
          }`}
        >
          <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Gọi {COMPANY_INFO.hotline.display}</span>
        </a>
        <a
          href={COMPANY_INFO.socials.zalo.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-bold transition-colors ${
            isDark
              ? "bg-sky-500/25 text-sky-100 hover:bg-sky-500/35"
              : "bg-sky-600 text-white hover:bg-sky-700"
          }`}
        >
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Nhắn Zalo ngay</span>
        </a>
      </div>
    </div>
  );
}
