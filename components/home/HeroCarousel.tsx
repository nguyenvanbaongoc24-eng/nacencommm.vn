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
const TRANSITION_MS = 400;

export function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const prefersReducedMotion = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
  const [progressPct, setProgressPct] = useState(0);
  const progressRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Tab visibility
  useEffect(() => {
    const handler = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);

  const shouldAutoplay = !isPaused && !isHovered && !isFocused && isTabVisible && !prefersReducedMotion;

  const goTo = useCallback(
    (idx: number) => {
      setActive(((idx % SLIDES.length) + SLIDES.length) % SLIDES.length);
      setProgressPct(0);
      startTimeRef.current = Date.now();
    },
    [],
  );

  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);
  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Autoplay + progress bar
  useEffect(() => {
    if (!shouldAutoplay) {
      if (progressRef.current) cancelAnimationFrame(progressRef.current);
      return;
    }
    startTimeRef.current = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(elapsed / INTERVAL_MS, 1);
      setProgressPct(pct);
      if (pct >= 1) {
        goNext();
      } else {
        progressRef.current = requestAnimationFrame(tick);
      }
    };
    progressRef.current = requestAnimationFrame(tick);

    return () => {
      if (progressRef.current) cancelAnimationFrame(progressRef.current);
    };
  }, [shouldAutoplay, active, goNext]);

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
      className="hero-section relative w-full overflow-hidden text-white select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      style={{
        height: "calc(100svh - var(--header-h, 72px))",
        minHeight: "560px",
        maxHeight: "820px",
      }}
    >
      {/* ── 3-Layer Atmospheric Background ── */}
      {/* Layer 1: Blurred Real Office Photo */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-office-blur.webp"
          alt=""
          fill
          priority
          className="object-cover opacity-20 pointer-events-none"
        />
        {/* Navy Gradient Overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1B3D]/95 via-[#0D2554]/90 to-[#0A1B3D]/95" />
      </div>

      {/* Layer 2: Soft Directional Ambient Light behind characters */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 600px 500px at 70% 45%, rgba(59, 123, 255, 0.24), transparent 70%)",
        }}
      />

      {/* Layer 3: Subtle Film Grain Noise (avoid plastic/banding feeling) */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Main Slide Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full py-6">
          {/* Left Column: Headlines & CTAs (7 cols) */}
          <div
            className="lg:col-span-7 space-y-4 sm:space-y-6 text-left"
            style={{
              animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
            }}
          >
            {/* Category badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-accent-cyan text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-accent-cyan animate-pulse" />
              <span>{slide.badge}</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
              <span className="block text-white">{slide.headline}</span>
              <span className="block text-accent-cyan font-bold mt-1">
                {slide.headlineAccent}
              </span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-xl">
              {slide.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={slide.primaryCta.href}
                className="inline-flex items-center justify-center rounded-xl bg-primary hover:bg-primary-hover px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {slide.primaryCta.text}
              </Link>
              <Link
                href={slide.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md px-6 py-3 text-sm font-semibold text-white border border-white/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                {slide.secondaryCta.text}
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Stage (5 cols) */}
          <div className="lg:col-span-5 relative h-[360px] sm:h-[420px] lg:h-[480px] flex items-end justify-center">
            {active === 0 ? (
              /* Slide 1: Remote Signing - Leader with Phone (NO demo, NO phone mockup in slide) */
              <div
                className="relative w-full h-full flex items-end justify-center"
                key="slide-0"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* Person Image with Soft Waist Mask & Realistic Baseline */}
                <div
                  className="relative z-10 h-[88%] w-full flex items-end justify-center"
                  style={{
                    maskImage: "linear-gradient(to top, transparent 0%, black 18%, black 100%)",
                    WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 18%, black 100%)",
                  }}
                >
                  <Image
                    src="/images/people/person-leader-phone.webp"
                    alt="Lãnh đạo doanh nghiệp phê duyệt ký số từ xa trên điện thoại"
                    width={480}
                    height={520}
                    priority
                    className="object-contain object-bottom max-h-[420px] w-auto drop-shadow-xl"
                  />
                </div>

                {/* Contact Shadow at Baseline */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-5 bg-black/40 rounded-full blur-md z-0" />

                {/* Safe Floating Card 1: Placed at Torso level (below 35% face safe zone) */}
                <div className="absolute bottom-10 left-0 sm:-left-4 z-20 bg-white/95 backdrop-blur-md rounded-xl shadow-xl px-3.5 py-2.5 text-xs border border-slate-100 flex items-center gap-2.5 max-w-[210px]">
                  <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-bold text-navy text-[11px] leading-tight">Chứng thư hợp pháp</div>
                    <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">Bộ TT&TT cấp phép</div>
                  </div>
                </div>

                {/* Safe Floating Card 2: Placed at Right Torso/Waist level */}
                <div className="absolute bottom-28 right-0 sm:-right-4 z-20 bg-white/95 backdrop-blur-md rounded-xl shadow-xl px-3 py-2 text-xs border border-slate-100 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-bold text-navy text-[11px]">Xác thực Face ID / PIN</span>
                </div>
              </div>
            ) : active === 1 ? (
              /* Slide 2: USB Token - Accountant with Laptop (software UI on laptop) */
              <div
                className="relative w-full h-full flex items-end justify-center"
                key="slide-1"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                <div
                  className="relative z-10 h-[88%] w-full flex items-end justify-center"
                  style={{
                    maskImage: "linear-gradient(to top, transparent 0%, black 18%, black 100%)",
                    WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 18%, black 100%)",
                  }}
                >
                  <Image
                    src="/images/people/person-accountant-laptop.webp"
                    alt="Kế toán viên sử dụng USB Token CA2 ký khai thuế trên laptop"
                    width={480}
                    height={460}
                    className="object-contain object-bottom max-h-[410px] w-auto drop-shadow-xl"
                    priority
                  />
                </div>

                {/* Contact Shadow at Baseline */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-5 bg-black/40 rounded-full blur-md z-0" />

                {/* Safe Floating Card: Hardware PKI */}
                <div className="absolute bottom-8 right-0 sm:-right-4 z-20 bg-white/95 backdrop-blur-md rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 flex items-center gap-3">
                  <div className="w-12 h-8 relative">
                    <Image
                      src="/images/solutions/usb-clean-rotated.webp"
                      alt="USB Token CA2 phần cứng"
                      fill
                      className="object-contain"
                      sizes="48px"
                    />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-navy">USB Token CA2</div>
                    <div className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> Chuẩn FIPS 140-2
                    </div>
                  </div>
                </div>

                {/* Safe Floating Card: PKI Status */}
                <div className="absolute bottom-28 left-0 sm:-left-4 z-20 bg-white/95 backdrop-blur-md rounded-xl shadow-lg px-3 py-2 text-xs border border-slate-100">
                  <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-[11px]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Đã xác thực PKI
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5 font-mono">SHA-256 / RSA 2048</div>
                </div>
              </div>
            ) : active === 2 ? (
              /* Slide 3: HSM Server - IT Security Engineer */
              <div
                className="relative w-full h-full flex items-end justify-center"
                key="slide-2"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                <div
                  className="relative z-10 h-[88%] w-full flex items-end justify-center"
                  style={{
                    maskImage: "linear-gradient(to top, transparent 0%, black 18%, black 100%)",
                    WebkitMaskImage: "linear-gradient(to top, transparent 0%, black 18%, black 100%)",
                  }}
                >
                  <Image
                    src="/images/people/person-it-engineer.webp"
                    alt="Kỹ sư bảo mật quản trị hệ thống ký số tập trung HSM"
                    width={460}
                    height={460}
                    className="object-contain object-bottom max-h-[410px] w-auto drop-shadow-xl"
                  />
                </div>

                {/* Contact Shadow at Baseline */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-72 h-5 bg-black/40 rounded-full blur-md z-0" />

                {/* Safe Floating Card: HSM Appliance */}
                <div className="absolute bottom-8 left-0 sm:-left-4 z-20 bg-white/95 backdrop-blur-md rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 flex items-center gap-3">
                  <div className="w-14 h-8 relative">
                    <Image
                      src="/images/solutions/hsm-server.webp"
                      alt="Máy chủ ký số HSM"
                      fill
                      className="object-contain"
                      sizes="56px"
                    />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-navy">HSM Server</div>
                    <div className="text-[10px] text-primary font-semibold flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> FIPS 140-2 Level 3
                    </div>
                  </div>
                </div>

                {/* Safe Floating Card: API Integration */}
                <div className="absolute bottom-28 right-0 sm:-right-4 z-20 bg-white/95 backdrop-blur-md rounded-xl shadow-lg px-3 py-2 text-xs border border-slate-100">
                  <div className="flex items-center gap-1.5 text-primary font-bold text-[11px]">
                    <KeyRound className="h-3.5 w-3.5" />
                    REST / SOAP API
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Ký hàng vạn giao dịch/giây</div>
                </div>
              </div>
            ) : (
              /* Slide 4: CA2 eInvoice - Clean CSS Browser Window Mockup (No floating cards) */
              <div
                className="relative w-full h-full flex items-center justify-center p-2"
                key="slide-3"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* CSS Browser Window Frame */}
                <div className="relative w-full max-w-[460px] bg-slate-900 rounded-2xl shadow-2xl border border-white/20 overflow-hidden flex flex-col">
                  {/* Browser Window Header */}
                  <div className="px-4 py-2.5 bg-slate-800/90 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="text-[11px] font-mono text-slate-300 truncate max-w-[240px]">
                      CA2 eInvoice - Hệ thống Hóa đơn điện tử
                    </div>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                      Chuẩn TT 78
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
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur border border-white/15 flex items-center justify-center text-white transition-all opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white"
        style={{ opacity: isHovered ? 1 : undefined }}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={goNext}
        aria-label="Slide tiếp theo"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur border border-white/15 flex items-center justify-center text-white transition-all opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white"
        style={{ opacity: isHovered ? 1 : undefined }}
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots + Progress + Pause */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
        <div className="flex items-center gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              aria-label={`Đến slide ${i + 1}: ${s.badge}`}
              className="relative h-2 rounded-full overflow-hidden bg-white/25 transition-all focus-visible:ring-2 focus-visible:ring-white"
              style={{ width: i === active ? 32 : 8 }}
            >
              {i === active && (
                <span
                  className="absolute inset-0 bg-white rounded-full origin-left"
                  style={{
                    transform: `scaleX(${progressPct})`,
                    transition: "transform 50ms linear",
                  }}
                />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={() => setIsPaused(!isPaused)}
          aria-label={isPaused ? "Tiếp tục phát slide" : "Tạm dừng slide"}
          className="h-7 w-7 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur border border-white/15 flex items-center justify-center text-white transition-all"
        >
          {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
        </button>
      </div>
    </section>
  );
}
