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
    personImage: "/images/people/person-leader-phone.webp",
    personAlt: "Lãnh đạo doanh nghiệp phê duyệt ký số từ xa trên điện thoại",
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
    personImage: "/images/people/person-accountant-laptop.webp",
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
    personImage: "/images/people/person-it-engineer.webp",
    personAlt: "Chuyên viên IT quản trị hệ thống ký số tập trung HSM",
    bgClass: "from-[#0A1B3D] via-[#091832] to-[#0D2554]",
  },
  {
    id: "bitdefender-promo",
    badge: "Ưu đãi bảo mật hợp tác Bitdefender",
    headline: "Bảo vệ tài sản số",
    headlineAccent: "tặng đến 12 tháng bản quyền",
    description:
      "Chương trình ưu đãi bản quyền Bitdefender: Đăng ký 1-3 năm tặng thêm 6-12 tháng sử dụng. Đặc biệt tặng 01 tháng miễn phí cho khách hàng gia hạn Chữ ký số CA2.",
    primaryCta: { text: "Đăng ký nhận ưu đãi", href: "#consult-form" },
    secondaryCta: { text: "Xem chi tiết chương trình", href: "/news/bitdefender-bao-mat-uu-dai-nacencomm" },
    personImage: "/images/people/person-consultant-headset.webp",
    personAlt: "Chuyên viên tư vấn Nacencomm hỗ trợ chương trình ưu đãi bảo mật Bitdefender",
    bgClass: "from-[#0A1B3D] via-[#0E2858] to-[#0A1B3D]",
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
                /* Slide 1: Remote Signing with Leader Person + Phone App Mockup + Signing Moment Demo */
                <div
                  className="relative w-full flex flex-col sm:flex-row items-center justify-center gap-4 lg:gap-5"
                  key="slide-0"
                  style={{
                    animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                  }}
                >
                  {/* Phone frame with real app screenshot */}
                  <div className="relative w-[130px] sm:w-[150px] aspect-[9/19] rounded-[1.75rem] border-4 border-slate-700 bg-slate-900 shadow-2xl overflow-hidden shrink-0 hidden sm:block">
                    <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-2.5 bg-black rounded-full z-20" />
                    <Image
                      src="/images/solutions/ui-remote-signing-form.webp"
                      alt="Giao diện ứng dụng CA2 Remote Signing"
                      fill
                      className="object-cover"
                      sizes="150px"
                      priority
                    />
                  </div>

                  {/* Interactive Signing Moment Demo */}
                  <div className="flex-1 w-full max-w-md">
                    <SigningMomentDemo />
                  </div>

                  {/* Person Leader Phone */}
                  <div className="relative hidden xl:block w-[150px] h-[360px] shrink-0">
                    <Image
                      src="/images/people/person-leader-phone.webp"
                      alt="Lãnh đạo phê duyệt ký số từ xa"
                      fill
                      className="object-contain object-bottom drop-shadow-2xl"
                      sizes="150px"
                      priority
                    />
                  </div>
                </div>
              ) : active === 1 ? (
                /* Slide 2: USB Token - Accountant with Laptop + Clean USB */
                <div
                  className="relative flex items-center justify-center"
                  key="slide-1"
                  style={{
                    animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                  }}
                >
                  <Image
                    src="/images/people/person-accountant-laptop.webp"
                    alt="Kế toán viên sử dụng USB Token CA2 ký khai thuế"
                    width={480}
                    height={460}
                    className="relative z-10 object-contain max-h-[380px] w-auto drop-shadow-2xl"
                    priority
                  />
                  {/* Floating Clean USB Card */}
                  <div className="absolute -bottom-2 right-0 sm:right-4 z-20 bg-white rounded-xl shadow-xl px-3 py-2 border border-slate-100 flex items-center gap-3">
                    <div className="w-14 h-8 relative">
                      <Image
                        src="/images/solutions/usb-clean.webp"
                        alt="USB Token CA2 phần cứng"
                        fill
                        className="object-contain"
                        sizes="56px"
                      />
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-bold text-foreground">USB Token CA2</div>
                      <div className="text-[10px] text-accent-green font-semibold flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Chuẩn FIPS 140-2
                      </div>
                    </div>
                  </div>
                  {/* PKI Status Card */}
                  <div className="absolute top-6 left-0 sm:left-2 z-20 bg-white rounded-xl shadow-lg px-3 py-2 text-xs border border-slate-100">
                    <div className="flex items-center gap-1.5 text-accent-green font-bold">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Đã xác thực PKI
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-0.5 font-mono">SHA-256 / RSA 2048</div>
                  </div>
                </div>
              ) : active === 2 ? (
                /* Slide 3: HSM Server - Male IT Engineer + HSM Appliance */
                <div
                  className="relative flex items-center justify-center"
                  key="slide-2"
                  style={{
                    animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                  }}
                >
                  <Image
                    src="/images/people/person-it-engineer.webp"
                    alt="Kỹ sư bảo mật quản trị hệ thống ký số tập trung HSM"
                    width={460}
                    height={460}
                    className="relative z-10 object-contain max-h-[380px] w-auto drop-shadow-2xl"
                  />
                  {/* Floating HSM Server Card */}
                  <div className="absolute -bottom-2 left-0 sm:left-4 z-20 bg-white rounded-xl shadow-xl px-3 py-2 border border-slate-100 flex items-center gap-3">
                    <div className="w-16 h-8 relative">
                      <Image
                        src="/images/solutions/hsm-server.webp"
                        alt="Máy chủ ký số HSM"
                        fill
                        className="object-contain"
                        sizes="64px"
                      />
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-bold text-foreground">HSM Server</div>
                      <div className="text-[10px] text-primary font-semibold flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> FIPS 140-2 L3
                      </div>
                    </div>
                  </div>
                  {/* High Speed API Card */}
                  <div className="absolute top-6 right-0 sm:right-2 z-20 bg-white rounded-xl shadow-lg px-3 py-2 text-xs border border-slate-100">
                    <div className="flex items-center gap-1.5 text-primary font-bold">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      API REST/SOAP
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">Tốc độ cao hàng nghìn ký/s</div>
                  </div>
                </div>
              ) : (
                /* Slide 4: Bitdefender Promo - Consultant with Headset + Floating Security Benefit Card */
                <div
                  className="relative flex items-center justify-center"
                  key="slide-3"
                  style={{
                    animation: prefersReducedMotion ? "none" : `slideFadeIn ${TRANSITION_MS}ms ease-out`,
                  }}
                >
                  <Image
                    src="/images/people/person-consultant-headset.webp"
                    alt="Chuyên viên tư vấn Nacencomm hỗ trợ chương trình ưu đãi bảo mật Bitdefender"
                    width={500}
                    height={460}
                    className="relative z-10 object-contain max-h-[380px] w-auto drop-shadow-2xl"
                  />
                  {/* Floating Promo Benefit Card */}
                  <div className="absolute bottom-6 left-0 sm:left-4 z-20 bg-white/95 backdrop-blur-md rounded-xl shadow-2xl p-4 text-xs border border-slate-100 max-w-[260px]">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="font-bold text-navy text-[13px]">Ưu đãi Bitdefender</span>
                    </div>
                    <div className="text-[11px] text-slate-700 font-medium leading-relaxed">
                      • Tặng <span className="text-primary font-bold">06 – 12 tháng</span> bản quyền thiết bị
                    </div>
                    <div className="text-[11px] text-slate-700 font-medium leading-relaxed mt-0.5">
                      • Tặng <span className="text-emerald-600 font-bold">01 tháng</span> khi gia hạn CKS CA2
                    </div>
                    <div className="text-[9px] text-slate-400 mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between">
                      <span>Hiệu lực từ 10/11/2026</span>
                      <span className="text-primary font-semibold">Chính hãng</span>
                    </div>
                  </div>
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
