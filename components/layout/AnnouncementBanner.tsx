"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { X, ArrowRight, Bell } from "lucide-react";
import announcementsData from "@/data/mock/announcements.json";

interface Announcement {
  id: string;
  badge: string;
  message: string;
  linkText: string;
  linkUrl: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

const banners: Announcement[] = announcementsData as Announcement[];
const activeBanner = banners.find((b) => b.isActive) || null;

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
  if (typeof window === "undefined" || !activeBanner) return false;
  return sessionStorage.getItem(`nacencomm_banner_dismissed_${activeBanner.id}`) === "1";
}

function getServerSnapshot() {
  return false;
}

export function AnnouncementBanner() {
  const isStoredDismissed = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [localDismissed, setLocalDismissed] = useState(false);

  // G-FIX 2: Tắt mặc định ở production. Chỉ hiển thị khi NEXT_PUBLIC_SHOW_SAMPLE_CONTENT=1
  const isSampleEnabled = process.env.NEXT_PUBLIC_SHOW_SAMPLE_CONTENT === "1";

  if (!isSampleEnabled || isStoredDismissed || localDismissed || !activeBanner) {
    return null;
  }

  const handleDismiss = () => {
    if (typeof window !== "undefined" && activeBanner) {
      sessionStorage.setItem(`nacencomm_banner_dismissed_${activeBanner.id}`, "1");
    }
    setLocalDismissed(true);
  };

  return (
    <aside
      aria-label="Thông báo và chương trình ưu đãi"
      className="relative z-50 w-full bg-slate-900 text-white text-xs py-2 px-4 border-b border-slate-800 transition-all duration-200"
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-3">
        <div className="flex-1 flex items-center justify-center gap-2.5 flex-wrap text-center sm:text-left">
          <span className="inline-flex items-center gap-1 bg-primary text-white font-bold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">
            <Bell className="h-3 w-3" aria-hidden="true" />
            <span>{activeBanner.badge.includes("[MẪU]") ? activeBanner.badge : `[MẪU] ${activeBanner.badge}`}</span>
          </span>
          <span className="font-medium text-slate-200">
            {activeBanner.message}
          </span>
          <Link
            href={activeBanner.linkUrl}
            className="inline-flex items-center gap-1 font-bold text-white hover:text-primary-200 underline underline-offset-2 ml-1"
          >
            <span>{activeBanner.linkText}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          className="shrink-0 p-1 text-slate-400 hover:text-white rounded-md hover:bg-slate-800 transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
          aria-label="Đóng thông báo"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}
