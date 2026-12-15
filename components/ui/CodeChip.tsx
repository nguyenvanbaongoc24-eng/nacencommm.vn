interface CodeChipProps {
  code: string;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Chip viền mảnh dùng font mono cho mã gói dịch vụ (RS-CN1y, SP-500, CA2-eI300...).
 * Tối thiểu 12px (text-xs), không dùng cho văn bản tiếng Việt.
 */
export function CodeChip({ code, tone = "light", className = "" }: CodeChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-xs font-medium tracking-tight shrink-0 ${
        tone === "dark"
          ? "border-white/20 bg-white/10 text-white"
          : "border-navy/15 bg-paper text-foreground/80"
      } ${className}`}
    >
      {code}
    </span>
  );
}
