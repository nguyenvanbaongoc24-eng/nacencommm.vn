import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark" | "auto";
  className?: string;
  height?: number;
}

/**
 * Official Nacencomm Logo component.
 * Uses the exact brand asset from LOGO.jpg (symbol N + "Nacencomm" wordmark).
 * Strict guidelines:
 * - NO artificial shield icon or code-built typography.
 * - NO CA2 badge/chip alongside the logo.
 * - Height: 32-36px desktop, 28px mobile.
 * - Safe zone around logo preserved.
 */
export function BrandLogo({
  variant = "light",
  className = "",
  height = 34,
}: BrandLogoProps) {
  const isDark = variant === "dark";
  const logoSrc = isDark ? "/brand/nacencomm-logo-white.svg" : "/brand/nacencomm-logo.svg";
  const calculatedWidth = Math.round(height * 5.524);

  return (
    <div className={`inline-flex items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoSrc}
        alt="Nacencomm Logo"
        width={calculatedWidth}
        height={height}
        className="h-7 sm:h-[34px] w-auto block shrink-0 select-none"
      />
    </div>
  );
}
