import type { ReactNode } from "react";

interface SectionHeaderProps {
  label?: string;
  icon?: ReactNode;
  title: string;
  description?: string;
  className?: string;
}

/**
 * Tiêu đề section chuẩn: canh mép trái tuyệt đối với Container, độ dài đoạn mô tả <= 65ch,
 * không dùng nhãn in hoa trang trí.
 */
export function SectionHeader({
  label,
  icon,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700">
          {icon}
          <span>{label}</span>
        </div>
      )}
      <h2
        data-section-heading="true"
        className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight"
      >
        {title}
      </h2>
      {description && (
        <p className="max-w-[65ch] text-sm sm:text-base text-muted-foreground leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
