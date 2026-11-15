import React from "react";

// Shared style: Isometric 30°, transparent background, Palette: Navy #0A1B3D, Blue #0B5FFF, Cyan #19C2D8

export function RemoteSigningVector({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Minh họa chữ ký số từ xa qua điện thoại di động"
    >
      <defs>
        <linearGradient id="phoneBodyGrad" x1="60" y1="20" x2="180" y2="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0A1B3D" />
        </linearGradient>
        <linearGradient id="phoneScreenGrad" x1="75" y1="35" x2="165" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B5FFF" />
          <stop offset="100%" stopColor="#0A1B3D" />
        </linearGradient>
        <linearGradient id="cloudGrad" x1="0" y1="0" x2="60" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#19C2D8" />
          <stop offset="100%" stopColor="#0B5FFF" />
        </linearGradient>
      </defs>

      {/* Ambient Floor Shadow (Transparent) */}
      <ellipse cx="120" cy="155" rx="75" ry="18" fill="#0A1B3D" fillOpacity="0.08" />

      {/* Cloud HSM Sync Lines */}
      <path d="M60 70C60 55 80 45 95 50C102 38 120 38 128 46C138 42 152 48 152 60" stroke="#0B5FFF" strokeWidth="2" strokeDasharray="3 3" strokeOpacity="0.5" />

      {/* Smartphone Chassis in Isometric Angle */}
      <rect x="75" y="24" width="90" height="132" rx="16" fill="url(#phoneBodyGrad)" stroke="#334155" strokeWidth="2" />
      {/* Screen */}
      <rect x="81" y="32" width="78" height="116" rx="10" fill="url(#phoneScreenGrad)" />

      {/* Dynamic Island Speaker */}
      <rect x="105" y="28" width="30" height="3" rx="1.5" fill="#475569" />

      {/* Screen Interface: Biometric Shield & Key */}
      <circle cx="120" cy="75" r="22" fill="#0A1B3D" fillOpacity="0.5" stroke="#19C2D8" strokeWidth="1.5" />
      <path d="M120 62L110 67V77C110 83 114 88 120 90C126 88 130 83 130 77V67L120 62Z" fill="#19C2D8" fillOpacity="0.2" stroke="#19C2D8" strokeWidth="1.75" />
      <path d="M116 76L119 79L125 73" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Biometric Waves */}
      <path d="M102 75C102 65 109 57 120 57C131 57 138 65 138 75" stroke="#19C2D8" strokeWidth="1" strokeDasharray="2 2" strokeOpacity="0.6" />
      <path d="M96 75C96 61 106 50 120 50C134 50 144 61 144 75" stroke="#19C2D8" strokeWidth="1" strokeDasharray="2 2" strokeOpacity="0.3" />

      {/* Mobile Text Card on Screen */}
      <rect x="87" y="105" width="66" height="12" rx="3" fill="#FFFFFF" fillOpacity="0.15" />
      <rect x="91" y="109" width="32" height="4" rx="2" fill="#FFFFFF" />
      <rect x="87" y="122" width="66" height="16" rx="4" fill="#0B5FFF" />
      <text x="120" y="133" fontFamily="system-ui" fontSize="8" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
        KÝ SỐ TỪ XA
      </text>

      {/* Floating Cloud Node Top Right */}
      <g transform="translate(160, 30)">
        <rect width="44" height="26" rx="6" fill="#FFFFFF" stroke="#D8E0EC" strokeWidth="1" filter="drop-shadow(0 2px 4px rgba(10,27,61,0.06))" />
        <circle cx="12" cy="13" r="5" fill="#19C2D8" fillOpacity="0.2" />
        <circle cx="12" cy="13" r="2.5" fill="#19C2D8" />
        <rect x="22" y="9" width="16" height="3" rx="1.5" fill="#0A1B3D" />
        <rect x="22" y="15" width="10" height="2.5" rx="1" fill="#64748B" />
      </g>
    </svg>
  );
}

export function UsbTokenVector({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Minh họa thiết bị phần cứng ký số USB Token PKI"
    >
      <defs>
        <linearGradient id="usbBodyGrad" x1="70" y1="50" x2="190" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="50%" stopColor="#0A1B3D" />
          <stop offset="100%" stopColor="#0A1B3D" />
        </linearGradient>
        <linearGradient id="goldConnectorGrad" x1="40" y1="70" x2="80" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Ambient Floor Shadow (Transparent) */}
      <ellipse cx="120" cy="155" rx="80" ry="18" fill="#0A1B3D" fillOpacity="0.08" />

      {/* USB Metal Connector Tip (Left) */}
      <g transform="translate(42, 68)">
        <rect width="40" height="44" rx="4" fill="url(#goldConnectorGrad)" stroke="#B45309" strokeWidth="1.5" />
        {/* Metal Contact Cuts */}
        <rect x="8" y="9" width="14" height="8" rx="1.5" fill="#78350F" />
        <rect x="8" y="27" width="14" height="8" rx="1.5" fill="#78350F" />
        {/* Pin Divides */}
        <line x1="28" y1="12" x2="38" y2="12" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.6" />
        <line x1="28" y1="22" x2="38" y2="22" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.6" />
        <line x1="28" y1="32" x2="38" y2="32" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.6" />
      </g>

      {/* Main USB Hardware Body */}
      <rect x="76" y="56" width="118" height="68" rx="12" fill="url(#usbBodyGrad)" stroke="#334155" strokeWidth="2" />
      
      {/* Decorative Bevel Line */}
      <path d="M84 64H182C186 64 188 67 188 71V109C188 113 186 116 182 116H84" stroke="#475569" strokeWidth="1" strokeOpacity="0.5" />

      {/* Status LED */}
      <circle cx="166" cy="90" r="4.5" fill="#19C2D8" />
      <circle cx="166" cy="90" r="8" fill="#19C2D8" fillOpacity="0.25" />

      {/* Lanyard Loop Hole (Right) */}
      <path d="M194 76C198 76 202 82 202 90C202 98 198 104 194 104" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />

      {/* CA2 Logo Printed on Token Body */}
      <g transform="translate(94, 76)">
        <rect width="22" height="26" rx="4" fill="#0B5FFF" />
        <path d="M11 6L5 9V15C5 19 8 22 11 23C14 22 17 19 17 15V9L11 6Z" fill="#FFFFFF" fillOpacity="0.3" />
        <path d="M8 14L10 16L14 11" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="30" y="14" fontFamily="system-ui" fontSize="11" fontWeight="800" fill="#FFFFFF" letterSpacing="0.5">
          CA2
        </text>
        <text x="30" y="23" fontFamily="monospace" fontSize="6.5" fontWeight="600" fill="#94A3B8">
          PKI TOKEN
        </text>
      </g>

      {/* Floating Security Badge Top */}
      <g transform="translate(130, 24)">
        <rect width="68" height="24" rx="6" fill="#FFFFFF" stroke="#D8E0EC" strokeWidth="1" filter="drop-shadow(0 2px 4px rgba(10,27,61,0.06))" />
        <text x="34" y="16" fontFamily="system-ui" fontSize="8.5" fontWeight="bold" fill="#0B5FFF" textAnchor="middle">
          MÃ HÓA PKI
        </text>
      </g>
    </svg>
  );
}

export function HsmServerVector({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Minh họa máy chủ ký số HSM Server doanh nghiệp"
    >
      <defs>
        <linearGradient id="chassisGrad" x1="40" y1="40" x2="200" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0A1B3D" />
        </linearGradient>
      </defs>

      {/* Ambient Floor Shadow (Transparent) */}
      <ellipse cx="120" cy="155" rx="85" ry="18" fill="#0A1B3D" fillOpacity="0.08" />

      {/* Server Rack Unit 1 (Bottom Chassis) */}
      <g transform="translate(35, 96)">
        <rect width="170" height="42" rx="6" fill="url(#chassisGrad)" stroke="#334155" strokeWidth="1.5" />
        {/* Mounting Ears */}
        <rect x="-6" y="8" width="6" height="26" rx="2" fill="#475569" />
        <circle cx="-3" cy="14" r="1.5" fill="#94A3B8" />
        <circle cx="-3" cy="28" r="1.5" fill="#94A3B8" />
        <rect x="170" y="8" width="6" height="26" rx="2" fill="#475569" />
        <circle cx="173" cy="14" r="1.5" fill="#94A3B8" />
        <circle cx="173" cy="28" r="1.5" fill="#94A3B8" />

        {/* HDD / Module Slots */}
        <rect x="12" y="10" width="32" height="22" rx="3" fill="#0A1B3D" stroke="#475569" strokeWidth="1" />
        <rect x="48" y="10" width="32" height="22" rx="3" fill="#0A1B3D" stroke="#475569" strokeWidth="1" />
        <rect x="84" y="10" width="32" height="22" rx="3" fill="#0A1B3D" stroke="#475569" strokeWidth="1" />

        {/* Ventilation Grille */}
        <line x1="124" y1="13" x2="152" y2="13" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="124" y1="18" x2="152" y2="18" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="124" y1="23" x2="152" y2="23" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="124" y1="28" x2="152" y2="28" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 2" />

        {/* Status Indicators */}
        <circle cx="160" cy="16" r="2.5" fill="#12A56B" />
        <circle cx="160" cy="26" r="2.5" fill="#19C2D8" />
      </g>

      {/* Server Rack Unit 2 (Top HSM Cryptographic Core) */}
      <g transform="translate(35, 48)">
        <rect width="170" height="42" rx="6" fill="url(#chassisGrad)" stroke="#475569" strokeWidth="1.5" />
        {/* Mounting Ears */}
        <rect x="-6" y="8" width="6" height="26" rx="2" fill="#475569" />
        <rect x="170" y="8" width="6" height="26" rx="2" fill="#475569" />

        {/* Cryptographic Key Vault Emblem */}
        <rect x="12" y="8" width="26" height="26" rx="5" fill="#0B5FFF" fillOpacity="0.2" stroke="#0B5FFF" strokeWidth="1" />
        <path d="M25 15C22 15 20 17 20 20C20 22 21 24 23 25V28H27V25C29 24 30 22 30 20C30 17 28 15 25 15Z" fill="#19C2D8" />

        {/* Server Label */}
        <text x="46" y="22" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#FFFFFF">
          CA2 HSM SERVER CLUSTER
        </text>
        <text x="46" y="30" fontFamily="monospace" fontSize="6.5" fill="#94A3B8">
          FIPS 140-2 LEVEL 3 • HIGH-SPEED PKI
        </text>

        {/* Activity Lights */}
        <circle cx="148" cy="21" r="3" fill="#19C2D8" />
        <circle cx="148" cy="21" r="6" fill="#19C2D8" fillOpacity="0.3" />
        <circle cx="160" cy="21" r="3" fill="#0B5FFF" />
      </g>

      {/* Floating Performance Tag */}
      <g transform="translate(136, 18)">
        <rect width="76" height="24" rx="6" fill="#FFFFFF" stroke="#D8E0EC" strokeWidth="1" filter="drop-shadow(0 2px 4px rgba(10,27,61,0.06))" />
        <text x="38" y="16" fontFamily="monospace" fontSize="8" fontWeight="bold" fill="#0A1B3D" textAnchor="middle">
          10,000+ KÝ/GIÂY
        </text>
      </g>
    </svg>
  );
}
