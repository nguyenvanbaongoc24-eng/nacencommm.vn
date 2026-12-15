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
  personImage: string;
  personAlt: string;
  personMetaId: string;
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
    headlineAccent: "an toàn và hợp pháp",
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
    personImage: "/images/people/team-three-people.webp",
    personAlt: "Đội ngũ kỹ sư và chuyên viên vận hành hệ thống ký số tập trung HSM",
    personMetaId: "team-three-people",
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

  const shouldAutoplay =
    !isPaused && !isHovered && !isFocused && isTabVisible && isInViewport && !prefersReducedMotion;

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

      {/* Main Slide Content Container — padded >=96px on md/lg to stay clear of arrow buttons and >=88px bottom for dots */}
      <div className="relative z-10 mx-auto max-w-7xl h-full px-6 md:px-24 pb-20 pt-4 flex items-center w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center w-full h-full min-w-0">
          {/* Left Column: Headlines & CTAs (6 cols) */}
          <div
            key={`text-${slide.id}`}
            className="lg:col-span-6 space-y-3 sm:space-y-4 text-left min-w-0 z-20"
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
              className="text-2xl sm:text-4xl xl:text-5xl font-extrabold tracking-tight leading-[1.15]"
              style={{ textWrap: "balance" }}
            >
              <span className="block text-white">{slide.headline}</span>
              <span className="block text-accent-cyan font-bold mt-1">
                {slide.headlineAccent}
              </span>
            </h1>

            {/* Description */}
            <p className="text-xs sm:text-sm xl:text-base text-slate-200 leading-relaxed max-w-lg">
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

          {/* Right Column: Visual Stage (6 cols) — Exactly 2 non-overlapping floating cards per slide */}
          <div className="lg:col-span-6 relative h-[280px] sm:h-[360px] lg:h-full max-h-[620px] flex items-end justify-center min-w-0">
            {active === 0 ? (
              /* Slide 1: Remote Signing — Leader + 3D Phone + 2 Floating Cards */
              <div
                className="relative w-full h-full flex items-end justify-center min-w-0"
                key="slide-0"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* Middle Layer: Person (86% height of stage, centered-right) */}
                <div
                  className="relative z-10 h-[86%] w-auto flex items-end justify-center translate-x-4"
                  data-hero-person="0"
                >
                  <Image
                    src="/images/people/person-leader-phone.webp"
                    alt="Lãnh đạo doanh nghiệp phê duyệt ký số từ xa trên điện thoại"
                    width={480}
                    height={560}
                    priority
                    sizes="(max-width: 768px) 260px, 480px"
                    className="object-contain object-bottom h-full w-auto drop-shadow-2xl"
                  />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-60 h-4 bg-black/50 rounded-full blur-md z-0 pointer-events-none" />
                </div>

                {/* Front Product Graphic: 3D Phone at Upper-Left */}
                <div className="hidden sm:block absolute top-[8%] left-0 z-15 w-[105px] xl:w-[125px] aspect-[9/16] drop-shadow-2xl -rotate-6 pointer-events-none">
                  <Image
                    src="/images/solutions/remote-signing.webp"
                    alt="Điện thoại 3D ký số Remote Signing"
                    fill
                    className="object-contain"
                    sizes="125px"
                  />
                </div>

                {/* Floating Card 1: Lower-Left below faceZone (bottom-[14%] left-0), clear of arrows & dots */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[14%] left-0 z-20 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2.5 max-w-[205px]"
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

                {/* Floating Card 2: Lower-Right below faceZone (bottom-[14%]), >=88px above hero bottom */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[14%] right-0 z-20 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2 max-w-[195px]"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-[11px] leading-tight whitespace-nowrap truncate">
                      Xác thực Face ID
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium whitespace-nowrap truncate">
                      chuẩn TT 16/2019/TT-BTTTT
                    </div>
                  </div>
                </div>
              </div>
            ) : active === 1 ? (
              /* Slide 2: USB Token — Full-height Crisp Accountant + Glass Pedestal USB CA2 + 2 Balanced Floating Cards */
              <div
                className="relative w-full h-full flex items-end justify-end min-w-0"
                key="slide-1"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* Middle Layer: Accountant with Laptop & USB Token (full 86% height, max-w-none so portrait is same height as Slide 1/3/4) */}
                <div
                  className="relative z-10 h-[86%] w-auto flex items-end justify-end ml-auto translate-x-6"
                  data-hero-person="1"
                >
                  <Image
                    src="/images/people/person-accountant-laptop.webp"
                    alt="Kế toán viên sử dụng USB Token CA2 ký khai thuế trên laptop"
                    width={720}
                    height={560}
                    quality={94}
                    sizes="(max-width: 768px) 360px, 720px"
                    className="object-contain object-bottom h-full w-auto max-w-none drop-shadow-2xl"
                  />
                  <div className="absolute bottom-0 right-12 w-72 h-4 bg-black/50 rounded-full blur-md z-0 pointer-events-none" />
                </div>

                {/* Front Product Graphic: Horizontal USB Token CA2 in Sleek Illuminated Showcase Card at Upper-Left (zero overlap with hair/head) */}
                <div
                  data-ui-frame="true"
                  className="hidden sm:flex absolute top-[5%] -left-4 xl:-left-8 z-15 w-[210px] xl:w-[225px] rounded-2xl bg-gradient-to-br from-white/16 via-white/8 to-slate-900/85 border border-white/25 p-2.5 shadow-2xl flex-col gap-1.5 pointer-events-none"
                >
                  <div className="flex items-center justify-between text-[10px] font-semibold text-slate-200 px-0.5">
                    <span className="inline-flex items-center gap-1.5 text-accent-cyan font-bold">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
                      USB Token CA2
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-white/10 text-[9px] font-mono text-white/90">
                      Mã hóa PKI CA2
                    </span>
                  </div>
                  <div className="relative w-full aspect-[1015/260] rounded-xl bg-gradient-to-r from-slate-100 via-white to-slate-100 p-2 shadow-inner flex items-center justify-center">
                    <div className="relative w-full h-full">
                      <Image
                        src="/images/solutions/usb-token-ca2-horizontal.webp"
                        alt="USB Token CA2 phần cứng nằm ngang chữ CA2 đọc xuôi"
                        fill
                        quality={95}
                        className="object-contain drop-shadow-md"
                        sizes="240px"
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[9px] text-slate-300 px-0.5">
                    <span>Cổng Thuế • BHXH • Hải quan</span>
                    <span className="text-emerald-400 font-semibold">Sẵn sàng ký</span>
                  </div>
                </div>

                {/* Floating Card 1: Lower-Left below faceZone (bottom-[14%] left-0) */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[14%] left-0 z-20 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2.5 max-w-[205px]"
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

                {/* Floating Card 2: Lower-Right below faceZone (bottom-[14%] right-0) — balanced symmetrically like Slide 1, 3, 4 */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[14%] right-0 z-20 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2 max-w-[195px]"
                >
                  <KeyRound className="h-4 w-4 text-primary shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-navy text-[11px] leading-tight whitespace-nowrap truncate">
                      Phần cứng PKI
                    </div>
                    <div className="text-[10px] text-slate-500 font-medium whitespace-nowrap truncate">
                      HSM chuyên dụng
                    </div>
                  </div>
                </div>
              </div>
            ) : active === 2 ? (
              /* Slide 3: HSM Server — Engineer + 3D HSM + 2 Floating Cards below faceZone */
              <div
                className="relative w-full h-full flex items-end justify-center min-w-0"
                key="slide-2"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* Middle Layer: IT Security Engineer (86% height, right-aligned) */}
                <div
                  className="relative z-10 h-[86%] w-auto flex items-end justify-end ml-auto"
                  data-hero-person="2"
                >
                  <Image
                    src="/images/people/team-three-people.webp"
                    alt="Đội ngũ chuyên gia vận hành hệ thống ký số tập trung HSM"
                    width={480}
                    height={550}
                    sizes="(max-width: 768px) 260px, 480px"
                    className="object-contain object-bottom h-full w-auto drop-shadow-2xl"
                  />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-60 h-4 bg-black/50 rounded-full blur-md z-0 pointer-events-none" />
                </div>

                {/* Front Product Graphic: 3D HSM Server at Upper-Left */}
                <div className="hidden sm:block absolute top-[8%] left-0 z-15 w-[140px] xl:w-[165px] aspect-[4/3] drop-shadow-2xl pointer-events-none">
                  <Image
                    src="/images/solutions/hsm-server.webp"
                    alt="Máy chủ ký số HSM 3D"
                    fill
                    className="object-contain"
                    sizes="165px"
                  />
                </div>

                {/* Floating Card 1: Lower-Left below faceZone & below HSM (bottom-[14%] left-0) */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[14%] left-0 z-20 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2.5 max-w-[205px]"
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

                {/* Floating Card 2: Lower-Right below faceZone (bottom-[14%] right-0) */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[14%] right-0 z-20 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2 max-w-[195px]"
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
              /* Slide 4: CA2 eInvoice — CSS Browser Frame + Consultant + 2 Non-overlapping Floating Cards */
              <div
                className="relative w-full h-full flex items-end justify-end min-w-0"
                key="slide-3"
                style={{
                  animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                }}
              >
                {/* Upper-Left Layer: CSS Browser Window Frame (does not overlap floating cards below) */}
                <div
                  data-ui-frame="true"
                  className="hidden sm:flex absolute top-[6%] left-0 z-15 w-[240px] xl:w-[270px] bg-slate-900 rounded-xl shadow-2xl border border-white/20 overflow-hidden flex-col min-w-0"
                >
                  <div className="px-3 py-1.5 bg-slate-800/95 border-b border-white/10 flex items-center justify-between min-w-0">
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="h-2 w-2 rounded-full bg-red-500/80" />
                      <span className="h-2 w-2 rounded-full bg-amber-500/80" />
                      <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="text-[9px] font-mono text-slate-300 truncate px-1.5">
                      CA2 eInvoice
                    </div>
                    <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 whitespace-nowrap shrink-0">
                      TT 78
                    </span>
                  </div>
                  <div className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden">
                    <Image
                      src="/images/solutions/einvoice-ui.webp"
                      alt="Giao diện phần mềm Hóa đơn điện tử CA2 eInvoice"
                      fill
                      className="object-cover object-top"
                      sizes="270px"
                    />
                  </div>
                </div>

                {/* Middle Layer: Consultant Person (86% height, standing on right) */}
                <div
                  className="relative z-10 h-[86%] w-auto flex items-end justify-end ml-auto"
                  data-hero-person="3"
                >
                  <Image
                    src="/images/people/person-consultant-headset.webp"
                    alt="Chuyên viên tư vấn triển khai Hóa đơn điện tử CA2 eInvoice"
                    width={450}
                    height={530}
                    sizes="(max-width: 768px) 250px, 450px"
                    className="object-contain object-bottom h-full w-auto drop-shadow-2xl"
                  />
                  <div className="absolute bottom-0 right-4 w-56 h-4 bg-black/50 rounded-full blur-md z-0 pointer-events-none" />
                </div>

                {/* Floating Card 1: Below CSS Browser Window on Left (never overlaps browser frame) */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[14%] left-0 z-20 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2.5 max-w-[205px]"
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

                {/* Floating Card 2: Lower-Right below shoulder (clear of face, arrows, and bottom dots) */}
                <div
                  data-floating-card="true"
                  className="hidden md:flex absolute bottom-[14%] right-0 z-20 bg-white/95 rounded-xl shadow-xl px-3.5 py-2.5 border border-slate-100 items-center gap-2 max-w-[195px]"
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

      {/* Navigation arrows — z-30 higher than floating cards (z-20) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Slide trước"
        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 h-11 w-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition-opacity opacity-90 lg:opacity-0 lg:hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        style={{ opacity: isHovered ? 1 : undefined }}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Slide tiếp theo"
        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 h-11 w-11 rounded-full bg-white/10 hover:bg-white/25 border border-white/15 flex items-center justify-center text-white transition-opacity opacity-90 lg:opacity-0 lg:hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        style={{ opacity: isHovered ? 1 : undefined }}
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Slide indicators / Dots — z-30 higher than floating cards (z-20) */}
      <div
        data-hero-dots="true"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2"
      >
        {SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActive(idx)}
            aria-label={`Chuyển đến slide ${idx + 1}: ${s.headline}`}
            className="p-2 cursor-pointer flex items-center justify-center -m-1"
          >
            <span
              className={`block transition-all rounded-full ${
                idx === active
                  ? "w-8 h-2 bg-accent-cyan shadow-sm"
                  : "w-2 h-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          </button>
        ))}

        {/* Play/Pause Button */}
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? "Bật tự động chuyển slide" : "Tạm dừng tự động chuyển slide"}
          className="ml-2 p-2 rounded-full text-white/60 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
        >
          {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
        </button>
      </div>
    </section>
  );
}
