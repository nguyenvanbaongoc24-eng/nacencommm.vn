"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Snowflake } from "lucide-react";

const STORAGE_KEY = "nacencomm_snow_enabled";

interface FlakeSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  durationSec: number;
  delaySec: number;
  opacity: number;
  driftDir: "left" | "right";
  desktopOnly: boolean;
  isCrystal: boolean;
}

/**
 * Danh sách 32 bông tuyết xác định (deterministic — không dùng Math.random khi render
 * để tránh lệch hydration). Mobile hiển thị 18 hạt, desktop 32 hạt.
 */
const SNOWFLAKES: readonly FlakeSpec[] = Array.from({ length: 32 }, (_, idx) => {
  // Golden-ratio distribution để phân bố đều ngang màn hình mà vẫn tự nhiên
  const leftPct = Number((((idx * 38.1966 + 4.5) % 96) + 2).toFixed(2));
  const sizeBucket = idx % 4;
  const sizePx = sizeBucket === 0 ? 4 : sizeBucket === 1 ? 5.5 : sizeBucket === 2 ? 7 : 9;
  const durationSec = Number((12 + ((idx * 7) % 11) + (idx % 3) * 0.7).toFixed(1));
  const delaySec = Number((-((idx * 1.93) % durationSec)).toFixed(2));
  const opacity = sizeBucket === 0 ? 0.55 : sizeBucket === 1 ? 0.7 : sizeBucket === 2 ? 0.8 : 0.85;
  return {
    id: idx,
    leftPct,
    sizePx,
    durationSec,
    delaySec,
    opacity,
    driftDir: idx % 2 === 0 ? "right" : "left",
    desktopOnly: idx >= 18,
    isCrystal: sizeBucket === 3,
  };
});

/**
 * Kiểm tra xem hiệu ứng Noel có đang bật theo biến môi trường hoặc lịch mùa lễ (15/12 – 02/01) hay không.
 */
function isSeasonActiveClient(): boolean {
  const envFlag = (process.env.NEXT_PUBLIC_SEASONAL_SNOW || "auto").trim().toLowerCase();
  if (envFlag === "false" || envFlag === "0" || envFlag === "off") return false;
  if (envFlag === "true" || envFlag === "1" || envFlag === "on") return true;

  const now = new Date();
  const month = now.getMonth() + 1; // 1..12
  const day = now.getDate();
  return (month === 12 && day >= 15) || (month === 1 && day <= 2);
}

type SnowSnapshot = "ssr" | "off-season" | "reduced" | "enabled" | "disabled";

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const mq =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  const onMediaChange = () => callback();
  mq?.addEventListener?.("change", onMediaChange);
  return () => {
    listeners.delete(callback);
    mq?.removeEventListener?.("change", onMediaChange);
  };
}

function notify() {
  listeners.forEach((cb) => cb());
}

function getClientSnapshot(): SnowSnapshot {
  if (typeof window === "undefined") return "ssr";
  if (!isSeasonActiveClient()) return "off-season";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "reduced";
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "0") return "disabled";
  } catch {
    // Bỏ qua nếu trình duyệt chặn storage
  }
  return "enabled";
}

function getServerSnapshot(): SnowSnapshot {
  return "ssr";
}

export function SeasonalSnowfall() {
  const pathname = usePathname();
  const state = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  if (state === "ssr" || state === "off-season" || state === "reduced") {
    return null;
  }

  const isEnabled = state === "enabled";
  const isPricingPage = pathname?.startsWith("/bang-gia");

  const handleToggle = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, isEnabled ? "0" : "1");
    } catch {
      // Bỏ qua khi storage bị chặn
    }
    notify();
  };

  return (
    <>
      {isEnabled && (
        <div
          data-testid="seasonal-snow-overlay"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
        >
          {SNOWFLAKES.map((flake) => (
            <span
              key={flake.id}
              className={`seasonal-flake ${
                flake.driftDir === "right"
                  ? "seasonal-flake-right"
                  : "seasonal-flake-left"
              } ${flake.desktopOnly ? "hidden md:block" : "block"}`}
              style={{
                left: `${flake.leftPct}%`,
                width: `${flake.sizePx}px`,
                height: `${flake.sizePx}px`,
                opacity: flake.opacity,
                animationDuration: `${flake.durationSec}s`,
                animationDelay: `${flake.delaySec}s`,
              }}
            >
              {flake.isCrystal ? (
                <svg
                  viewBox="0 0 12 12"
                  className="h-full w-full text-white drop-shadow-[0_0_1px_rgba(11,95,255,0.45)]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                >
                  <path d="M6 1v10M1 6h10M2.5 2.5l7 7M9.5 2.5l-7 7" />
                </svg>
              ) : (
                <span className="block h-full w-full rounded-full bg-white/95 ring-1 ring-[#7FA8FF]/45" />
              )}
            </span>
          ))}
        </div>
      )}

      {/* Nút nhỏ tắt/bật hiệu ứng tuyết rơi (>= 44px, không che thanh CTA mobile trên /bang-gia) */}
      <button
        type="button"
        data-testid="seasonal-snow-toggle"
        onClick={handleToggle}
        aria-pressed={isEnabled}
        aria-label={isEnabled ? "Tắt hiệu ứng tuyết rơi" : "Bật hiệu ứng tuyết rơi"}
        title={isEnabled ? "Tắt hiệu ứng tuyết rơi" : "Bật hiệu ứng tuyết rơi"}
        className={`fixed left-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/15 bg-card/95 text-navy shadow-[0_2px_8px_rgba(10,27,61,0.12)] backdrop-blur-xs transition-colors hover:border-primary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
          isPricingPage ? "bottom-20 lg:bottom-5" : "bottom-5"
        }`}
      >
        <Snowflake
          className={`h-4 w-4 transition-opacity ${
            isEnabled ? "text-primary opacity-100" : "text-muted-foreground opacity-60"
          }`}
          aria-hidden="true"
        />
      </button>
    </>
  );
}
