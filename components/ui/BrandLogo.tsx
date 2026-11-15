import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark" | "auto";
  className?: string;
  height?: number;
  showCa2Chip?: boolean;
}

/**
 * Official Nacencomm Logo component.
 * Uses the exact brand asset from LOGO.jpg (symbol N + "Nacencomm" wordmark).
 * Strict guidelines:
 * - NO artificial shield icon or code-built typography.
 * - NO overlapping CA2 badge on the letter M.
 * - Height: 32-36px desktop, 28px mobile.
 * - Safe zone around logo preserved.
 */
export function BrandLogo({
  variant = "light",
  className = "",
  height = 34,
  showCa2Chip = false,
}: BrandLogoProps) {
  const isDark = variant === "dark";
  const logoSrc = isDark ? "/brand/nacencomm-logo-white.svg" : "/brand/nacencomm-logo.svg";
  const calculatedWidth = Math.round(height * 5.524);

  return (
    <div className={`inline-flex items-center gap-4 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoSrc}
        alt="Nacencomm Logo"
        width={calculatedWidth}
        height={height}
        className="h-7 sm:h-[34px] w-auto block shrink-0 select-none"
      />
      {showCa2Chip && (
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold tracking-wider uppercase ml-1 ${
            isDark
              ? "bg-white/10 text-accent-cyan border border-white/20"
              : "bg-primary-50 text-primary border border-primary/20"
          }`}
        >
          CA2
        </span>
      )}
    </div>
  );
}
