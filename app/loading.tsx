import React from "react";

export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Đang tải trang..."
      className="min-h-[70vh] w-full container mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-pulse"
    >
      {/* Hero / Header Skeleton */}
      <div className="max-w-3xl space-y-4">
        <div className="h-6 w-32 bg-muted/80 rounded-full" />
        <div className="h-10 sm:h-12 w-3/4 bg-muted/90 rounded-xl" />
        <div className="h-5 w-full bg-muted/60 rounded-md" />
        <div className="h-5 w-2/3 bg-muted/60 rounded-md" />
        <div className="flex gap-3 pt-3">
          <div className="h-10 w-36 bg-primary/20 rounded-lg" />
          <div className="h-10 w-28 bg-muted/80 rounded-lg" />
        </div>
      </div>

      {/* Grid cards skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-border/60 bg-card p-6 space-y-4 shadow-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-muted/80" />
            <div className="h-6 w-3/4 bg-muted/90 rounded-md" />
            <div className="space-y-2">
              <div className="h-4 w-full bg-muted/60 rounded-xs" />
              <div className="h-4 w-5/6 bg-muted/60 rounded-xs" />
              <div className="h-4 w-2/3 bg-muted/60 rounded-xs" />
            </div>
            <div className="h-9 w-full bg-muted/40 rounded-lg pt-2" />
          </div>
        ))}
      </div>

      <span className="sr-only">Đang tải nội dung...</span>
    </div>
  );
}
