"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageSquare, Headphones, X } from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";

export function FloatingContactHub() {
  const pathname = usePathname();
  const isPricingPage = pathname?.startsWith("/bang-gia");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstItemRef = useRef<HTMLAnchorElement>(null);

  // Focus first item when opened
  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        firstItemRef.current?.focus();
      });
    }
  }, [isOpen]);

  // Close on Outside Click or Escape
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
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
      className={`fixed right-4 sm:right-5 z-40 flex-col items-end select-none ${
        isPricingPage ? "hidden lg:flex bottom-5" : "flex"
      }`}
      style={
        isPricingPage
          ? undefined
          : {
              bottom: "max(1.25rem, calc(env(safe-area-inset-bottom, 0px) + 1rem))",
            }
      }
      role="region"
      aria-label="Kênh liên hệ hỗ trợ nhanh"
    >
      {/* Expanded Quick Contact Menu — Uniform width >=280px (288px), height 56px, gap 12px */}
      {isOpen && (
        <div
          id="contact-hub-menu"
          role="menu"
          aria-label="Các kênh liên hệ trực tiếp"
          className="mb-3 flex flex-col gap-3 items-end animate-wizard-step"
        >
          {/* Item 1: Tổng đài 24/7 */}
          <a
            ref={firstItemRef}
            href={COMPANY_INFO.hotline.href}
            role="menuitem"
            aria-label={`Gọi tổng đài 24/7: ${COMPANY_INFO.hotline.display}`}
            className="group flex items-center justify-between gap-3 w-[288px] min-w-[280px] h-[56px] bg-white text-navy px-3.5 rounded-xl border border-border shadow-lg hover:border-primary hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all"
          >
            <div className="text-right flex-1 min-w-0">
              <div className="text-xs font-bold text-foreground truncate">Tổng đài 24/7</div>
              <div className="text-[11px] font-mono text-primary font-semibold truncate">
                {COMPANY_INFO.hotline.display}
              </div>
            </div>
            <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
              <Phone className="h-5 w-5 animate-bell-ring" />
            </div>
          </a>

          {/* Item 2: Zalo Official Account */}
          <a
            href={COMPANY_INFO.socials.zalo.url}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            aria-label={COMPANY_INFO.socials.zalo.ariaLabel}
            className="group flex items-center justify-between gap-3 w-[288px] min-w-[280px] h-[56px] bg-white text-navy px-3.5 rounded-xl border border-border shadow-lg hover:border-primary hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all"
          >
            <div className="text-right flex-1 min-w-0">
              <div className="text-xs font-bold text-foreground truncate">Tư vấn qua Zalo</div>
              <div className="text-[11px] text-muted-foreground truncate">
                Zalo Official Account CA2
              </div>
            </div>
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <Image
                src={COMPANY_INFO.socials.zalo.icon}
                alt="Zalo"
                width={24}
                height={24}
                className="h-6 w-6 object-contain group-hover:animate-bell-ring"
              />
            </div>
          </a>

          {/* Item 3: Facebook Fanpage */}
          <a
            href={COMPANY_INFO.socials.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            aria-label={COMPANY_INFO.socials.facebook.ariaLabel}
            className="group flex items-center justify-between gap-3 w-[288px] min-w-[280px] h-[56px] bg-white text-navy px-3.5 rounded-xl border border-border shadow-lg hover:border-primary hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all"
          >
            <div className="text-right flex-1 min-w-0">
              <div className="text-xs font-bold text-foreground truncate">Facebook</div>
              <div className="text-[11px] text-muted-foreground truncate">
                Fanpage Nacencomm CA2
              </div>
            </div>
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
              <Image
                src={COMPANY_INFO.socials.facebook.icon}
                alt="Facebook"
                width={24}
                height={24}
                className="h-6 w-6 object-contain group-hover:animate-bell-ring"
              />
            </div>
          </a>

          {/* Item 4: Yêu cầu tư vấn (Brand blue on light background, AA contrast) */}
          <Link
            href="/#consult-form"
            onClick={() => setIsOpen(false)}
            role="menuitem"
            aria-label="Yêu cầu chuyên viên tư vấn gọi lại"
            className="group flex items-center justify-between gap-3 w-[288px] min-w-[280px] h-[56px] bg-white text-navy px-3.5 rounded-xl border border-border shadow-lg hover:border-primary hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all"
          >
            <div className="text-right flex-1 min-w-0">
              <div className="text-xs font-bold text-foreground truncate">Yêu cầu tư vấn</div>
              <div className="text-[11px] text-muted-foreground truncate">
                Chuyên viên gọi lại ngay
              </div>
            </div>
            <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
              <MessageSquare className="h-5 w-5 group-hover:animate-bell-ring" />
            </div>
          </Link>
        </div>
      )}

      {/* Main Floating Trigger Button (>=48px touch target) with Bell-Ring & Pulse Wave */}
      <div className="relative flex items-center justify-center">
        {!isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl bg-primary animate-contact-wave"
          />
        )}
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-haspopup="menu"
          aria-controls="contact-hub-menu"
          aria-label={
            isOpen
              ? "Đóng menu hỗ trợ"
              : "Mở menu liên hệ hỗ trợ: Tổng đài 24/7, Zalo, Facebook, Yêu cầu tư vấn"
          }
          className={`relative h-12 w-12 sm:h-13 sm:w-13 rounded-2xl shadow-xl flex items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
            isOpen
              ? "bg-navy text-white hover:bg-slate-800"
              : "bg-primary text-white hover:bg-primary-hover shadow-primary/25"
          }`}
        >
          {isOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Headphones className="h-5 w-5 animate-bell-ring" />
          )}
        </button>
      </div>
    </div>
  );
}
