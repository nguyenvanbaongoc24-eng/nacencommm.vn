"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { CmsMedia } from "@/types/content";
import { cn } from "@/lib/utils";

export interface CmsImageProps {
  media?: CmsMedia | null;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "3/2" | "auto";
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
  caption?: string;
  fallbackLabel?: string;
}

const aspectRatios: Record<string, string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
  "3/2": "aspect-[3/2]",
  auto: "aspect-auto",
};

export function CmsImage({
  media,
  src,
  alt,
  width,
  height,
  aspectRatio = "16/9",
  className,
  imageClassName,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 1200px",
  caption,
  fallbackLabel = "Ảnh đang được cập nhật",
}: CmsImageProps) {
  const [hasError, setHasError] = useState(false);

  // URL resolution: prioritize direct src, then media.url
  const resolvedUrl = src || media?.url || "";
  // Alt text resolution: prop alt, then media.alternativeText, default to "" for decorative
  const resolvedAlt = alt !== undefined ? alt : (media?.alternativeText ?? "");
  // Caption resolution: prop caption, then media.caption
  const resolvedCaption = caption ?? media?.caption;

  const ratioClass = aspectRatios[aspectRatio] || "aspect-[16/9]";
  const isAutoRatio = aspectRatio === "auto";

  // If no URL or image failed to load, render resilient placeholder
  if (!resolvedUrl || hasError) {
    return (
      <figure className={cn("w-full my-4", className)}>
        <div
          role="img"
          aria-label={resolvedAlt || fallbackLabel}
          className={cn(
            "w-full bg-muted/40 border border-dashed border-border/80 rounded-xl flex flex-col items-center justify-center p-6 text-center text-muted-foreground select-none transition-colors",
            isAutoRatio ? "min-h-[220px]" : ratioClass,
          )}
        >
          <div className="w-12 h-12 rounded-full bg-background/80 flex items-center justify-center shadow-xs mb-2 text-muted-foreground/70">
            <ImageOff className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-xs font-medium text-muted-foreground max-w-xs line-clamp-2">
            {fallbackLabel}
          </span>
        </div>
        {resolvedCaption && (
          <figcaption className="text-xs text-muted-foreground text-center mt-2 italic">
            {resolvedCaption}
          </figcaption>
        )}
      </figure>
    );
  }

  // If fixed dimensions are provided and not using aspect ratio container fill
  if (width && height && isAutoRatio) {
    return (
      <figure className={cn("w-full my-4", className)}>
        <div className="relative inline-block max-w-full overflow-hidden rounded-xl border border-border/60 bg-muted/20">
          <Image
            src={resolvedUrl}
            alt={resolvedAlt}
            width={width}
            height={height}
            priority={priority}
            onError={() => setHasError(true)}
            className={cn("max-w-full h-auto object-contain rounded-xl", imageClassName)}
          />
        </div>
        {resolvedCaption && (
          <figcaption className="text-xs text-muted-foreground text-center mt-2 italic">
            {resolvedCaption}
          </figcaption>
        )}
      </figure>
    );
  }

  // Standard responsive aspect-ratio container with fill
  return (
    <figure className={cn("w-full my-4", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-xl border border-border/60 bg-muted/20",
          ratioClass,
        )}
      >
        <Image
          src={resolvedUrl}
          alt={resolvedAlt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setHasError(true)}
          className={cn("object-cover transition-transform duration-300", imageClassName)}
        />
      </div>
      {resolvedCaption && (
        <figcaption className="text-xs text-muted-foreground text-center mt-2 italic">
          {resolvedCaption}
        </figcaption>
      )}
    </figure>
  );
}
export default CmsImage;
