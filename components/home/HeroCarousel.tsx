"use client";

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChevronLeft, ChevronRight, Pause, Play, ShieldCheck, KeyRound, Server, FileText } from "lucide-react";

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
    personImage: "/images/people/person-consultant-headset.webp",
    personAlt: "Chuyên viên tư vấn triển khai phần mềm hóa đơn điện tử CA2 eInvoice",
    personMetaId: "person-consultant-headset",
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
    const handleVis = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVis);
    return () => document.removeEventListener("visibilitychange", handleVis);
  }, []);

  // Viewport intersection
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInViewport(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldAutoplay = !isPaused && !isHovered && !isFocused && isTabVisible && isInViewport && !prefersReducedMotion;

  const goNext = useCallback(() => {
    setActive((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (!shouldAutoplay) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(goNext, INTERVAL_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [shouldAutoplay, goNext]);

  const slide = SLIDES[active];

  return (
    <section
      ref={containerRef}
      aria-label="Giới thiệu giải pháp chữ ký số Nacencomm CA2"
      aria-roledescription="carousel"
      className="hero-section relative min-h-[560px] max-h-[820px] h-[calc(100svh-var(--header-h,72px))] w-full overflow-hidden bg-navy text-white flex flex-col justify-center snap-section"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
    >
      {/* Background Gradient Mesh */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 75% 25%, rgba(0, 102, 204, 0.45) 0%, rgba(10, 27, 61, 0.95) 70%, #0A1B3D 100%)",
        }}
      />

      {/* Subtle Glow Accent */}
      <div
        className="absolute top-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-accent-cyan/15 blur-[120px] pointer-events-none z-0"
        style={{
          animation: prefersReducedMotion ? "none" : "glowPulse 6s ease-in-out infinite",
        }}
      />

      {/* Noise Tile PNG */}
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
            {/* Category badge */}
            <div
              data-chip="true"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-accent-cyan text-xs font-semibold whitespace-nowrap shadow-xs"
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
                className="inline-flex items-center justify-center rounded-xl bg-primary hover:bg-primary-hover px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-primary/25 transition-transform active:scale-95 whitespace-nowrap cursor-pointer"
              >
                {slide.primaryCta.text}
              </Link>
              <Link
                href={slide.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white border border-white/20 transition-transform active:scale-95 whitespace-nowrap cursor-pointer"
              >
                {slide.secondaryCta.text}
              </Link>
            </div>
          </div>

          {/* Right Column: Visual Stage (5 cols) - Person Height ~85-88% of Stage */}
          <div className="lg:col-span-5 relative h-[360px] sm:h-[450px] lg:h-[calc(100svh-var(--header-h,72px)-80px)] max-h-[660px] flex items-end justify-center min-w-0">
            {active === 0 ? (
              /* Slide 1: Remote Signing - Leader + Large 3D Phone + Floating Cards */
              <div
                className="relative w-full h-full flex items-end justify-center min-w-0"
                key="slide-0"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* 1. Back Layer: Subtle Document Preview Card */}
                <div className="hidden lg:flex absolute top-[44%] -right-2 z-5 bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-2.5 max-w-[170px] shadow-sm pointer-events-none items-center gap-2">
                  <div className="h-6 w-6 rounded-md bg-white/15 flex items-center justify-center text-accent-cyan shrink-0">
                    <FileText className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-white truncate">Hợp đồng điện tử</div>
                    <div className="text-[9px] text-accent-cyan truncate">#HD-2026/CA2</div>
                  </div>
                </div>

                {/* 2. Middle Layer: Person (88% height of stage, head not cropped) */}
                <div
                  className="relative z-10 h-[88%] w-auto flex items-end justify-center"
                  data-hero-person="0"
                >
                  <Image
                    src="/images/people/person-leader-phone.webp"
                    alt="Lãnh đạo doanh nghiệp phê duyệt ký số từ xa trên điện thoại"
                    width={520}
                    height={600}
                    priority
                    sizes="(max-width: 768px) 300px, 520px"
                    className="object-contain object-bottom h-full w-auto drop-shadow-2xl"
                  />

                  {/* Contact Shadow at Baseline */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 sm:w-80 h-5 bg-black/50 rounded-full blur-md z-0 pointer-events-none" />
                </div>

                {/* 3. Front Layer: Large 3D Phone Graphic (~32% stage height) at Front-Left */}
                <div className="absolute bottom-4 -left-3 sm:-left-6 z-25 w-[140px] sm:w-[170px] aspect-[9/16] drop-shadow-2xl transform -rotate-6 transition-transform hover:scale-105 pointer-events-none">
                  <Image
                    src="/images/solutions/remote-signing.webp"
                    alt="Điện thoại 3D ký số Remote Signing"
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 140px, 170px"
                  />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-28 h-3 bg-black/40 rounded-full blur-xs" />
                </div>

                {/* Front Floating Card A: Shoulder-Right Level (Outside face zone) */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[46%] -right-2 lg:-right-6 z-25 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2.5 max-w-[215px]"
                >
                  <div className="h-7 w-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-[11px] leading-tight whitespace-nowrap truncate">
                      ĐÃ KÝ SỐ HỢP LỆ
                    </div>
                    <div className="text-[10px] text-emerald-600 font-semibold whitespace-nowrap truncate">
                      Bộ TT&TT cấp phép
                    </div>
                  </div>
                </div>

                {/* Front Floating Card B: Waist-Right Level */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-12 -right-1 lg:-right-4 z-25 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2 max-w-[200px]"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-[11px] leading-tight whitespace-nowrap truncate">
                      Xác thực Face ID
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium whitespace-nowrap truncate">
                      Chuẩn eIDAS SCAL2
                    </div>
                  </div>
                </div>
              </div>
            ) : active === 1 ? (
              /* Slide 2: USB Token - Accountant + Large Horizontal USB Token + Tax Card */
              <div
                className="relative w-full h-full flex items-end justify-center min-w-0"
                key="slide-1"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* 1. Back Layer: Subtle Tax Form Sheet Card */}
                <div className="hidden lg:flex absolute top-[44%] -right-2 z-5 bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-2.5 max-w-[170px] shadow-sm pointer-events-none items-center gap-2">
                  <div className="h-6 w-6 rounded-md bg-white/15 flex items-center justify-center text-accent-cyan shrink-0">
                    <FileText className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-white truncate">Tờ khai Thuế GTGT</div>
                    <div className="text-[9px] text-accent-cyan truncate">Mẫu 01/GTGT</div>
                  </div>
                </div>

                {/* 2. Middle Layer: Accountant with Laptop (88% height) */}
                <div
                  className="relative z-10 h-[88%] w-auto flex items-end justify-center"
                  data-hero-person="1"
                >
                  <Image
                    src="/images/people/person-accountant-laptop.webp"
                    alt="Kế toán viên sử dụng USB Token CA2 ký khai thuế trên laptop"
                    width={520}
                    height={560}
                    sizes="(max-width: 768px) 300px, 520px"
                    className="object-contain object-bottom h-full w-auto drop-shadow-2xl"
                  />

                  {/* Contact Shadow at Baseline */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 sm:w-80 h-5 bg-black/50 rounded-full blur-md z-0 pointer-events-none" />
                </div>

                {/* 3. Front Layer: Large Horizontal USB Token (~32% height, connector pointing right) */}
                <div className="absolute bottom-4 -left-3 sm:-left-6 z-25 w-[190px] sm:w-[240px] aspect-[4/1] drop-shadow-2xl transform -rotate-6 transition-transform hover:scale-105 pointer-events-none">
                  <Image
                    src="/images/solutions/usb-token-ca2-horizontal.webp"
                    alt="USB Token CA2 phần cứng nằm ngang"
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 190px, 240px"
                  />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-36 h-3 bg-black/40 rounded-full blur-xs" />
                </div>

                {/* Front Floating Card A: Shoulder-Right Level */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[46%] -right-2 lg:-right-6 z-25 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2.5 max-w-[215px]"
                >
                  <div className="h-7 w-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-[11px] leading-tight whitespace-nowrap truncate">
                      Tờ khai Thuế & BHXH
                    </div>
                    <div className="text-[10px] text-emerald-600 font-semibold whitespace-nowrap truncate">
                      Đã ký số thành công
                    </div>
                  </div>
                </div>

                {/* Front Floating Card B: Waist-Right Level */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-12 -right-1 lg:-right-4 z-25 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2 max-w-[200px]"
                >
                  <KeyRound className="h-4 w-4 text-primary shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-[11px] leading-tight whitespace-nowrap truncate">
                      Phần cứng PKI
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium whitespace-nowrap truncate">
                      FIPS 140-2 Level 3
                    </div>
                  </div>
                </div>
              </div>
            ) : active === 2 ? (
              /* Slide 3: HSM Server - Engineer + Large 3D HSM Server + Batch Card */
              <div
                className="relative w-full h-full flex items-end justify-center min-w-0"
                key="slide-2"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* 1. Back Layer: Subtle HSM Monitoring Card */}
                <div className="hidden lg:flex absolute top-[44%] -right-2 z-5 bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl p-2.5 max-w-[170px] shadow-sm pointer-events-none items-center gap-2">
                  <div className="h-6 w-6 rounded-md bg-white/15 flex items-center justify-center text-accent-cyan shrink-0">
                    <Server className="h-3.5 w-3.5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold text-white truncate">Cụm máy chủ HSM</div>
                    <div className="text-[9px] text-accent-cyan truncate">SLA 99.9% Uptime</div>
                  </div>
                </div>

                {/* 2. Middle Layer: IT Security Engineer (88% height) */}
                <div
                  className="relative z-10 h-[88%] w-auto flex items-end justify-center"
                  data-hero-person="2"
                >
                  <Image
                    src="/images/people/person-it-engineer.webp"
                    alt="Kỹ sư bảo mật quản trị hệ thống ký số tập trung HSM"
                    width={500}
                    height={560}
                    sizes="(max-width: 768px) 300px, 500px"
                    className="object-contain object-bottom h-full w-auto drop-shadow-2xl"
                  />

                  {/* Contact Shadow at Baseline */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 sm:w-80 h-5 bg-black/50 rounded-full blur-md z-0 pointer-events-none" />
                </div>

                {/* 3. Front Layer: Large 3D HSM Appliance Graphic (~32% height) */}
                <div className="absolute bottom-4 -left-3 sm:-left-6 z-25 w-[160px] sm:w-[200px] aspect-[4/3] drop-shadow-2xl transform -rotate-4 transition-transform hover:scale-105 pointer-events-none">
                  <Image
                    src="/images/solutions/hsm-server.webp"
                    alt="Máy chủ ký số HSM 3D"
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 160px, 200px"
                  />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-32 h-3 bg-black/40 rounded-full blur-xs" />
                </div>

                {/* Front Floating Card A: Shoulder-Right Level */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[46%] -right-2 lg:-right-6 z-25 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2.5 max-w-[215px]"
                >
                  <div className="h-7 w-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-[11px] leading-tight whitespace-nowrap truncate">
                      Ký tự động hàng loạt
                    </div>
                    <div className="text-[10px] text-primary font-semibold whitespace-nowrap truncate">
                      Tốc độ 10.000 TPS
                    </div>
                  </div>
                </div>

                {/* Front Floating Card B: Waist-Right Level */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-12 -right-1 lg:-right-4 z-25 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2 max-w-[200px]"
                >
                  <KeyRound className="h-4 w-4 text-primary shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-[11px] leading-tight whitespace-nowrap truncate">
                      REST / SOAP API
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium whitespace-nowrap truncate">
                      Tích hợp Core Banking
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Slide 4: CA2 eInvoice - CSS Browser Frame + Consultant Person + Status Card */
              <div
                className="relative w-full h-full flex items-end justify-center min-w-0"
                key="slide-3"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* 1. Back/Middle Layer: CSS Browser Window Frame */}
                <div className="absolute top-[8%] left-0 sm:left-4 z-5 w-[85%] max-w-[400px] bg-slate-900 rounded-2xl shadow-2xl border border-white/20 overflow-hidden flex flex-col min-w-0 opacity-90">
                  <div className="px-3.5 py-2 bg-slate-800/95 border-b border-white/10 flex items-center justify-between min-w-0">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="h-2 w-2 rounded-full bg-red-500/80" />
                      <span className="h-2 w-2 rounded-full bg-amber-500/80" />
                      <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="text-[10px] font-mono text-slate-300 truncate px-2">
                      CA2 eInvoice — Hóa đơn điện tử
                    </div>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 whitespace-nowrap shrink-0">
                      Thông tư 78
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden">
                    <Image
                      src="/images/solutions/einvoice-ui.webp"
                      alt="Giao diện phần mềm Hóa đơn điện tử CA2 eInvoice"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 400px"
                    />
                  </div>
                </div>

                {/* 2. Middle Layer: Consultant Person (88% height, standing on right) */}
                <div
                  className="relative z-10 h-[88%] w-auto flex items-end justify-end ml-auto"
                  data-hero-person="3"
                >
                  <Image
                    src="/images/people/person-consultant-headset.webp"
                    alt="Chuyên viên tư vấn triển khai Hóa đơn điện tử CA2 eInvoice"
                    width={460}
                    height={540}
                    sizes="(max-width: 768px) 260px, 460px"
                    className="object-contain object-bottom h-full w-auto drop-shadow-2xl"
                  />

                  {/* Contact Shadow at Baseline */}
                  <div className="absolute bottom-0 right-4 w-56 h-5 bg-black/50 rounded-full blur-md z-0 pointer-events-none" />
                </div>

                {/* 3. Front Floating Card: Bottom-Left Level */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-6 left-0 z-25 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2.5 max-w-[215px]"
                >
                  <div className="h-7 w-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-[11px] leading-tight whitespace-nowrap truncate">
                      Hóa đơn điện tử hợp lệ
                    </div>
                    <div className="text-[10px] text-emerald-600 font-semibold whitespace-nowrap truncate">
                      Nghị định 123 / Thông tư 78
                    </div>
                  </div>
                </div>

                {/* Front Floating Card: Waist-Right Level */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[46%] -right-2 lg:-right-4 z-25 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2 max-w-[200px]"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-[11px] leading-tight whitespace-nowrap truncate">
                      Tổng cục Thuế
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium whitespace-nowrap truncate">
                      Truyền nhận trực tiếp
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Navigation arrows — visible on hover (desktop), always visible (mobile) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Slide trước"
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition-opacity opacity-90 lg:opacity-0 lg:hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        style={{ opacity: isHovered ? 1 : undefined }}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Slide tiếp theo"
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition-opacity opacity-90 lg:opacity-0 lg:hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        style={{ opacity: isHovered ? 1 : undefined }}
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Slide indicators / Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Chuyển đến slide ${idx + 1}: ${s.headline}`}
            className={`transition-all rounded-full cursor-pointer ${
              idx === active
                ? "w-8 h-2 bg-accent-cyan shadow-sm"
                : "w-2 h-2 bg-white/30 hover:bg-white/60"
            }`}
          />
        ))}

        {/* Play/Pause Button */}
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? "Bật tự động chuyển slide" : "Tạm dừng tự động chuyển slide"}
          className="ml-2 p-1 rounded-full text-white/50 hover:text-white transition-colors cursor-pointer"
        >
          {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
        </button>
      </div>
    </section>
  );
}
