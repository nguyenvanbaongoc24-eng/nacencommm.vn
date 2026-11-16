"use client";

import React, { useSyncExternalStore } from "react";
import Image from "next/image";
import type { ContentPartner } from "@/lib/content/types";

export interface PartnerMarqueeProps {
  partners: ContentPartner[];
  emptyMessage?: string;
  className?: string;
}

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function PartnerLogoCard({ partner }: { partner: ContentPartner }) {
  const logoSrc = partner.logoUrl || "/brand/nacencomm-symbol.svg";

  const cardContent = (
    <div className="group relative flex items-center justify-center h-20 sm:h-22 w-44 sm:w-52 px-5 py-3 rounded-xl border border-slate-200/90 bg-white shadow-2xs hover:shadow-md hover:border-primary/40 transition-all duration-300">
      <div className="relative w-full h-full flex items-center justify-center">
        <Image
          src={logoSrc}
          alt={partner.name}
          width={160}
          height={60}
          className="max-h-12 w-auto max-w-[85%] object-contain filter grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 select-none"
          loading="lazy"
        />
      </div>
      <span className="sr-only">{partner.name}</span>
    </div>
  );

  if (partner.websiteUrl) {
    return (
      <a
        href={partner.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary rounded-xl"
        aria-label={`Truy cập trang web của ${partner.name} (mở trong tab mới)`}
      >
        {cardContent}
      </a>
    );
  }

  return <div className="focus:outline-hidden">{cardContent}</div>;
}

export function PartnerMarquee({
  partners,
  emptyMessage = "Danh sách đơn vị đang được cập nhật và kiểm duyệt thỏa thuận sử dụng thương hiệu.",
  className = "",
}: PartnerMarqueeProps) {
  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  // If no confirmed partners
  if (!partners || partners.length === 0) {
    return (
      <div className="py-10 text-center text-muted-foreground text-sm border border-dashed border-border/80 rounded-2xl p-8 bg-surface/40">
        <p>{emptyMessage}</p>
        <p className="text-xs text-slate-400 mt-2 font-mono">
          Tuân thủ nguyên tắc bảo mật và quyền sở hữu nhãn hiệu.
        </p>
      </div>
    );
  }

  // Requirement: If count < 6 or user prefers reduced motion -> static grid
  if (partners.length < 6 || isReducedMotion) {
    return (
      <div className={`w-full py-4 ${className}`}>
        <div
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 max-w-4xl mx-auto"
          role="region"
          aria-label="Danh sách đối tác tiêu biểu (lưới tĩnh)"
        >
          {partners.map((partner) => (
            <div key={partner.id} className="shrink-0">
              <PartnerLogoCard partner={partner} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Requirement: >= 6 items -> 2 rows scrolling in opposite directions on desktop, 1 row on mobile
  const half = Math.ceil(partners.length / 2);
  const row1 = partners.slice(0, half);
  const row2 = partners.slice(half);

  // Quadruple items to ensure seamless infinite looping on ultra-wide screens
  const row1Quadrupled = [...row1, ...row1, ...row1, ...row1];
  const row2Quadrupled = [...row2, ...row2, ...row2, ...row2];
  const mobileRowQuadrupled = [...partners, ...partners, ...partners, ...partners];

  return (
    <div className={`relative w-full overflow-hidden mask-marquee py-2 ${className}`}>
      {/* Desktop 2-Row Infinite Reverse Marquee */}
      <div className="hidden md:flex flex-col gap-4">
        {/* Row 1: Left to right scroll */}
        <div
          className="flex gap-4 sm:gap-6 animate-marquee-left marquee-pause"
          aria-hidden="true"
        >
          {row1Quadrupled.map((partner, index) => (
            <div key={`row1-${partner.id}-${index}`} className="shrink-0">
              <PartnerLogoCard partner={partner} />
            </div>
          ))}
        </div>

        {/* Row 2: Right to left scroll */}
        <div
          className="flex gap-4 sm:gap-6 animate-marquee-right marquee-pause"
          aria-hidden="true"
        >
          {row2Quadrupled.map((partner, index) => (
            <div key={`row2-${partner.id}-${index}`} className="shrink-0">
              <PartnerLogoCard partner={partner} />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile 1-Row Infinite Slower Marquee */}
      <div className="flex md:hidden w-full overflow-hidden">
        <div
          className="flex gap-3.5 animate-marquee-left-slow marquee-pause"
          aria-hidden="true"
        >
          {mobileRowQuadrupled.map((partner, index) => (
            <div key={`mobile-${partner.id}-${index}`} className="shrink-0">
              <PartnerLogoCard partner={partner} />
            </div>
          ))}
        </div>
      </div>

      {/* Screen Reader accessible listing */}
      <div className="sr-only">
        <h4>Danh sách đầy đủ các đơn vị:</h4>
        <ul>
          {partners.map((partner) => (
            <li key={`sr-${partner.id}`}>{partner.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
