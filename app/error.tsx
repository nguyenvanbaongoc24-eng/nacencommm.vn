"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, Home, Headphones } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[AppError]", error.digest || error.message);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-16 text-foreground">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive/10 text-destructive">
          <AlertCircle className="h-8 w-8" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Không thể tải nội dung trang
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Hệ thống gặp gián đoạn tạm thời khi kết nối dữ liệu. Quý khách vui lòng thử lại hoặc quay về trang chủ.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Thử lại</span>
          </button>
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted sm:w-auto"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Về trang chủ</span>
          </Link>
        </div>
        <div className="flex items-center justify-center gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
          <Link href="/support" className="inline-flex items-center gap-1.5 hover:text-primary">
            <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Trung tâm hỗ trợ</span>
          </Link>
          <span>•</span>
          <a href={COMPANY_INFO.hotline.href} className="font-medium hover:text-primary">
            Hotline: {COMPANY_INFO.hotline.display}
          </a>
        </div>
      </div>
    </div>
  );
}
