"use client";

import { useEffect, useRef, useState } from "react";
import { formatVnd } from "@/data/pricing";

interface AnimatedPriceProps {
  value: number;
  className?: string;
  durationMs?: number;
}

/**
 * Hiển thị số tiền VNĐ với hiệu ứng chuyển số mượt (≤ 320ms), dùng tabular-nums,
 * tự động bỏ hiệu ứng khi người dùng bật prefers-reduced-motion.
 */
export function AnimatedPrice({
  value,
  className = "",
  durationMs = 280,
}: AnimatedPriceProps) {
  const [displayValue, setDisplayValue] = useState<number>(value);
  const prevValueRef = useRef<number>(value);

  useEffect(() => {
    const startVal = prevValueRef.current;
    if (startVal === value) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      prevValueRef.current = value;
      const frame = requestAnimationFrame(() => setDisplayValue(value));
      return () => cancelAnimationFrame(frame);
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(startVal + (value - startVal) * eased);
      setDisplayValue(next);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevValueRef.current = value;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      prevValueRef.current = value;
    };
  }, [value, durationMs]);

  return (
    <span className={`tabular-nums ${className}`} data-price-value={value}>
      {formatVnd(displayValue)}
    </span>
  );
}
