"use client";

import { useState, useEffect, useRef } from "react";
import { Phone, MessageSquare, Headphones, X } from "lucide-react";

// Authentic Official Zalo Vector Icon
function ZaloIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="24" fill="#0068FF" />
      <path
        d="M34.2 28.9c-.4-.3-1.1-.6-2.1-1.1-.9-.5-1.5-.8-1.7-.8-.3 0-.5.2-.8.5l-.9 1.1c-.3.3-.5.4-.8.4s-.7-.2-1.4-.6c-1.5-.9-2.7-2.1-3.6-3.6-.4-.7-.5-1.2-.5-1.4 0-.3.1-.5.4-.8l1.1-.9c.3-.3.5-.5.5-.8 0-.2-.3-.8-.8-1.7-.5-1-.8-1.6-1.1-2-.3-.4-.6-.5-.9-.5-.3 0-.7.1-1.2.4-.9.6-1.5 1.4-1.7 2.3-.3 1.1-.2 2.6.5 4.3 1.3 3.1 3.5 5.8 6.4 7.6 1.9 1.2 3.6 1.8 5 1.8.6 0 1.2-.2 1.8-.5.7-.4 1.3-1 1.6-1.8.3-.7.4-1.2.4-1.5 0-.4-.2-.6-.6-.8z"
        fill="#FFFFFF"
      />
      <text
        x="24"
        y="21"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="900"
        fontSize="12"
        fill="#FFFFFF"
        textAnchor="middle"
      >
        Zalo
      </text>
    </svg>
  );
}

export function FloatingContactHub() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on Outside Click or Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end select-none"
      role="region"
      aria-label="Kênh liên hệ hỗ trợ"
    >
      {/* Expanded Quick Contact Menu */}
      {isOpen && (
        <div
          id="contact-hub-menu"
          role="menu"
          className="mb-3 flex flex-col gap-2.5 items-end animate-wizard-step"
        >
          {/* Action 1: Gọi tổng đài */}
          <a
            href="tel:1900545407"
            role="menuitem"
            className="group flex items-center gap-3 bg-white text-navy px-3.5 py-2.5 rounded-xl border border-border shadow-lg hover:border-primary hover:shadow-xl transition-all"
            title="Gọi ngay tổng đài 1900 54 54 07"
          >
            <div className="text-right">
              <div className="text-xs font-bold text-foreground">Tổng đài 24/7</div>
              <div className="text-[11px] font-mono text-primary font-semibold">1900 54 54 07</div>
            </div>
            <div className="h-9 w-9 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
              <Phone className="h-4 w-4" />
            </div>
          </a>

          {/* Action 2: Chat Zalo Official */}
          <a
            href="https://zalo.me/nacencomm"
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            className="group flex items-center gap-3 bg-white text-navy px-3.5 py-2.5 rounded-xl border border-border shadow-lg hover:border-blue-500 hover:shadow-xl transition-all"
            title="Nhắn tin qua Zalo Official Account"
          >
            <div className="text-right">
              <div className="text-xs font-bold text-foreground">Tư vấn qua Zalo</div>
              <div className="text-[11px] text-muted-foreground">Phản hồi trong giờ làm việc</div>
            </div>
            <div className="h-9 w-9 rounded-lg bg-[#0068FF]/10 flex items-center justify-center shrink-0">
              <ZaloIcon className="h-6 w-6" />
            </div>
          </a>

          {/* Action 3: Đặt lịch tư vấn / Chat */}
          <a
            href="#consult-form"
            onClick={() => setIsOpen(false)}
            role="menuitem"
            className="group flex items-center gap-3 bg-white text-navy px-3.5 py-2.5 rounded-xl border border-border shadow-lg hover:border-primary hover:shadow-xl transition-all"
            title="Gửi yêu cầu chuyên viên gọi lại"
          >
            <div className="text-right">
              <div className="text-xs font-bold text-foreground">Yêu cầu tư vấn</div>
              <div className="text-[11px] text-muted-foreground">Chuyên viên gọi lại</div>
            </div>
            <div className="h-9 w-9 rounded-lg bg-emerald-50 text-success flex items-center justify-center shrink-0 group-hover:bg-success group-hover:text-white transition-colors">
              <MessageSquare className="h-4 w-4" />
            </div>
          </a>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="contact-hub-menu"
        aria-label={isOpen ? "Đóng menu hỗ trợ" : "Mở menu liên hệ hỗ trợ: Gọi điện, Zalo, Yêu cầu tư vấn"}
        className={`h-12 w-12 sm:h-13 sm:w-13 rounded-2xl shadow-xl flex items-center justify-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
          isOpen
            ? "bg-navy text-white hover:bg-slate-800"
            : "bg-primary text-white hover:bg-primary-hover shadow-primary/25"
        }`}
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <Headphones className="h-5 w-5" />
        )}
      </button>
    </div>
  );
}
