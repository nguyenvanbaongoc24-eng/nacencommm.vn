import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark" | "auto";
  className?: string;
  height?: number;
}

export function BrandLogo({ variant = "light", className = "h-9 w-auto", height = 36 }: BrandLogoProps) {
  const isDark = variant === "dark";
  const textColor = isDark ? "#FFFFFF" : "#0A1B3D";
  const subColor = isDark ? "#94A3B8" : "#475569";
  const badgeBg = isDark ? "#19C2D8" : "#0B5FFF";
  const badgeText = isDark ? "#0A1B3D" : "#FFFFFF";
  const checkStroke = isDark ? "#FFFFFF" : "#19C2D8";
  const gradStop1 = isDark ? "#19C2D8" : "#0B5FFF";
  const gradStop2 = isDark ? "#0B5FFF" : "#0847C2";

  return (
    <svg
      viewBox="0 0 200 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      height={height}
      className={className}
      aria-label="Nacencomm CA2 Logo"
    >
      <defs>
        <linearGradient id={`shieldGrad-${variant}`} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={gradStop1} />
          <stop offset="100%" stopColor={gradStop2} />
        </linearGradient>
      </defs>

      {/* Shield Icon */}
      <g transform="translate(2, 4)">
        <path
          d="M18 2L3.5 7.5V18.5C3.5 27.5 10 33.5 18 36C26 33.5 32.5 27.5 32.5 18.5V7.5L18 2Z"
          fill={`url(#shieldGrad-${variant})`}
        />
        <path
          d="M18 5L6 9.5V18.5C6 25.5 11.5 30.5 18 32.5C24.5 30.5 30 25.5 30 18.5V9.5L18 5Z"
          fill="#0A1B3D"
          fillOpacity={isDark ? "0.3" : "0.2"}
        />
        <path
          d="M13 18.5L16.5 22L23.5 14.5"
          stroke={checkStroke}
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Typography: NACENCOMM */}
      <text
        x="44"
        y="25"
        fontFamily="var(--font-heading), system-ui, sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="0.5"
        fill={textColor}
      >
        NACENCOMM
      </text>

      {/* CA2 Badge */}
      <rect x="166" y="11" width="30" height="17" rx="4" fill={badgeBg} />
      <text
        x="181"
        y="23.5"
        fontFamily="var(--font-heading), system-ui, sans-serif"
        fontWeight="800"
        fontSize="11"
        fill={badgeText}
        textAnchor="middle"
        letterSpacing="0.5"
      >
        CA2
      </text>

      {/* Subtitle */}
      <text
        x="45"
        y="36"
        fontFamily="var(--font-sans), system-ui, sans-serif"
        fontWeight="600"
        fontSize="8.5"
        letterSpacing="0.8"
        fill={subColor}
      >
        CHỨNG THỰC CHỮ KÝ SỐ
      </text>
    </svg>
  );
}
