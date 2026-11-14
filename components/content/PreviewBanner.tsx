"use client";

import React, { useState } from "react";
import { Eye, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PreviewBannerProps {
  isPreview?: boolean;
  onExit?: () => void;
  className?: string;
}

export function PreviewBanner({
  isPreview = false,
  onExit,
  className,
}: PreviewBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (!isPreview || dismissed) {
    return null;
  }

  const handleExit = () => {
    if (onExit) {
      onExit();
    } else {
      setDismissed(true);
      // Nếu có query param preview=true, cho phép xóa khỏi URL an toàn ở client
      if (typeof window !== "undefined" && window.location.search.includes("preview=")) {
        const url = new URL(window.location.href);
        url.searchParams.delete("preview");
        window.location.href = url.pathname + (url.search ? url.search : "");
      }
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "sticky top-0 z-50 w-full bg-amber-500/95 text-amber-950 shadow-md backdrop-blur-xs transition-transform",
        "border-b border-amber-600/30 px-4 py-2 text-xs sm:text-sm font-medium",
        className,
      )}
    >
      <div className="container mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-md bg-amber-950/15 px-2 py-0.5 text-xs font-semibold text-amber-950 uppercase tracking-wide">
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            Bản nháp
          </span>
          <p className="line-clamp-1">
            Đang xem bản nháp, chưa xuất bản (Nội dung CMS có thể chưa được kiểm duyệt).
          </p>
        </div>

        <button
          type="button"
          onClick={handleExit}
          className="inline-flex items-center gap-1 rounded-md bg-amber-950 text-amber-50 hover:bg-amber-900 px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-amber-950 shrink-0"
        >
          <span>Thoát xem trước</span>
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default PreviewBanner;
