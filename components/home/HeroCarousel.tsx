"use client";

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { CheckCircle2, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SigningMomentDemo } from "@/components/home/SigningMomentDemo";

/* ──────────────────────────────────────────────────────────
   Slide data — content is real except slide 4 (placeholder)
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
  bgClass: string;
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
    personImage: "/images/people/person-leader-hero.webp",
    personAlt: "Lãnh đạo doanh nghiệp ký số từ xa trên máy tính bảng",
    bgClass: "from-[#0A1B3D] via-[#0D2554] to-[#0A1B3D]",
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
    personImage: "/images/people/person-accountant-hero.webp",
    personAlt: "Kế toán viên sử dụng USB Token CA2 ký khai thuế",
    bgClass: "from-[#0A1B3D] via-[#0F2A5C] to-[#0A1B3D]",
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
    personImage: "/images/people/person-enterprise-hero.webp",
    personAlt: "Chuyên viên IT quản trị hệ thống ký số tập trung HSM",
    bgClass: "from-[#0A1B3D] via-[#091832] to-[#0D2554]",
  },
  {
    id: "combo-promo",
    badge: "Ưu đãi doanh nghiệp",
    headline: "Combo chữ ký số",
    headlineAccent: "& hóa đơn điện tử",
    description:
      "[CẦN NỘI DUNG THẬT] Liên hệ để nhận báo giá ưu đãi combo chữ ký số và hóa đơn điện tử Smart Invoice cho doanh nghiệp.",
    primaryCta: { text: "Nhận tư vấn", href: "#consult-form" },
    secondaryCta: { text: "Xem bảng giá", href: "#pricing-section" },
    personImage: "/images/people/person-consultant-form.webp",
    personAlt: "Chuyên viên tư vấn giải pháp chữ ký số cho doanh nghiệp",
    bgClass: "from-[#0A1B3D] via-[#10275A] to-[#0A1B3D]",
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
    () => false, // server snapshot
  );
  const [progressPct, setProgressPct] = useState(0);
  const progressRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Detect tab visibility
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
      if (diff > 0) { goNext(); } else { goPrev(); }
    }
  };

  const slide = SLIDES[active];

  return (
    <section
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Banner chính Nacencomm CA2"
      className="relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Slide container with fixed height */}
      <div
        className={`relative bg-gradient-to-br ${slide.bgClass} min-h-[560px] lg:min-h-[600px] flex items-center`}
        style={{ transition: `background ${TRANSITION_MS}ms ease-out` }}
        aria-live={shouldAutoplay ? "off" : "polite"}
        aria-atomic="true"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center py-12 lg:py-0">
            {/* Left: Text Content */}
            <div
              className="lg:col-span-6 space-y-5 text-left"
              key={slide.id}
              style={{
                animation: prefersReducedMotion ? "none" : `slideTextIn ${TRANSITION_MS}ms ease-out`,
              }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/90 text-xs font-semibold border border-white/15 backdrop-blur-sm">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent-cyan shrink-0" />
                <span>{slide.badge}</span>
              </div>

              {/* Headline */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-extrabold text-white leading-[1.15] tracking-tight max-w-lg">
                {slide.headline}
                <span className="text-primary-300 block mt-1">{slide.headlineAccent}</span>
              </h2>

              {/* Description */}
              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
                {slide.description}
              </p>

              {/* Dual CTA */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={slide.primaryCta.href}
                  className="inline-flex items-center justify-center font-semibold text-white px-6 py-3 rounded-lg bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all text-sm"
                >
                  {slide.primaryCta.text}
                </a>
                <a
                  href={slide.secondaryCta.href}
                  className="inline-flex items-center justify-center font-semibold text-white px-6 py-3 rounded-lg border-2 border-white/30 hover:border-white/60 bg-white/10 hover:bg-white/20 transition-all text-sm"
                >
                  {slide.secondaryCta.text}
                </a>
              </div>

              {/* Legal line — only on slide 1 */}
              {active === 0 && (
                <div className="pt-1 text-xs text-white/60 flex items-center gap-2 font-medium">
                  <CheckCircle2 className="h-3.5 w-3.5 text-accent-green shrink-0" />
                  <span>
                    Giấy phép{" "}
                    <span className="font-mono font-semibold text-white/80">414/GP-BTTTT</span> cấp
                    bởi Bộ Thông tin và Truyền thông
                  </span>
                </div>
              )}
            </div>

            {/* Right: Visual */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[320px] lg:min-h-[420px]">
              {active === 0 ? (
                /* Slide 1: Signing Moment Demo */
                <div className="w-full max-w-xl">
                  <SigningMomentDemo />
                </div>
              ) : (
                /* Slides 2-4: Person image + floating UI cards */
                <div
                  className="relative"
                  key={slide.id}
                  style={{
                    animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                  }}
                >
                  {slide.personImage && (
                    <Image
                      src={slide.personImage}
                      alt={slide.personAlt || ""}
                      width={500}
                      height={540}
                      className="relative z-10 object-contain max-h-[420px] w-auto mx-auto drop-shadow-2xl"
                      priority={active === 1}
                      loading={active === 1 ? "eager" : "lazy"}
                    />
                  )}
                  {/* Floating card 1 */}
                  {active === 1 && (
                    <div className="absolute top-8 -left-4 sm:left-0 z-20 bg-white rounded-xl shadow-lg px-3 py-2.5 text-xs max-w-[160px] border border-slate-100">
                      <div className="flex items-center gap-1.5 text-accent-green font-bold">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đã xác thực PKI
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-0.5 font-mono">SHA-256 / RSA 2048</div>
                    </div>
                  )}
                  {active === 2 && (
                    <div className="absolute top-8 -right-2 sm:right-0 z-20 bg-white rounded-xl shadow-lg px-3 py-2.5 text-xs max-w-[180px] border border-slate-100">
                      <div className="flex items-center gap-1.5 text-primary font-bold">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        API REST/SOAP
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">FIPS 140-2 Level 3</div>
                    </div>
                  )}
                  {active === 3 && (
                    <div className="absolute bottom-12 -left-2 sm:left-4 z-20 bg-white rounded-xl shadow-lg px-3 py-2.5 text-xs max-w-[180px] border border-slate-100">
                      <div className="font-bold text-foreground">[CẦN NỘI DUNG THẬT]</div>
                      <div className="text-[10px] text-muted-foreground mt-0.5">Placeholder ưu đãi</div>
                    </div>
                  )}
                </div>
              )}
            </div>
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
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? "Phát tự động" : "Tạm dừng tự động"}
          className="h-7 w-7 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur border border-white/15 flex items-center justify-center text-white transition-all focus-visible:ring-2 focus-visible:ring-white"
        >
          {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
        </button>
      </div>


    </section>
  );
}
