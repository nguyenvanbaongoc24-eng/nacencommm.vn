"use client";

import { useState, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

/* ── Product data (from products.json, simplified for carousel) ── */
interface Product {
  id: string;
  slug: string;
  shortName: string;
  tagline: string;
  badge: string;
  image: string;
  href: string;
}

const PRODUCTS: Product[] = [
  {
    id: "prod-remote-signing",
    slug: "chu-ky-so-tu-xa",
    shortName: "Remote Signing",
    tagline: "Ký số hợp pháp mọi lúc, mọi nơi trên smartphone",
    badge: "eIDAS SCAL2",
    image: "/images/solutions/remote-signing.webp",
    href: "/product/chu-ky-so-tu-xa",
  },
  {
    id: "prod-usb-token",
    slug: "chu-ky-so-usb-token",
    shortName: "USB Token CA2",
    tagline: "Khóa ký số phần cứng cho kế toán & kê khai công",
    badge: "FIPS 140-2",
    image: "/images/solutions/usb-token-ca2.webp",
    href: "/product/chu-ky-so-usb-token",
  },
  {
    id: "prod-hsm-server",
    slug: "chu-ky-so-hsm-1",
    shortName: "Ký số HSM",
    tagline: "Hạ tầng ký số tập trung cho ngân hàng & tập đoàn",
    badge: "FIPS 140-2 L3",
    image: "/images/solutions/hsm-server.webp",
    href: "/product/chu-ky-so-hsm-1",
  },
  {
    id: "prod-einvoice",
    slug: "hoa-don-dien-tu",
    shortName: "Hóa đơn điện tử",
    tagline: "Phát hành hóa đơn chuẩn Thông tư 78 & NĐ 123",
    badge: "NĐ 123/TT 78",
    image: "/images/solutions/ecosystem-hub-1440.webp",
    href: "/product/hoa-don-dien-tu",
  },
];

export function ProductCarousel() {
  const [scrollPos, setScrollPos] = useState(0);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);

  const updateScrollState = useCallback(() => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    setScrollPos(el.scrollLeft);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  const scroll = useCallback((direction: "left" | "right") => {
    if (!trackRef.current) return;
    const cardWidth = trackRef.current.firstElementChild
      ? (trackRef.current.firstElementChild as HTMLElement).offsetWidth + 24 // gap-6 = 24px
      : 340;
    const newPos =
      direction === "right"
        ? Math.min(trackRef.current.scrollLeft + cardWidth, trackRef.current.scrollWidth - trackRef.current.clientWidth)
        : Math.max(trackRef.current.scrollLeft - cardWidth, 0);
    trackRef.current.scrollTo({ left: newPos, behavior: "smooth" });
  }, []);

  const canScrollLeft = scrollPos > 4;

  return (
    <section className="py-16 lg:py-20 bg-paper scroll-mt-20" aria-labelledby="products-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              Sản phẩm & Dịch vụ
            </p>
            <h2
              id="products-heading"
              className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight"
            >
              Giải pháp chữ ký số toàn diện
            </h2>
          </div>
          {/* Desktop arrows */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Sản phẩm trước"
              className="h-10 w-10 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center justify-center text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Sản phẩm tiếp"
              className="h-10 w-10 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center justify-center text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable track */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          role="list"
        >
          {PRODUCTS.map((p) => (
            <Link
              key={p.id}
              href={p.href}
              role="listitem"
              className="group shrink-0 snap-start w-[280px] sm:w-[320px] lg:w-[calc(33.333%-16px)] bg-white rounded-2xl border border-border hover:border-primary/30 shadow-sm hover:shadow-md transition-all overflow-hidden"
            >
              {/* Image */}
              <div className="relative aspect-[2/1] bg-paper overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.shortName}
                  fill
                  className="object-contain p-6 group-hover:scale-[1.03] transition-transform duration-300"
                  sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 33vw"
                />
                {/* Badge */}
                <span className="absolute top-3 left-3 text-[10px] font-bold px-2 py-1 rounded-md bg-primary/10 text-primary">
                  {p.badge}
                </span>
              </div>
              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-foreground text-base mb-1.5 group-hover:text-primary transition-colors">
                  {p.shortName}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                  {p.tagline}
                </p>
                <span className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-primary group-hover:gap-2 transition-all">
                  Tìm hiểu thêm
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
