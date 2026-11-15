"use client";

import { useState, useCallback, useRef, useEffect, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Pause,
  Play,
  Smartphone,
  KeyRound,
  Server,
  FileCheck2,
  Layers,
  Calculator,
  ShieldAlert,
  Ship,
  Lock,
  Clock,
} from "lucide-react";

interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  badge: string;
  image?: string;
  fallbackIcon: React.ReactNode;
  bgGradient: string;
  href: string;
}

const PRODUCTS: Product[] = [
  {
    id: "prod-remote-signing",
    slug: "chu-ky-so-tu-xa",
    name: "Ký số từ xa (Remote Signing)",
    tagline: "Ký số hợp pháp mọi lúc, mọi nơi trên thiết bị di động, chuẩn eIDAS SCAL2.",
    badge: "eIDAS SCAL2",
    image: "/images/solutions/remote-signing.webp",
    fallbackIcon: <Smartphone className="h-16 w-16 text-primary" />,
    bgGradient: "from-blue-50/80 via-indigo-50/40 to-slate-50",
    href: "/product/chu-ky-so-tu-xa",
  },
  {
    id: "prod-usb-token",
    slug: "chu-ky-so-usb-token",
    name: "Chữ ký số USB Token CA2",
    tagline: "Thiết bị phần cứng PKI an toàn cho kế toán, kê khai thuế điện tử và bảo hiểm xã hội.",
    badge: "FIPS 140-2",
    image: "/images/solutions/usb-clean-rotated.webp",
    fallbackIcon: <KeyRound className="h-16 w-16 text-primary" />,
    bgGradient: "from-slate-50 via-blue-50/40 to-indigo-50/30",
    href: "/product/chu-ky-so-usb-token",
  },
  {
    id: "prod-hsm-server",
    slug: "chu-ky-so-hsm-1",
    name: "Hạ tầng ký số tập trung HSM",
    tagline: "Ký số tốc độ cao hàng nghìn giao dịch mỗi giây cho ngân hàng, sàn TMĐT và tập đoàn.",
    badge: "FIPS 140-2 Level 3",
    image: "/images/solutions/hsm-server.webp",
    fallbackIcon: <Server className="h-16 w-16 text-primary" />,
    bgGradient: "from-slate-100 via-indigo-50/50 to-blue-50/60",
    href: "/product/chu-ky-so-hsm-1",
  },
  {
    id: "prod-einvoice",
    slug: "hoa-don-dien-tu",
    name: "Hóa đơn điện tử CA2 eInvoice",
    tagline: "Top 10 HĐĐT Tổng cục Thuế thẩm định, trung gian kết nối truyền nhận dữ liệu thuế.",
    badge: "NĐ 123 / TT 78",
    image: "/images/solutions/einvoice-ui.webp",
    fallbackIcon: <FileCheck2 className="h-16 w-16 text-primary" />,
    bgGradient: "from-emerald-50/70 via-blue-50/40 to-slate-50",
    href: "/product/hoa-don-dien-tu",
  },
  {
    id: "prod-signplatform",
    slug: "sign-platform",
    name: "Nền tảng ký số SignPlatform",
    tagline: "Bộ công cụ API Gateway tích hợp ký số đa giải pháp vào hệ thống ERP, CRM doanh nghiệp.",
    badge: "API Gateway",
    fallbackIcon: <Layers className="h-16 w-16 text-primary/80" />,
    bgGradient: "from-cyan-50/70 via-blue-50/50 to-slate-50",
    href: "/product/sign-platform",
  },
  {
    id: "prod-accounting",
    slug: "phan-mem-ke-toan",
    name: "Phần mềm Kế toán",
    tagline: "Tự động hóa quản trị tài chính, tích hợp ký hóa đơn điện tử một chạm tiện lợi.",
    badge: "Tích hợp Thuế",
    fallbackIcon: <Calculator className="h-16 w-16 text-primary/80" />,
    bgGradient: "from-slate-50 via-slate-100/60 to-blue-50/40",
    href: "/product/phan-mem-ke-toan",
  },
  {
    id: "prod-ebh",
    slug: "bao-hiem-xa-hoi-dien-tu",
    name: "Kê khai BHXH điện tử (eBH)",
    tagline: "Đơn vị I-VAN được BHXH Việt Nam ủy quyền tiếp nhận và ký gửi hồ sơ trực tuyến.",
    badge: "I-VAN BHXH",
    fallbackIcon: <ShieldAlert className="h-16 w-16 text-emerald-600/80" />,
    bgGradient: "from-emerald-50/60 via-teal-50/40 to-slate-50",
    href: "/product/bao-hiem-xa-hoi-dien-tu",
  },
  {
    id: "prod-covan",
    slug: "co-van-hai-quan",
    name: "CO-VAN Hải quan điện tử",
    tagline: "Truyền nhận tờ khai hải quan VNACCS/VCIS thông suốt 24/7 với chữ ký số CA2.",
    badge: "Hải quan VN",
    fallbackIcon: <Ship className="h-16 w-16 text-blue-600/80" />,
    bgGradient: "from-blue-50/70 via-indigo-50/50 to-slate-50",
    href: "/product/co-van-hai-quan",
  },
  {
    id: "prod-ssl",
    slug: "chung-thu-so-ssl",
    name: "Chứng thư số SSL / TLS",
    tagline: "Bảo vệ tên miền website, mã hóa dữ liệu 256-bit chuẩn quốc tế, bảo hiểm uy tín.",
    badge: "Mã hóa 256-bit",
    fallbackIcon: <Lock className="h-16 w-16 text-indigo-600/80" />,
    bgGradient: "from-indigo-50/70 via-blue-50/40 to-slate-50",
    href: "/product/chung-thu-so-ssl",
  },
  {
    id: "prod-tsa",
    slug: "dich-vu-dau-thoi-gian-tsa",
    name: "Dấu thời gian điện tử (TSA)",
    tagline: "Xác thực thời điểm ký số theo tiêu chuẩn RFC 3161, chống chối bỏ tính pháp lý tài liệu.",
    badge: "RFC 3161",
    fallbackIcon: <Clock className="h-16 w-16 text-amber-600/80" />,
    bgGradient: "from-amber-50/60 via-orange-50/30 to-slate-50",
    href: "/product/dich-vu-dau-thoi-gian-tsa",
  },
];

const AUTOPLAY_INTERVAL = 6000;

export function ProductCarousel() {
  const [scrollPos, setScrollPos] = useState(0);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const prefersReducedMotion = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

  // Tab visibility
  useEffect(() => {
    const handleVis = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVis);
    return () => document.removeEventListener("visibilitychange", handleVis);
  }, []);

  const updateScrollState = useCallback(() => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    setScrollPos(el.scrollLeft);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);

    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 24
      : 360;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setCurrentIndex(Math.min(idx, PRODUCTS.length - 1));
  }, []);

  const scrollToIndex = useCallback((index: number) => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 24
      : 360;
    const targetLeft = index * cardWidth;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, []);

  const scrollDirection = useCallback(
    (direction: "left" | "right") => {
      if (!trackRef.current) return;
      const el = trackRef.current;
      const cardWidth = el.firstElementChild
        ? (el.firstElementChild as HTMLElement).offsetWidth + 24
        : 360;
      const newPos =
        direction === "right"
          ? Math.min(el.scrollLeft + cardWidth, el.scrollWidth - el.clientWidth)
          : Math.max(el.scrollLeft - cardWidth, 0);
      el.scrollTo({ left: newPos, behavior: "smooth" });
    },
    [],
  );

  // Autoplay loop
  const shouldAutoplay = !isPaused && !isHovered && !isFocused && isTabVisible && !prefersReducedMotion;

  useEffect(() => {
    if (!shouldAutoplay) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      if (!trackRef.current) return;
      const el = trackRef.current;
      const cardWidth = el.firstElementChild
        ? (el.firstElementChild as HTMLElement).offsetWidth + 24
        : 360;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 10) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollTo({ left: el.scrollLeft + cardWidth, behavior: "smooth" });
      }
    }, AUTOPLAY_INTERVAL);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [shouldAutoplay]);

  const canScrollLeft = scrollPos > 8;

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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-sm font-semibold text-primary mb-1">
              Danh mục giải pháp
            </p>
            <h2
              id="products-heading"
              className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight"
            >
              Hệ sinh thái chữ ký số & bảo mật số toàn diện
            </h2>
          </div>

          {/* Controls: Left/Right + Pause/Play */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Bật tự động chuyển" : "Tạm dừng tự động chuyển"}
              className="h-10 px-3 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors shadow-xs"
            >
              {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isPaused ? "Tiếp tục" : "Tạm dừng"}</span>
            </button>

            <button
              onClick={() => scrollDirection("left")}
              disabled={!canScrollLeft}
              aria-label="Sản phẩm trước"
              className="h-10 w-10 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center justify-center text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-xs"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              onClick={() => scrollDirection("right")}
              disabled={!canScrollRight}
              aria-label="Sản phẩm tiếp"
              className="h-10 w-10 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center justify-center text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-xs"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable track: 3 cards desktop, 1.2 cards mobile */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          role="region"
          aria-label="Danh sách sản phẩm chữ ký số"
        >
          {PRODUCTS.map((p, idx) => (
            <Link
              key={p.id}
              href={p.href}
              className="group shrink-0 snap-start w-[84vw] sm:w-[340px] lg:w-[calc(33.333%-16px)] bg-white rounded-2xl border border-slate-200/80 hover:border-primary/40 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Product Visual Area: min 280px desktop, ratio 16:10, object ~70% height */}
              <div
                className={`relative min-h-[260px] sm:min-h-[280px] h-[280px] w-full bg-gradient-to-b ${p.bgGradient} flex items-center justify-center overflow-hidden p-6`}
              >
                {/* Standards Badge - In corner, not overlapping subject */}
                <span className="absolute top-4 right-4 z-10 px-2.5 py-1 text-[11px] font-bold rounded-md bg-white/95 backdrop-blur border border-slate-200/80 text-navy shadow-xs">
                  {p.badge}
                </span>

                {/* Subject: Image or Standardized Fallback Icon */}
                {p.image ? (
                  <div className="relative h-[78%] max-h-[220px] w-full flex items-center justify-center">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-contain drop-shadow-md group-hover:scale-[1.03] transition-transform duration-300"
                      sizes="(max-width: 640px) 84vw, (max-width: 1024px) 340px, 33vw"
                    />
                  </div>
                ) : (
                  <div className="relative h-[78%] max-h-[220px] w-full flex flex-col items-center justify-center group-hover:scale-[1.03] transition-transform duration-300">
                    <div className="p-5 rounded-2xl bg-white/80 shadow-xs border border-white flex items-center justify-center">
                      {p.fallbackIcon}
                    </div>
                    <span className="mt-3 text-[11px] font-medium text-slate-500">
                      Chuẩn hóa giao thức CA2
                    </span>
                  </div>
                )}

                {/* Soft shadow under object */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-3 bg-black/[0.04] rounded-full blur-xs" />
              </div>

              {/* Product Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-2 group-hover:text-primary transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                    {p.tagline}
                  </p>
                </div>

                <div className="pt-4 mt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:gap-2.5 transition-all">
                    Xem thông số kỹ thuật & Báo giá
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">
                    0{idx + 1}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Carousel Dots Indicators */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {PRODUCTS.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              aria-label={`Chuyển đến sản phẩm số ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === currentIndex
                  ? "w-8 bg-primary"
                  : "w-2 bg-slate-200 hover:bg-slate-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
