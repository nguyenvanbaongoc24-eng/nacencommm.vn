"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import Link from "next/link";
import {
  getAnalyticsConsent,
  getGaMeasurementId,
  setAnalyticsConsent,
} from "@/lib/analytics";

type ConsentState = "granted" | "denied" | "unset" | "ssr";

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function notify() {
  listeners.forEach((cb) => cb());
}

function getClientSnapshot(): ConsentState {
  return getAnalyticsConsent();
}

function getServerSnapshot(): ConsentState {
  return "ssr";
}

/**
 * Nạp Google Analytics 4 có điều kiện:
 * - Nếu không có NEXT_PUBLIC_GA_ID: không render gì và không nạp script.
 * - Nếu có NEXT_PUBLIC_GA_ID: chỉ nạp script sau khi người dùng chủ động đồng ý cookie.
 */
export function Ga4Script() {
  const gaId = getGaMeasurementId();
  const consent = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  if (!gaId || consent === "ssr") {
    return null;
  }

  const handleGrant = () => {
    setAnalyticsConsent("granted");
    notify();
  };

  const handleDeny = () => {
    setAnalyticsConsent("denied");
    notify();
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
            strategy="afterInteractive"
          />
          <Script id="nacencomm-ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', ${JSON.stringify(gaId)}, { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent === "unset" && (
        <aside
          aria-label="Tùy chọn cookie phân tích"
          className="fixed bottom-4 left-4 z-40 max-w-sm rounded-xl border border-border bg-card p-4 shadow-lg"
        >
          <p className="text-xs leading-relaxed text-foreground">
            Website sử dụng cookie phân tích ẩn danh để cải thiện trải nghiệm. Xem chi tiết tại{" "}
            <Link href="/policy" className="font-semibold text-primary underline">
              Chính sách bảo vệ dữ liệu
            </Link>
            .
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleGrant}
              className="min-h-[44px] flex-1 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Đồng ý
            </button>
            <button
              type="button"
              onClick={handleDeny}
              className="min-h-[44px] flex-1 rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Từ chối
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
