"use client";

import { useRef } from "react";

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: readonly SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: "sm" | "md";
  fullWidth?: boolean;
}

/**
 * Bộ chuyển đối tượng / thời hạn dạng segmented control với thanh trượt transform,
 * hỗ trợ điều hướng phím mũi tên (ArrowLeft / ArrowRight) và đạt vùng bấm >= 44px.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = "md",
  fullWidth = false,
}: SegmentedControlProps<T>) {
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value)
  );

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextIdx = (idx + 1) % options.length;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      nextIdx = (idx - 1 + options.length) % options.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      nextIdx = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      nextIdx = options.length - 1;
    } else {
      return;
    }
    onChange(options[nextIdx].value);
    buttonsRef.current[nextIdx]?.focus();
  };

  const count = options.length;

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`relative inline-grid rounded-xl border border-border bg-paper p-1 ${
        fullWidth ? "w-full" : "w-auto"
      }`}
      style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
    >
      {/* Sliding indicator — chỉ animate transform để đạt 60fps & CLS = 0 */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 bottom-1 left-1 rounded-lg bg-navy shadow-xs transition-transform duration-200 ease-out"
        style={{
          width: `calc((100% - 8px) / ${count})`,
          transform: `translateX(${activeIndex * 100}%)`,
        }}
      />

      {options.map((opt, idx) => {
        const isSelected = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              buttonsRef.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onChange(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative z-10 min-h-[44px] rounded-lg px-3.5 font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap ${
              size === "sm" ? "text-xs sm:text-sm" : "text-sm"
            } ${
              isSelected
                ? "text-white"
                : "text-foreground/80 hover:text-foreground"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
