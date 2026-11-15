"use client";

import { useRef, useState, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Clock, ArrowRight } from "lucide-react";

interface NewsItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  publishedDate: string;
  readTime: string;
}

interface NewsCarouselProps {
  items: NewsItem[];
}

export function NewsCarousel({ items }: NewsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollPos, setScrollPos] = useState(0);
  const [canRight, setCanRight] = useState(true);

  const updateScrollState = useCallback(() => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    setScrollPos(el.scrollLeft);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  const scroll = useCallback(
    (direction: "left" | "right") => {
      if (!trackRef.current) return;
      const cardW = trackRef.current.firstElementChild
        ? (trackRef.current.firstElementChild as HTMLElement).offsetWidth + 20
        : 360;
      const newPos =
        direction === "right"
          ? Math.min(trackRef.current.scrollLeft + cardW, trackRef.current.scrollWidth - trackRef.current.clientWidth)
          : Math.max(trackRef.current.scrollLeft - cardW, 0);
      trackRef.current.scrollTo({ left: newPos, behavior: "smooth" });
    },
    [],
  );

  if (!items || items.length === 0) return null;

  const canLeft = scrollPos > 4;

  return (
    <section className="py-14 lg:py-16 bg-white scroll-mt-20" aria-labelledby="news-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              Cẩm nang & Tin tức
            </p>
            <h2
              id="news-heading"
              className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight"
            >
              Kiến thức chữ ký số
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canLeft}
              aria-label="Bài viết trước"
              className="h-9 w-9 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center justify-center text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canRight}
              aria-label="Bài viết tiếp"
              className="h-9 w-9 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center justify-center text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Track */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          role="list"
        >
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/news/${item.slug}`}
              role="listitem"
              className="group shrink-0 snap-start w-[300px] sm:w-[340px] lg:w-[calc(33.333%-14px)] bg-paper rounded-xl border border-border hover:border-primary/30 shadow-sm hover:shadow-md transition-all p-5"
            >
              {/* Category chip */}
              <span className="inline-block text-[10px] font-bold uppercase tracking-wide text-primary bg-primary/8 px-2 py-0.5 rounded-md mb-3">
                {item.category}
              </span>

              <h3 className="font-bold text-foreground text-sm leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>

              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                {item.summary}
              </p>

              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {item.readTime}
                </span>
                <span className="flex items-center gap-1 text-primary font-semibold group-hover:gap-1.5 transition-all">
                  Đọc tiếp
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View all link */}
        <div className="mt-8 text-center">
          <Link
            href="/news-list"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover transition-colors"
          >
            Xem tất cả bài viết
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
