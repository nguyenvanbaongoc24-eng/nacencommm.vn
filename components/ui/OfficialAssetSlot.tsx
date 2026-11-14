import React from "react";
import { Camera } from "lucide-react";

interface OfficialAssetSlotProps {
  title: string;
  category?: "product" | "person" | "hardware" | "certificate";
  aspectRatio?: "16/9" | "4/3" | "1/1" | "3/2";
  recommendedSize?: string;
  description?: string;
  className?: string;
}

export function OfficialAssetSlot({
  title,
  category,
  aspectRatio = "16/9",
  recommendedSize = "1200 x 675 px",
  description = "Chờ hình ảnh chụp chính thức từ bộ phận thương hiệu Nacencomm",
  className = "",
}: OfficialAssetSlotProps) {
  const aspectClass = {
    "16/9": "aspect-[16/9]",
    "4/3": "aspect-[4/3]",
    "1/1": "aspect-square",
    "3/2": "aspect-[3/2]",
  }[aspectRatio];

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-slate-50/80 p-4 flex flex-col items-center justify-center text-center select-none transition-colors hover:bg-slate-100/80 ${aspectClass} ${className}`}
      data-asset-placeholder="official-needed"
      data-asset-category={category || "product"}
      role="figure"
      aria-label={`Vị trí chờ ảnh chính thức: ${title}`}
    >
      <div className="space-y-2 max-w-sm px-2">
        {/* Status Badge */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-200 text-slate-700 text-[11px] font-bold tracking-wider border border-slate-300">
          <Camera className="h-3.5 w-3.5 text-slate-600" />
          <span>CẦN ẢNH CHÍNH THỨC</span>
        </div>

        {/* Title */}
        <div className="text-xs sm:text-sm font-semibold text-slate-800">
          {title}
        </div>

        {/* Specs & Description */}
        <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
          {description}
        </p>

        {/* Technical requirement pill */}
        <div className="inline-block text-[10px] text-slate-500 bg-white/80 px-2 py-0.5 rounded border border-slate-200">
          Chuẩn: <span className="font-mono">{recommendedSize}</span> • PNG/WebP Alpha
        </div>
      </div>
    </div>
  );
}
