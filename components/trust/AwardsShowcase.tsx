"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { Award, ShieldCheck, X, Maximize2, Building2, Calendar } from "lucide-react";
import type { ContentAward } from "@/lib/content/types";

export interface AwardsShowcaseProps {
  awards: ContentAward[];
  className?: string;
}

export function AwardsShowcase({ awards, className = "" }: AwardsShowcaseProps) {
  const [activeModalAward, setActiveModalAward] = useState<ContentAward | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = useCallback((award: ContentAward, e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = e.currentTarget;
    setActiveModalAward(award);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveModalAward(null);
    // Return focus to the trigger button
    if (triggerRef.current) {
      triggerRef.current.focus();
    }
  }, []);

  // Keyboard navigation & Focus trap for Modal
  useEffect(() => {
    if (!activeModalAward) return;

    // Prevent body scroll when modal is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button initially
    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
        return;
      }

      if (e.key === "Tab") {
        if (!modalRef.current) return;
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (e.shiftKey) {
          // Shift + Tab
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement?.focus();
          }
        } else {
          // Tab
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement?.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModalAward, closeLightbox]);

  if (!awards || awards.length === 0) {
    return (
      <div className="py-8 text-center text-muted-foreground text-sm border border-dashed border-border rounded-xl p-6 bg-surface/30">
        Đang cập nhật danh mục chứng nhận & giải thưởng chính thức.
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {awards.map((award) => {
          const hasImage = Boolean(award.imageUrl);

          return (
            <div
              key={award.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white shadow-2xs hover:shadow-md hover:border-primary/40 transition-all duration-300 overflow-hidden"
            >
              <div>
                {/* Visual Thumbnail Area (if image exists) */}
                {hasImage ? (
                  <div className="relative aspect-[16/10] w-full bg-gradient-to-b from-slate-50 via-slate-100/50 to-white flex items-center justify-center p-6 border-b border-slate-100 overflow-hidden">
                    <div className="relative h-20 w-36 flex items-center justify-center">
                      <Image
                        src={award.imageUrl!}
                        alt={award.title}
                        fill
                        className="object-contain filter group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={(e) => openLightbox(award, e)}
                      aria-label={`Xem ảnh lớn: ${award.title}`}
                      className="absolute bottom-3 right-3 p-2 rounded-lg bg-white/90 hover:bg-primary hover:text-white text-slate-600 border border-slate-200 shadow-xs transition-colors cursor-pointer"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  /* Text-only credential card header with badge icon */
                  <div className="p-6 pb-2 flex items-center justify-between border-b border-slate-100/80 bg-slate-50/50">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <ShieldCheck className="h-5 w-5" />
                    </div>
                    {award.year ? (
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700">
                        <Calendar className="h-3 w-3 text-slate-400" />
                        {award.year}
                      </span>
                    ) : null}
                  </div>
                )}

                {/* Content body */}
                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-foreground text-sm sm:text-base leading-snug group-hover:text-primary transition-colors">
                    {award.title}
                  </h3>

                  {/* Issuer - rendered ONLY if present */}
                  {award.issuer && (
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span>{award.issuer}</span>
                    </p>
                  )}

                  {/* Year - rendered ONLY if present and no image card already showed it */}
                  {award.year && hasImage && (
                    <div className="inline-flex items-center gap-1 text-[11px] font-mono text-primary font-semibold">
                      <Calendar className="h-3 w-3" />
                      <span>Năm công nhận: {award.year}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer action if image is present */}
              {hasImage && (
                <div className="px-6 pb-5 pt-0">
                  <button
                    type="button"
                    onClick={(e) => openLightbox(award, e)}
                    className="w-full py-2 px-3 rounded-lg border border-slate-200 hover:border-primary/50 bg-slate-50 hover:bg-primary-50 text-xs font-semibold text-slate-700 hover:text-primary transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Xem chứng nhận chi tiết</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal with focus trap and Esc key support */}
      {activeModalAward && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs transition-opacity duration-200"
          role="presentation"
          onClick={closeLightbox}
        >
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-award-title"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 sm:p-8 border border-slate-200 focus:outline-hidden animate-in fade-in zoom-in-95 duration-200"
          >
            {/* Close button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Đóng cửa sổ xem ảnh"
              className="absolute top-4 right-4 p-2 rounded-full text-slate-500 hover:text-foreground hover:bg-slate-100 transition-colors cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Image */}
            {activeModalAward.imageUrl && (
              <div className="relative aspect-[16/10] max-h-[50vh] w-full flex items-center justify-center bg-slate-50 rounded-xl p-8 mb-5 border border-slate-100 overflow-hidden">
                <div className="relative h-full w-full flex items-center justify-center">
                  <Image
                    src={activeModalAward.imageUrl}
                    alt={activeModalAward.title}
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            )}

            {/* Modal Info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-semibold bg-primary-50 text-primary border border-primary/20">
                  <Award className="h-3 w-3" />
                  Chứng nhận hợp lệ
                </span>
                {activeModalAward.year && (
                  <span className="text-xs font-mono font-medium text-slate-500">
                    Năm: {activeModalAward.year}
                  </span>
                )}
              </div>

              <h3 id="lightbox-award-title" className="text-lg sm:text-xl font-bold text-foreground">
                {activeModalAward.title}
              </h3>

              {activeModalAward.issuer && (
                <p className="text-sm text-muted-foreground flex items-center gap-1.5 pt-1">
                  <Building2 className="h-4 w-4 text-slate-400 shrink-0" />
                  <span>Đơn vị cấp / đánh giá: <strong>{activeModalAward.issuer}</strong></span>
                </p>
              )}
            </div>

            {/* Close action at bottom */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={closeLightbox}
                className="px-5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-semibold text-slate-800 transition-colors cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
