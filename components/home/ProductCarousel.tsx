"use client";

import { useState, useCallback, useRef, useEffect, useSyncExternalStore, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Pause,
  Play,
  Check,
  Building2,
  Handshake,
} from "lucide-react";
import {
  SUPPLEMENTARY_PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type Product,
} from "@/data/products";

const AUTOPLAY_INTERVAL = 6000;

export function ProductCarousel() {
  const [activeTab, setActiveTab] = useState<"all" | ProductCategory>("all");
  const [scrollPos, setScrollPos] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  const [canScrollRight, setCanScrollRight] = useState(true);

  const trackRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Filter products by selected category tab
  const filteredProducts = useMemo(() => {
    if (activeTab === "all") return SUPPLEMENTARY_PRODUCTS;
    return SUPPLEMENTARY_PRODUCTS.filter((p) => p.category === activeTab);
  }, [activeTab]);

  const prefersReducedMotion = useSyncExternalStore(
    (cb) => {
      if (typeof window === "undefined") return () => {};
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => (typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false),
    () => false,
  );

  // Visibility detection
  useEffect(() => {
    const handleVis = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVis);
    return () => document.removeEventListener("visibilitychange", handleVis);
  }, []);

  // Reset scroll when switching tabs
  const handleTabChange = (tabId: "all" | ProductCategory) => {
    setActiveTab(tabId);
    setCurrentPage(0);
    setScrollPos(0);
    setCanScrollRight(true);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const totalPages = useMemo(() => {
    // Desktop shows 3 cards, mobile shows ~1.2 cards.
    // Calculate total pages based on 3 cards per page on desktop, min 1
    const count = filteredProducts.length;
    if (count <= 3) return 1;
    return Math.ceil(count / 3);
  }, [filteredProducts.length]);

  const updateScrollState = useCallback(() => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    setScrollPos(el.scrollLeft);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);

    const pageWidth = el.clientWidth;
    const page = Math.round(el.scrollLeft / Math.max(pageWidth, 1));
    setCurrentPage(Math.min(page, Math.max(0, totalPages - 1)));
  }, [totalPages]);

  const scrollToPage = useCallback((pageIndex: number) => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    const targetLeft = pageIndex * el.clientWidth;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, []);

  const scrollDirection = useCallback(
    (direction: "left" | "right") => {
      if (!trackRef.current) return;
      const el = trackRef.current;
      const scrollAmount = el.clientWidth * 0.85;
      const newPos =
        direction === "right"
          ? Math.min(el.scrollLeft + scrollAmount, el.scrollWidth - el.clientWidth)
          : Math.max(el.scrollLeft - scrollAmount, 0);
      el.scrollTo({ left: newPos, behavior: "smooth" });
    },
    [],
  );

  // Autoplay
  const shouldAutoplay =
    !isPaused && !isHovered && !isFocused && isTabVisible && !prefersReducedMotion && totalPages > 1;

  useEffect(() => {
    if (!shouldAutoplay) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      if (!trackRef.current) return;
      const el = trackRef.current;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 15) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const scrollAmount = el.clientWidth;
        el.scrollTo({ left: el.scrollLeft + scrollAmount, behavior: "smooth" });
      }
    }, AUTOPLAY_INTERVAL);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [shouldAutoplay]);

  const handleSelectProductForQuote = (product: Product) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("select-consult-product", {
          detail: { slug: product.slug },
        }),
      );
    }
    const selectEl = document.getElementById("solution") as HTMLSelectElement | null;
    if (selectEl) {
      selectEl.value = product.slug;
      selectEl.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const formEl = document.getElementById("consult-form");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const canScrollLeft = scrollPos > 10;

  return (
    <section
      id="products"
      className="snap-section py-14 sm:py-18 lg:py-20 bg-paper scroll-mt-20 border-b border-border/60 flex flex-col justify-center"
      aria-labelledby="products-heading"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold tracking-wide mb-2">
              <span>Hệ sinh thái số toàn diện</span>
            </div>
            <h2
              id="products-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight"
            >
              Hệ sinh thái chữ ký số & bảo mật số toàn diện
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-2 max-w-2xl leading-relaxed">
              Giải pháp số hóa quy trình ký kết, quản lý hóa đơn chứng từ và bảo mật an ninh mạng dành cho mọi quy mô doanh nghiệp.
            </p>
          </div>

          {/* Controls: Left/Right + Pause/Play */}
          <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
            {totalPages > 1 && (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? "Bật tự động chuyển trang" : "Tạm dừng tự động chuyển trang"}
                className="h-9 px-3 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors shadow-xs"
              >
                {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{isPaused ? "Tiếp tục" : "Tạm dừng"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => scrollDirection("left")}
              disabled={!canScrollLeft}
              aria-label="Nhóm sản phẩm trước"
              className="h-9 w-9 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center justify-center text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-xs"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollDirection("right")}
              disabled={!canScrollRight}
              aria-label="Nhóm sản phẩm tiếp theo"
              className="h-9 w-9 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center justify-center text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-xs"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar" role="tablist" aria-label="Phân loại nhóm giải pháp">
          {PRODUCT_CATEGORIES.map((tab) => {
            const count =
              tab.id === "all"
                ? SUPPLEMENTARY_PRODUCTS.length
                : SUPPLEMENTARY_PRODUCTS.filter((p) => p.category === tab.id).length;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab.id as "all" | ProductCategory)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : "bg-surface hover:bg-muted text-muted-foreground hover:text-foreground border border-border/70"
                }`}
              >
                <span>{tab.name}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? "bg-white/20 text-white" : "bg-muted-foreground/15 text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Track: 3 cards desktop, 1.2 cards mobile */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          role="region"
          aria-label="Danh sách các giải pháp bổ trợ"
        >
          {filteredProducts.map((p) => {
            const isOwn = p.kind === "own";
            const kindLabel = isOwn
              ? "Sản phẩm Nacencomm"
              : p.partnerName
              ? `Phân phối ${p.partnerName}`
              : "Giải pháp đối tác";

            return (
              <div
                key={p.id}
                className="group shrink-0 snap-start w-[84vw] sm:w-[360px] lg:w-[calc(33.333%-16px)] bg-white rounded-2xl border border-slate-200/90 hover:border-primary/50 shadow-xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Product Visual Area: 16:10 aspect ratio, clean white/slate canvas */}
                  <div className="relative aspect-[16/10] w-full bg-gradient-to-b from-slate-50 via-slate-100/40 to-white flex items-center justify-center p-4 border-b border-slate-100 overflow-hidden">
                    {/* Kind Badge - in top corner, clear differentiation */}
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide bg-white/95 backdrop-blur border border-slate-200/90 shadow-xs">
                      {isOwn ? (
                        <Building2 className="h-3 w-3 text-primary shrink-0" />
                      ) : (
                        <Handshake className="h-3 w-3 text-amber-600 shrink-0" />
                      )}
                      <span className={isOwn ? "text-primary" : "text-amber-800"}>
                        {kindLabel}
                      </span>
                    </div>

                    {/* Category Label Chip */}
                    <span className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded text-[10px] font-medium text-slate-500 bg-slate-100/90 border border-slate-200/60">
                      {p.categoryName}
                    </span>

                    {/* Standardized Object Image (height ~75-80%) */}
                    <div className="relative h-[78%] w-full flex items-center justify-center">
                      <Image
                        src={p.image}
                        alt={p.imageAlt}
                        fill
                        className="object-contain group-hover:scale-[1.03] transition-transform duration-300"
                        sizes="(max-width: 640px) 84vw, (max-width: 1024px) 360px, 33vw"
                        loading="lazy"
                      />
                    </div>
                  </div>

                  {/* Product Card Body */}
                  <div className="p-5 sm:p-6 space-y-4">
                    {/* Title */}
                    <div>
                      <h3 className="font-bold text-foreground text-lg tracking-tight group-hover:text-primary transition-colors">
                        <Link href={`/product/${p.slug}`} className="hover:underline focus:outline-none">
                          {p.name}
                        </Link>
                      </h3>
                      {/* Fixed height 2-line core value tagline */}
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 line-clamp-2 min-h-[38px] leading-relaxed">
                        {p.tagline}
                      </p>
                    </div>

                    {/* 3 Core Features / Benefits */}
                    <ul className="space-y-2 pt-2 border-t border-slate-100 text-xs sm:text-[13px] text-slate-700">
                      {p.features.slice(0, 3).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="line-clamp-1 leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer: 2 clear CTA buttons */}
                <div className="p-5 sm:p-6 pt-0 border-t border-slate-100 mt-2">
                  <div className="grid grid-cols-2 gap-2 pt-3">
                    <Link
                      href={`/product/${p.slug}`}
                      className="h-10 px-3 rounded-lg border border-slate-200 hover:border-primary/40 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-primary flex items-center justify-center gap-1 transition-colors"
                    >
                      <span>Xem chi tiết</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>

                    <a
                      href="#consult-form"
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectProductForQuote(p);
                      }}
                      className="h-10 px-3 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold flex items-center justify-center transition-colors shadow-xs"
                    >
                      <span>Nhận báo giá</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel Pagination Dots (Max 3-4 dots representing pages, not 10 individual cards) */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6" aria-label="Phân trang danh mục">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToPage(i)}
                aria-label={`Trang sản phẩm ${i + 1} trên ${totalPages}`}
                className="p-2 flex items-center justify-center -m-1 cursor-pointer"
              >
                <span
                  className={`h-2 rounded-full transition-all block ${
                    i === currentPage
                      ? "w-8 bg-primary"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
