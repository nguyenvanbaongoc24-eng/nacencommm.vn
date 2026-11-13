"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, Home, Headphones } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Ghi log bảo mật phía client console mà không lộ thông tin ra UI
    console.error("Lỗi tải trang:", error.digest || error.message);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center text-destructive shadow-xs">
          <AlertCircle className="h-8 w-8" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-destructive uppercase">
            Gián đoạn tải nội dung
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
            Không thể tải nội dung
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Hệ thống đang gặp gián đoạn kết nối tạm thời khi nạp dữ liệu. Vui lòng thử lại sau vài giây hoặc liên hệ bộ phận hỗ trợ nếu sự cố kéo dài.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors shadow-xs cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Thử lại</span>
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm font-semibold hover:bg-muted transition-colors"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Trang chủ</span>
          </Link>
        </div>

        <div className="pt-4 border-t border-border flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <Link
            href={SITE_CONFIG.supportUrl}
            className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
          >
            <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Trung tâm hỗ trợ</span>
          </Link>
          <span>•</span>
          <a
            href={SITE_CONFIG.hotlineTel}
            className="hover:text-primary font-medium transition-colors"
          >
            Hotline kỹ thuật: {SITE_CONFIG.hotline}
          </a>
        </div>
      </div>
    </div>
  );
}
