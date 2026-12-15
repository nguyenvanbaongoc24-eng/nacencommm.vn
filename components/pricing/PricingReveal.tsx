"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface PricingRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Hiệu ứng xuất hiện nhẹ khi cuộn lần đầu: opacity 0->1 + translateY 8px->0 (<= 260ms),
 * stagger tối đa 40ms/bước, tôn trọng prefers-reduced-motion và không gây CLS.
 */
export function PricingReveal({
  children,
  delayMs = 0,
  className = "",
}: PricingRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !("IntersectionObserver" in window)) return;

    const rect = el.getBoundingClientRect();
    // Chỉ ẩn và chờ cuộn với các khối nằm dưới khung nhìn ban đầu (giữ LCP = tức thì)
    if (rect.top < window.innerHeight * 0.95) return;

    const rafHide = requestAnimationFrame(() => setVisible(false));
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    observer.observe(el);

    return () => {
      cancelAnimationFrame(rafHide);
      observer.disconnect();
    };
  }, []);

  const clampedDelay = Math.min(160, Math.max(0, delayMs));

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${clampedDelay}ms` : "0ms" }}
      className={`transition-[opacity,transform] duration-250 ease-out will-change-[opacity,transform] ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      } ${className}`}
    >
      {children}
    </div>
  );
}
