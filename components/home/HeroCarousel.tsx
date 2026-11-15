"use client";

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChevronLeft, ChevronRight, Pause, Play, ShieldCheck, KeyRound } from "lucide-react";

/* ──────────────────────────────────────────────────────────
   Slide data — 4 slides with distinct roles and verified copy
   ────────────────────────────────────────────────────────── */
interface SlideData {
  id: string;
  badge: string;
  headline: string;
  headlineAccent: string;
  description: string;
  primaryCta: { text: string; href: string };
  secondaryCta: { text: string; href: string };
  personImage?: string;
  personAlt?: string;
  personMetaId?: string;
}

const SLIDES: SlideData[] = [
  {
    id: "remote-signing",
    badge: "Ký số từ xa cho Lãnh đạo",
    headline: "Chữ ký số hợp pháp",
    headlineAccent: "cho mọi doanh nghiệp",
    description:
      "Nền tảng ký số từ xa, USB Token và HSM tích hợp hóa đơn điện tử, hải quan và thuế trong 15 phút.",
    primaryCta: { text: "Nhận tư vấn", href: "#consult-form" },
    secondaryCta: { text: "Xem bảng giá", href: "#pricing-section" },
    personImage: "/images/people/person-leader-phone.webp",
    personAlt: "Lãnh đạo doanh nghiệp phê duyệt ký số từ xa trên điện thoại",
    personMetaId: "person-leader-phone",
  },
  {
    id: "usb-token",
    badge: "USB Token CA2 cho Kế toán",
    headline: "Kê khai thuế & BHXH",
    headlineAccent: "an toàn tuyệt đối",
    description:
      "Thiết bị phần cứng PKI bảo vệ khóa riêng tư, tương thích 100% cổng Thuế điện tử, Hải quan và BHXH.",
    primaryCta: { text: "Nhận tư vấn", href: "#consult-form" },
    secondaryCta: { text: "Xem sản phẩm", href: "/product/chu-ky-so-usb-token" },
    personImage: "/images/people/person-accountant-laptop.webp",
    personAlt: "Kế toán viên sử dụng USB Token CA2 ký khai thuế trên laptop",
    personMetaId: "person-accountant-laptop",
  },
  {
    id: "hsm-server",
    badge: "HSM Server cho Hệ thống lớn",
    headline: "Ký số tập trung",
    headlineAccent: "hàng vạn chứng từ/giây",
    description:
      "Máy chủ ký số HSM tốc độ cao, tích hợp API cho ngân hàng, bảo hiểm, sàn TMĐT và tập đoàn lớn.",
    primaryCta: { text: "Nhận tư vấn", href: "#consult-form" },
    secondaryCta: { text: "Xem giải pháp", href: "/product/chu-ky-so-hsm-1" },
    personImage: "/images/people/person-it-engineer.webp",
    personAlt: "Chuyên viên IT quản trị hệ thống ký số tập trung HSM",
    personMetaId: "person-it-engineer",
  },
  {
    id: "einvoice-software",
    badge: "Phần mềm Hóa đơn điện tử",
    headline: "CA2 eInvoice",
    headlineAccent: "Top 10 Tổng cục Thuế",
    description:
      "Đáp ứng trọn vẹn Nghị định 123/2020/NĐ-CP & Thông tư 78/2021/TT-BTC. Đơn vị trung gian kết nối và truyền nhận dữ liệu hóa đơn trực tiếp với Cơ quan Thuế.",
    primaryCta: { text: "Khởi tạo hóa đơn", href: "#consult-form" },
    secondaryCta: { text: "Xem tính năng", href: "/product/hoa-don-dien-tu" },
  },
];

const INTERVAL_MS = 5500;
const TRANSITION_MS = 350;

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isInViewport, setIsInViewport] = useState(true);

  const prefersReducedMotion = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Tab visibility
  useEffect(() => {
    const handler = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);

  // IntersectionObserver: Only autoplay when in viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInViewport(entries[0].isIntersecting);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldAutoplay =
    !isPaused && !isHovered && !isFocused && isTabVisible && isInViewport && !prefersReducedMotion;

  const goTo = useCallback((idx: number) => {
    setActive(((idx % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);
  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Autoplay with simple setTimeout (no 60fps React state re-renders)
  useEffect(() => {
    if (!shouldAutoplay) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    timerRef.current = setTimeout(() => {
      goNext();
    }, INTERVAL_MS);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [shouldAutoplay, active, goNext]);

  // Preload next slide images when browser is idle
  useEffect(() => {
    const nextIdx = (active + 1) % SLIDES.length;
    const nextImg = SLIDES[nextIdx].personImage;
    if (!nextImg) return;

    if ("requestIdleCallback" in window) {
      (window as Window).requestIdleCallback(() => {
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.as = "image";
        link.href = nextImg;
        document.head.appendChild(link);
      });
    }
  }, [active]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!containerRef.current?.contains(document.activeElement)) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev]);

  // Touch swipe support
  const touchStartX = useRef(0);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const slide = SLIDES[active];

  return (
    <section
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Khám phá các giải pháp chữ ký số Nacencomm CA2"
      aria-live={isHovered || isFocused ? "polite" : "off"}
      tabIndex={0}
      className="hero-section relative w-full overflow-hidden text-white select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary flex flex-col justify-center"
      style={{
        height: "calc(100svh - var(--header-h, 72px))",
        minHeight: "560px",
        maxHeight: "820px",
      }}
    >
      {/* ── 3-Layer Atmospheric Background (Zero heavy CSS runtime filters) ── */}
      {/* Layer 1: Baked Blurred Office Photo (Pre-blurred at 1280px WebP, 12KB) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-office-blur.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          decoding="async"
          className="object-cover opacity-20 pointer-events-none"
        />
        {/* Navy Depth Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1B3D]/95 via-[#0D2554]/90 to-[#0A1B3D]/95" />
      </div>

      {/* Layer 2: Directional Radial Ambient Light behind characters */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 600px 500px at 70% 45%, rgba(59, 123, 255, 0.24), transparent 70%)",
        }}
      />

      {/* Layer 3: Noise Tile PNG (4.5KB tile, repeating without SVG feTurbulence runtime filter) */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: "url('/images/hero/noise-tile.png')",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Main Slide Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 flex items-center w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center w-full py-4 min-w-0">
          {/* Left Column: Headlines & CTAs (7 cols) */}
          <div
            key={`text-${slide.id}`}
            className="lg:col-span-7 space-y-3 sm:space-y-5 text-left min-w-0"
            style={{
              animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
            }}
          >
            {/* Category badge - white-space nowrap */}
            <div
              data-chip="true"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-accent-cyan text-xs font-semibold whitespace-nowrap shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-accent-cyan animate-pulse shrink-0" />
              <span className="truncate">{slide.badge}</span>
            </div>

            {/* Headline with text-wrap: balance */}
            <h1
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]"
              style={{ textWrap: "balance" }}
            >
              <span className="block text-white">{slide.headline}</span>
              <span className="block text-accent-cyan font-bold mt-1">
                {slide.headlineAccent}
              </span>
            </h1>

            {/* Description */}
            <p className="text-xs sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-xl">
              {slide.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={slide.primaryCta.href}
                className="inline-flex items-center justify-center rounded-xl bg-primary hover:bg-primary-hover px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-primary/25 transition-transform active:scale-95 whitespace-nowrap"
              >
                {slide.primaryCta.text}
              </Link>
              <Link
                href={slide.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white border border-white/20 transition-transform active:scale-95 whitespace-nowrap"
              >
                {slide.secondaryCta.text}
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Stage (5 cols) - Height ~74% of hero */}
          <div className="lg:col-span-5 relative h-[250px] sm:h-[360px] lg:h-[480px] flex items-end justify-center min-w-0">
            {active === 0 ? (
              /* Slide 1: Remote Signing - Leader with Phone (~74% height, NO demo in hero) */
              <div
                className="relative w-full h-full flex items-end justify-center min-w-0"
                key="slide-0"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* Person Image Container with baked alpha waist fade (No CSS mask-image runtime) */}
                <div
                  className="relative z-10 h-[92%] sm:h-[95%] w-full flex items-end justify-center"
                  data-hero-person="0"
                >
                  <Image
                    src="/images/people/person-leader-phone.webp"
                    alt="Lãnh đạo doanh nghiệp phê duyệt ký số từ xa trên điện thoại"
                    width={480}
                    height={520}
                    priority
                    sizes="(max-width: 768px) 300px, 480px"
                    decoding="async"
                    className="object-contain object-bottom max-h-[340px] sm:max-h-[440px] lg:max-h-[480px] w-auto drop-shadow-xl"
                  />

                  {/* Contact Shadow at Baseline */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 sm:w-72 h-4 sm:h-5 bg-black/40 rounded-full blur-md z-0 pointer-events-none" />

                  {/* Safe Floating Card A: Torso level (bottom-10), left side, hidden on mobile */}
                  <div
                    data-floating-card="true"
                    className="hidden md:flex absolute bottom-8 -left-2 lg:-left-6 z-20 bg-white/95 rounded-xl shadow-xl px-3 py-2 text-xs border border-slate-100 items-center gap-2 max-w-[200px]"
                  >
                    <div className="h-7 w-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-navy text-[11px] leading-tight truncate">
                        Chứng thư hợp pháp
                      </div>
                      <div className="text-[10px] text-emerald-600 font-semibold truncate">
                        Bộ TT&TT cấp phép
                      </div>
                    </div>
                  </div>

                  {/* Safe Floating Card B: Torso/waist level (bottom-26), right side, hidden on mobile */}
                  <div
                    data-floating-card="true"
                    className="hidden md:flex absolute bottom-24 -right-2 lg:-right-6 z-20 bg-white/95 rounded-xl shadow-xl px-3 py-2 text-xs border border-slate-100 items-center gap-2 whitespace-nowrap"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                    <span className="font-bold text-navy text-[11px]">Xác thực Face ID / PIN</span>
                  </div>
                </div>
              </div>
            ) : active === 1 ? (
              /* Slide 2: USB Token - Accountant with Laptop (software UI on laptop) */
              <div
                className="relative w-full h-full flex items-end justify-center min-w-0"
                key="slide-1"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                <div
                  className="relative z-10 h-[92%] sm:h-[95%] w-full flex items-end justify-center"
                  data-hero-person="1"
                >
                  <Image
                    src="/images/people/person-accountant-laptop.webp"
                    alt="Kế toán viên sử dụng USB Token CA2 ký khai thuế trên laptop"
                    width={480}
                    height={460}
                    sizes="(max-width: 768px) 300px, 480px"
                    decoding="async"
                    className="object-contain object-bottom max-h-[330px] sm:max-h-[430px] lg:max-h-[470px] w-auto drop-shadow-xl"
                  />

                  {/* Contact Shadow at Baseline */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 sm:w-72 h-4 sm:h-5 bg-black/40 rounded-full blur-md z-0 pointer-events-none" />

                  {/* Safe Floating Card A: Hardware PKI (bottom-6, right side, hidden on mobile) */}
                  <div
                    data-floating-card="true"
                    className="hidden md:flex absolute bottom-6 -right-2 lg:-right-6 z-20 bg-white/95 rounded-xl shadow-xl px-3 py-2 border border-slate-100 items-center gap-2.5 max-w-[210px]"
                  >
                    <div className="w-10 h-7 relative shrink-0">
                      <Image
                        src="/images/solutions/usb-clean-rotated.webp"
                        alt="USB Token CA2 phần cứng"
                        fill
                        className="object-contain"
                        sizes="40px"
                      />
                    </div>
                    <div className="text-left min-w-0">
                      <div className="text-xs font-bold text-navy truncate">USB Token CA2</div>
                      <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1 truncate">
                        <CheckCircle2 className="h-3 w-3 shrink-0" /> FIPS 140-2
                      </div>
                    </div>
                  </div>

                  {/* Safe Floating Card B: PKI Status (bottom-24, left side, hidden on mobile) */}
                  <div
                    data-floating-card="true"
                    className="hidden md:flex absolute bottom-24 -left-2 lg:-left-6 z-20 bg-white/95 rounded-xl shadow-lg px-3 py-2 text-xs border border-slate-100 max-w-[190px]"
                  >
                    <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[11px] truncate">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      Đã xác thực PKI
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5 font-mono truncate">
                      SHA-256 / RSA 2048
                    </div>
                  </div>
                </div>
              </div>
            ) : active === 2 ? (
              /* Slide 3: HSM Server - IT Security Engineer */
              <div
                className="relative w-full h-full flex items-end justify-center min-w-0"
                key="slide-2"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                <div
                  className="relative z-10 h-[92%] sm:h-[95%] w-full flex items-end justify-center"
                  data-hero-person="2"
                >
                  <Image
                    src="/images/people/person-it-engineer.webp"
                    alt="Kỹ sư bảo mật quản trị hệ thống ký số tập trung HSM"
                    width={460}
                    height={460}
                    sizes="(max-width: 768px) 300px, 460px"
                    decoding="async"
                    className="object-contain object-bottom max-h-[330px] sm:max-h-[430px] lg:max-h-[470px] w-auto drop-shadow-xl"
                  />

                  {/* Contact Shadow at Baseline */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 sm:w-72 h-4 sm:h-5 bg-black/40 rounded-full blur-md z-0 pointer-events-none" />

                  {/* Safe Floating Card A: HSM Appliance (bottom-6, left side, hidden on mobile) */}
                  <div
                    data-floating-card="true"
                    className="hidden md:flex absolute bottom-6 -left-2 lg:-left-6 z-20 bg-white/95 rounded-xl shadow-xl px-3 py-2 border border-slate-100 items-center gap-2.5 max-w-[210px]"
                  >
                    <div className="w-12 h-7 relative shrink-0">
                      <Image
                        src="/images/solutions/hsm-server.webp"
                        alt="Máy chủ ký số HSM"
                        fill
                        className="object-contain"
                        sizes="48px"
                      />
                    </div>
                    <div className="text-left min-w-0">
                      <div className="text-xs font-bold text-navy truncate">HSM Server</div>
                      <div className="text-[10px] text-primary font-semibold flex items-center gap-1 truncate">
                        <CheckCircle2 className="h-3 w-3 shrink-0" /> FIPS 140-2 L3
                      </div>
                    </div>
                  </div>

                  {/* Safe Floating Card B: API Integration MOVED AWAY FROM FACE to hand/waist level (bottom-22, right) */}
                  <div
                    data-floating-card="true"
                    className="hidden md:flex absolute bottom-22 -right-2 lg:-right-6 z-20 bg-white/95 rounded-xl shadow-lg px-3 py-2 text-xs border border-slate-100 max-w-[190px]"
                  >
                    <div className="flex items-center gap-1.5 text-primary font-bold text-[11px] truncate">
                      <KeyRound className="h-3.5 w-3.5 shrink-0" />
                      REST / SOAP API
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5 truncate">
                      Ký vạn giao dịch/giây
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Slide 4: CA2 eInvoice - Clean CSS Browser Window Mockup (No floating cards) */
              <div
                className="relative w-full h-full flex items-center justify-center p-2 min-w-0"
                key="slide-3"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* CSS Browser Window Frame */}
                <div className="relative w-full max-w-[460px] bg-slate-900 rounded-2xl shadow-2xl border border-white/20 overflow-hidden flex flex-col min-w-0">
                  {/* Browser Window Header */}
                  <div className="px-3.5 py-2 bg-slate-800/95 border-b border-white/10 flex items-center justify-between min-w-0">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-mono text-slate-300 truncate px-2">
                      CA2 eInvoice — Hệ thống Hóa đơn điện tử
                    </div>
                    <span className="text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 whitespace-nowrap shrink-0">
                      Thông tư 78
                    </span>
                  </div>

                  {/* Browser Screen: Real einvoice-ui screenshot */}
                  <div className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden">
                    <Image
                      src="/images/solutions/einvoice-ui.webp"
                      alt="Giao diện phần mềm Hóa đơn điện tử CA2 eInvoice"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 460px"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation arrows — visible on hover (desktop), always visible (mobile) */}
      <button
        onClick={goPrev}
        aria-label="Slide trước"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition-opacity opacity-90 lg:opacity-0 lg:hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white"
        style={{ opacity: isHovered ? 1 : undefined }}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={goNext}
        aria-label="Slide tiếp theo"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition-opacity opacity-90 lg:opacity-0 lg:hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white"
        style={{ opacity: isHovered ? 1 : undefined }}
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots + CSS Animation Progress Bar (Zero 60fps re-renders) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        <div className="flex items-center gap-2">
          {SLIDES.map((s, i) => {
            const isDotActive = i === active;
            return (
              <button
                key={s.id}
                onClick={() => goTo(i)}
                aria-label={`Đến slide ${i + 1}: ${s.badge}`}
                className="relative h-2 rounded-full overflow-hidden bg-white/25 focus-visible:ring-2 focus-visible:ring-white transition-all duration-200"
                style={{ width: isDotActive ? 32 : 8 }}
              >
                {isDotActive && (
                  <span
                    key={`dot-progress-${active}`}
                    className="absolute inset-0 bg-white rounded-full origin-left"
                    style={{
                      animation: prefersReducedMotion ? "none" : `heroDotProgress ${INTERVAL_MS}ms linear forwards`,
                      animationPlayState: shouldAutoplay ? "running" : "paused",
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => setIsPaused(!isPaused)}
          aria-label={isPaused ? "Tiếp tục phát slide" : "Tạm dừng slide"}
          className="h-6 w-6 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition-colors"
        >
          {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
        </button>
      </div>
    </section>
  );
}
