"use client";

import React, { useState, useRef, useId } from "react";
import { Users, Handshake, Award } from "lucide-react";
import { PartnerMarquee } from "./PartnerMarquee";
import { AwardsShowcase } from "./AwardsShowcase";
import type { ContentPartner, ContentAward } from "@/lib/content/types";

export interface TrustEcosystemSectionProps {
  customers: ContentPartner[];
  partners: ContentPartner[];
  awards: ContentAward[];
  id?: string;
  className?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
}

type TabType = "customers" | "partners" | "awards";

export function TrustEcosystemSection({
  customers,
  partners,
  awards,
  id = "khach-hang-doi-tac",
  className = "",
  badge = "Hệ sinh thái & Năng lực được công nhận",
  title = "Khách hàng, Đối tác & Giải thưởng",
  subtitle = "Hợp tác cùng các tổ chức tài chính, doanh nghiệp và đối tác an ninh mật mã hàng đầu.",
}: TrustEcosystemSectionProps) {
  const [activeTab, setActiveTab] = useState<TabType>("customers");
  const tabListRef = useRef<HTMLDivElement>(null);
  const baseId = useId();

  const tabDefs: Array<{ id: TabType; label: string; icon: React.ReactNode; count: number }> = [
    {
      id: "customers",
      label: "Khách hàng",
      icon: <Users className="h-4 w-4" />,
      count: customers.length,
    },
    {
      id: "partners",
      label: "Đối tác",
      icon: <Handshake className="h-4 w-4" />,
      count: partners.length,
    },
    {
      id: "awards",
      label: "Giải thưởng & Chứng nhận",
      icon: <Award className="h-4 w-4" />,
      count: awards.length,
    },
  ];

  // WAI-ARIA Keyboard navigation for tabs (ArrowLeft, ArrowRight, Home, End)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex: number | null = null;

    if (e.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabDefs.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabDefs.length) % tabDefs.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = tabDefs.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextTab = tabDefs[nextIndex];
      setActiveTab(nextTab.id);
      const tabButtons = tabListRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]');
      tabButtons?.[nextIndex]?.focus();
    }
  };

  return (
    <section
      id={id}
      className={`snap-section py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white via-surface/40 to-white border-b border-border/80 ${className}`}
      aria-labelledby={`${baseId}-heading`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header - Enterprise SaaS aesthetic, no fabricated metrics */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          {badge && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary-700 border border-primary/20 mb-3 select-none">
              <span>{badge}</span>
            </div>
          )}

          <h2
            id={`${baseId}-heading`}
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight leading-tight"
          >
            {title}
          </h2>

          {subtitle && (
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {subtitle}
            </p>
          )}

          {/* ARIA Accessible Tabs */}
          <div className="mt-8 flex justify-center">
            <div
              ref={tabListRef}
              role="tablist"
              aria-label="Nhóm danh mục khách hàng, đối tác và chứng nhận"
              className="inline-flex p-1.5 rounded-full bg-slate-100/90 border border-slate-200/80 shadow-2xs gap-1 max-w-full overflow-x-auto no-scrollbar"
            >
              {tabDefs.map((tab, index) => {
                const isActive = activeTab === tab.id;
                const tabId = `${baseId}-tab-${tab.id}`;
                const panelId = `${baseId}-panel-${tab.id}`;

                return (
                  <button
                    key={tab.id}
                    id={tabId}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls={panelId}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer select-none shrink-0 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? "bg-white text-primary shadow-xs"
                        : "text-slate-600 hover:text-foreground hover:bg-white/60"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    {tab.count > 0 && (
                      <span
                        className={`text-[11px] font-mono px-1.5 py-0.2 rounded-full ${
                          isActive
                            ? "bg-primary-50 text-primary font-bold"
                            : "bg-slate-200/70 text-slate-500"
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tab Panels */}
        <div className="mt-4">
          {/* Panel 1: Khách hàng */}
          <div
            id={`${baseId}-panel-customers`}
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`${baseId}-tab-customers`}
            hidden={activeTab !== "customers"}
            className="focus:outline-hidden"
          >
            {activeTab === "customers" && (
              <PartnerMarquee
                partners={customers}
                emptyMessage="Danh sách khách hàng đang được đối soát và cập nhật thỏa thuận hiển thị."
              />
            )}
          </div>

          {/* Panel 2: Đối tác */}
          <div
            id={`${baseId}-panel-partners`}
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`${baseId}-tab-partners`}
            hidden={activeTab !== "partners"}
            className="focus:outline-hidden"
          >
            {activeTab === "partners" && (
              <PartnerMarquee
                partners={partners}
                emptyMessage="Danh sách đối tác công nghệ đang được đối soát và cập nhật thỏa thuận hiển thị."
              />
            )}
          </div>

          {/* Panel 3: Giải thưởng & Chứng nhận */}
          <div
            id={`${baseId}-panel-awards`}
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`${baseId}-tab-awards`}
            hidden={activeTab !== "awards"}
            className="focus:outline-hidden"
          >
            {activeTab === "awards" && <AwardsShowcase awards={awards} />}
          </div>
        </div>
      </div>
    </section>
  );
}
