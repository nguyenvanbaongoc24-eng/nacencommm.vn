import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Khung chứa chuẩn toàn hệ thống: max-width 1280px, padding ngang 16 / 24 / 32px
 * đảm bảo mép trái thẳng hàng xuyên suốt từ Header, các section tới Footer.
 */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      data-layout-container="true"
      className={`mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}
