"use client";

import { useState, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight, Clock } from "lucide-react";
import { Post } from "@/types/content";

interface NewsCarouselProps {
  items: Post[];
}

export function NewsCarousel({ items }: NewsCarouselProps) {
  const [scrollPos, setScrollPos] = useState(0);
  const [canRight, setCanRight] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);

  const updateScrollState = useCallback(() => {
    if (!trackRef.current) return;
    const el = trackRef.current;
    setScrollPos(el.scrollLeft);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  const scroll = useCallback(
    (direction: "left" | "right") => {
      if (!trackRef.current) return;
      const cardWidth = trackRef.current.firstElementChild
        ? (trackRef.current.firstElementChild as HTMLElement).offsetWidth + 20
        : 340;
      const newPos =
        direction === "right"
          ? Math.min(trackRef.current.scrollLeft + cardWidth, trackRef.current.scrollWidth - trackRef.current.clientWidth)
          : Math.max(trackRef.current.scrollLeft - cardWidth, 0);
      trackRef.current.scrollTo({ left: newPos, behavior: "smooth" });
    },
    [],
  );

  if (!items || items.length === 0) return null;

  const canLeft = scrollPos > 4;

  return (
    <section id="knowledge-news" className="snap-section py-14 sm:py-18 lg:py-20 bg-white border-t border-slate-100 flex flex-col justify-center" aria-labelledby="news-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-sm font-semibold text-primary mb-1">
              Cẩm nang & tin tức
            </p>
            <h2
              id="news-heading"
              className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight"
            >
              Kiến thức ký số & quy định pháp lý mới
            </h2>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={() => scroll("left")}
              disabled={!canLeft}
              aria-label="Bài viết trước"
              className="h-10 w-10 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center justify-center text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-xs"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canRight}
              aria-label="Bài viết tiếp"
              className="h-10 w-10 rounded-full border border-border bg-white hover:bg-slate-50 flex items-center justify-center text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors shadow-xs"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Track */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          role="region"
          aria-label="Danh sách tin tức và cẩm nang ký số"
        >
          {items.map((item) => {
            const hasThumbnail = Boolean(item.thumbnail);
            const authorName = typeof item.author === "object" && item.author !== null ? item.author.name : (item.author || "Ban Biên tập Nacencomm");
            const authorAvatar = typeof item.author === "object" && item.author !== null ? item.author.avatar : undefined;
            const publishedDate = item.publishedAt || item.publishedDate;
            const excerpt = item.excerpt || item.summary;

            return (
              <Link
                key={item.id}
                href={`/news/${item.slug}`}
                className="group shrink-0 snap-start w-[84vw] sm:w-[340px] lg:w-[calc(33.333%-16px)] bg-paper rounded-2xl border border-slate-200/80 hover:border-primary/40 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* 16:9 Thumbnail or Branded Fallback */}
                <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#0A1B3D] via-[#0F2A5C] to-[#123673] flex items-center justify-center">
                  {hasThumbnail ? (
                    <Image
                      src={item.thumbnail!}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      sizes="(max-width: 640px) 84vw, (max-width: 1024px) 340px, 33vw"
                    />
                  ) : (
                    /* Branded Fallback: Navy/Blue Gradient with subtle N Symbol */
                    <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center select-none">
                      {/* Subdued N mark */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/brand/nacencomm-symbol.svg"
                        alt=""
                        className="h-16 w-16 opacity-25 object-contain"
                      />
                      <span className="mt-2 text-[11px] font-semibold tracking-wider uppercase text-blue-200/70">
                        Nacencomm CA2 Insights
                      </span>
                    </div>
                  )}

                  {/* Category chip over image */}
                  <span className="absolute top-3.5 left-3.5 z-10 text-[11px] font-bold px-2.5 py-1 rounded-md bg-white/95 backdrop-blur text-navy shadow-xs">
                    {item.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-foreground text-base sm:text-lg leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                      {excerpt}
                    </p>
                  </div>

                  {/* Author Bar + Meta */}
                  <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-2 min-w-0">
                      {authorAvatar ? (
                        <div className="relative h-6 w-6 rounded-full overflow-hidden bg-slate-200 shrink-0 border border-slate-100">
                          <Image
                            src={authorAvatar}
                            alt={authorName}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="h-6 w-6 rounded-full bg-primary/10 text-primary font-bold text-[10px] flex items-center justify-center shrink-0">
                          N
                        </div>
                      )}
                      <span className="font-medium text-slate-700 truncate text-[11px] sm:text-xs">
                        {authorName}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0 text-[11px] text-slate-600 font-mono">
                      <span>{publishedDate}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {item.readTime}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* View all link */}
        <div className="mt-10 text-center">
          <Link
            href="/news-list"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover transition-colors px-5 py-2.5 rounded-full bg-primary-50 hover:bg-primary-100/70"
          >
            Xem tất cả bài viết trong thư viện
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
