"use client";

import React, { useEffect, useState } from "react";
import type { BlocksContent } from "@/types/content";
import { extractHeadings, HeadingEntry } from "./blocks-utils";
import { cn } from "@/lib/utils";
import { ListFilter } from "lucide-react";

export interface TableOfContentsProps {
  content?: BlocksContent | null;
  headings?: HeadingEntry[];
  className?: string;
  title?: string;
}

export function TableOfContents({
  content,
  headings: customHeadings,
  className,
  title = "Mục lục nội dung",
}: TableOfContentsProps) {
  const headings = customHeadings || extractHeadings(content);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!headings.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-80px 0px -60% 0px",
      },
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (!headings.length) {
    return null;
  }

  return (
    <nav
      aria-label="Mục lục bài viết"
      className={cn(
        "rounded-2xl border border-border bg-card p-5 shadow-xs transition-all",
        className,
      )}
    >
      <div className="flex items-center gap-2 mb-3 text-sm font-semibold text-foreground border-b border-border/60 pb-2">
        <ListFilter className="w-4 h-4 text-primary" aria-hidden="true" />
        <span>{title}</span>
      </div>
      <ul className="space-y-2 text-sm">
        {headings.map((item) => {
          const isActive = activeId === item.id;
          const indentClass =
            item.level === 3 ? "pl-3 text-xs" : item.level === 4 ? "pl-6 text-xs" : "font-medium";

          return (
            <li key={item.id} className={indentClass}>
              <a
                href={`#${item.id}`}
                className={cn(
                  "block py-0.5 transition-colors line-clamp-1 hover:text-primary",
                  isActive
                    ? "text-primary font-semibold border-l-2 border-primary pl-2 -ml-2"
                    : "text-muted-foreground",
                )}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default TableOfContents;
