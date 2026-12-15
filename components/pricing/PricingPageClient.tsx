"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Check,
  FileSpreadsheet,
  FileText,
  KeyRound,
  PhoneCall,
  Server,
  Shield,
  Smartphone,
  User,
} from "lucide-react";
import {
  CA2_SP_NOTES,
  CA2_SP_PLANS,
  EBH_INCLUSIONS,
  EBH_PLANS,
  EFY_PLANS,
  EFY_SETUP_FEE,
  EINVOICE_PLANS,
  EINVOICE_SETUP_FEE,
  EfyContractType,
  EInvoiceLine,
  HSM_PLANS,
  PRICING_GROUPS,
  PRICING_META,
  PricingGroupId,
  REMOTE_SIGNING_NOTES,
  REMOTE_SIGNING_PER_SIGN,
  REMOTE_SIGNING_PLANS,
  RemoteSigningAudience,
  USB_TOKEN_PLANS,
  UsbTokenAction,
  UsbTokenAudience,
  formatVnd,
} from "@/data/pricing";
import { COMPANY_INFO } from "@/lib/company";
import { trackEvent } from "@/lib/analytics";
import { LeadForm } from "@/components/forms/LeadForm";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CodeChip } from "@/components/ui/CodeChip";
import { AnimatedPrice } from "./AnimatedPrice";
import { SegmentedControl } from "./SegmentedControl";
import { ContractEstimator, InvoiceEstimator } from "./PricingEstimators";
import { PricingSupportSections } from "./PricingSupportSections";
import { PricingReveal } from "./PricingReveal";

type QuickPersona = "business" | "individual";

export function PricingPageClient() {
  const [persona, setPersona] = useState<QuickPersona>("business");
  const [includeVat, setIncludeVat] = useState<boolean>(false); // Mặc định "Chưa VAT" cho DN
  const [activeGroup, setActiveGroup] = useState<PricingGroupId>("usb-token");
  const [isStickyCompact, setIsStickyCompact] = useState<boolean>(false);

  // Group 1: USB Token state
  const [usbAudience, setUsbAudience] = useState<UsbTokenAudience>("organization");
  const [usbAction, setUsbAction] = useState<UsbTokenAction>("new");

  // Group 2: Remote Signing state
  const [rsAudience, setRsAudience] = useState<RemoteSigningAudience>("organization");

  // Group 4: EFY tab state
  const [efyType, setEfyType] = useState<EfyContractType>("labor");

  // Group 5: eInvoice line state
  const [eInvoiceLine, setEInvoiceLine] = useState<EInvoiceLine>("einvoice");

  // Quote form preselection when clicking a plan CTA
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | undefined>(undefined);
  const [selectedPlanNote, setSelectedPlanNote] = useState<string | undefined>(undefined);

  // Hide mobile sticky bar when quote form is visible
  const [isQuoteVisible, setIsQuoteVisible] = useState<boolean>(false);
  const quoteSectionRef = useRef<HTMLElement | null>(null);

  // Sliding underline indicator for sticky group nav
  const navTrackRef = useRef<HTMLDivElement | null>(null);
  const navItemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useEffect(() => {
    trackEvent("pricing_view", { page_path: "/bang-gia" });
  }, []);

  // Measure sliding underline position on activeGroup change & resize
  useEffect(() => {
    const updateIndicator = () => {
      const track = navTrackRef.current;
      const activeEl = navItemRefs.current[activeGroup];
      if (!track || !activeEl) return;
      setIndicatorStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
      });
    };
    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeGroup]);

  // Compact sticky sub-nav on scroll
  useEffect(() => {
    const onScroll = () => {
      setIsStickyCompact(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for sticky 6-group sub-navigation
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    const elements = PRICING_GROUPS.map((g) => document.getElementById(g.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveGroup(visible[0].target.id as PricingGroupId);
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Observe quote section so mobile sticky bar never overlaps form
  useEffect(() => {
    const el = quoteSectionRef.current;
    if (!el || typeof window === "undefined" || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsQuoteVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToQuote = useCallback(
    (productSlug?: string, note?: string, ctaLocation = "pricing_card") => {
      if (productSlug) setSelectedProductSlug(productSlug);
      if (note) setSelectedPlanNote(note);
      trackEvent("cta_quote_click", {
        product_slug: productSlug || "general",
        cta_location: ctaLocation,
      });

      const target = document.getElementById("pricing-quote-form");
      if (target) {
        const prefersReduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
      }
    },
    []
  );

  const handlePersonaChange = (next: QuickPersona) => {
    setPersona(next);
    if (next === "business") {
      setUsbAudience("organization");
      setRsAudience("organization");
    } else {
      setUsbAudience("individual");
      setRsAudience("individual");
    }
    trackEvent("pricing_tab_change", {
      group_id: "hero_persona",
      audience: next,
    });
  };

  const handleVatToggle = (nextVat: "excl" | "incl") => {
    const isIncl = nextVat === "incl";
    setIncludeVat(isIncl);
    trackEvent("pricing_tab_change", {
      group_id: "vat_toggle",
      vat_mode: isIncl ? "incl_vat" : "excl_vat",
    });
  };

  const usbPlans = useMemo(
    () =>
      USB_TOKEN_PLANS.filter(
        (p) => p.audience === usbAudience && p.action === usbAction
      ),
    [usbAudience, usbAction]
  );

  const rsPlans = useMemo(
    () => REMOTE_SIGNING_PLANS.filter((p) => p.audience === rsAudience),
    [rsAudience]
  );

  const hsmRentals = useMemo(
    () => HSM_PLANS.filter((p) => p.subGroup === "device_rental"),
    []
  );
  const hsmVidPro = useMemo(
    () => HSM_PLANS.filter((p) => p.subGroup === "vid_stamp_pro"),
    []
  );

  const efyFiltered = useMemo(
    () => EFY_PLANS.filter((p) => p.contractType === efyType),
    [efyType]
  );

  const eInvoiceFiltered = useMemo(
    () => EINVOICE_PLANS.filter((p) => p.line === eInvoiceLine),
    [eInvoiceLine]
  );

  // Live hero mini preview numbers (strictly confirmed prices from data/pricing.ts)
  const heroPreviewUsb = useMemo(() => {
    const targetId = persona === "business" ? "usb-org-new-12m" : "usb-ind-new-12m";
    return USB_TOKEN_PLANS.find((p) => p.id === targetId)!;
  }, [persona]);

  const heroPreviewRs = useMemo(() => {
    const targetId = persona === "business" ? "rs-dn-1y" : "rs-cn-1y";
    return REMOTE_SIGNING_PLANS.find((p) => p.id === targetId)!;
  }, [persona]);

  const vatLabel8 = includeVat ? "Đã gồm VAT (8%)" : "Chưa gồm VAT (8%)";
  const vatLabel10 = includeVat ? "Đã gồm VAT (10%)" : "Chưa gồm VAT (10%)";

  return (
    <main className="flex-1 bg-background pb-24 lg:pb-0">
      {/* A. HERO BÁO GIÁ — Nền gradient tĩnh Navy -> Blue + Khung lọc & xem nhanh */}
      <section
        id="pricing-hero"
        data-pricing-section="true"
        className="border-b border-navy/20 bg-gradient-to-br from-[#0A1B3D] via-[#0B2A66] to-[#0B5FFF] py-16 lg:py-24 text-white"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                <span className="h-2 w-2 rounded-full bg-accent-cyan" aria-hidden="true" />
                <span>
                  Đã xác thực · Giấy phép {COMPANY_INFO.license.number} · Cập nhật{" "}
                  {PRICING_META.lastReviewed.split("-").reverse().join("/")}
                </span>
              </div>

              <h1
                data-section-heading="true"
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white leading-[1.16]"
              >
                Bảng giá dịch vụ chữ ký số và hóa đơn điện tử
              </h1>

              <p className="max-w-[60ch] text-sm sm:text-base text-white/85 leading-relaxed">
                Biểu giá niêm yết công khai của Nacencomm CA2 — tách rõ đơn giá dịch vụ, phí thiết bị và thuế VAT cho doanh nghiệp, hộ kinh doanh và cá nhân.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToQuote(undefined, undefined, "hero_primary")}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 sm:px-6 py-2.5 text-sm font-semibold text-navy shadow-[0_1px_2px_rgba(10,27,61,0.16)] transition-colors hover:bg-primary-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
                >
                  <span>Nhận báo giá</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={COMPANY_INFO.socials.zalo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Zalo OA — Liên hệ trực tiếp Nacencomm CA2 qua Zalo Official Account (mở trong tab mới)"
                  data-testid="pricing-hero-mobile-zalo"
                  onClick={() =>
                    trackEvent("cta_quote_click", {
                      cta_location: "hero_mobile_zalo",
                    })
                  }
                  className="inline-flex lg:hidden min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/35 bg-white/15 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Image
                    src={COMPANY_INFO.socials.zalo.icon}
                    alt=""
                    aria-hidden="true"
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] shrink-0 rounded-sm bg-white p-0.5 object-contain"
                  />
                  <span>Zalo OA</span>
                </a>
                <a
                  href="#pricing-compare"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>So sánh nhóm dịch vụ</span>
                </a>
              </div>
            </div>

            {/* Khung lọc đối tượng + VAT + Bảng xem nhanh giá niêm yết */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-card p-6 text-foreground shadow-[0_8px_24px_rgba(10,27,61,0.2)] space-y-5">
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-foreground">
                    Bạn là ai? Chọn nhanh để lọc bảng giá phù hợp:
                  </div>
                  <div
                    role="group"
                    aria-label="Chọn đối tượng khách hàng"
                    className="grid grid-cols-2 gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => handlePersonaChange("business")}
                      aria-pressed={persona === "business"}
                      className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                        persona === "business"
                          ? "border-primary bg-primary-50 text-primary-700"
                          : "border-navy/12 bg-paper text-foreground/80 hover:border-primary/40"
                      }`}
                    >
                      <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Doanh nghiệp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePersonaChange("individual")}
                      aria-pressed={persona === "individual"}
                      className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                        persona === "individual"
                          ? "border-primary bg-primary-50 text-primary-700"
                          : "border-navy/12 bg-paper text-foreground/80 hover:border-primary/40"
                      }`}
                    >
                      <User className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Cá nhân & HKD</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2 border-t border-navy/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-xs font-semibold text-foreground">
                    Chế độ hiển thị VAT:
                  </div>
                  <SegmentedControl
                    ariaLabel="Chuyển hiển thị giá chưa VAT hoặc đã gồm VAT"
                    size="sm"
                    value={includeVat ? "incl" : "excl"}
                    onChange={handleVatToggle}
                    options={[
                      { value: "excl", label: "Chưa VAT" },
                      { value: "incl", label: "Đã gồm VAT" },
                    ]}
                  />
                </div>

                {/* Mini Pricing Preview (từ data/pricing.ts — tránh khoảng trống Hero) */}
                <div className="rounded-xl border border-navy/10 bg-paper p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                    <span>
                      Xem nhanh · {persona === "business" ? "Doanh nghiệp" : "Cá nhân & HKD"}
                    </span>
                    <span>{includeVat ? "Đã gồm VAT" : "Chưa VAT"}</span>
                  </div>
                  <div className="divide-y divide-navy/10 text-sm">
                    <div className="flex items-baseline justify-between gap-2 py-2">
                      <span className="font-medium text-foreground">
                        USB Token cấp mới 12 tháng
                      </span>
                      <AnimatedPrice
                        value={
                          includeVat
                            ? heroPreviewUsb.totalWithVat
                            : heroPreviewUsb.preTaxTotal
                        }
                        className="font-bold text-navy"
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-2 pt-2">
                      <span className="font-medium text-foreground">
                        Remote Signing 1 năm
                      </span>
                      <AnimatedPrice
                        value={
                          includeVat
                            ? heroPreviewRs.totalWithVat
                            : heroPreviewRs.serviceFee
                        }
                        className="font-bold text-primary-700"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* THANH ĐIỀU HƯỚNG NHÓM SẢN PHẨM DÍNH — Thu gọn mượt + thanh gạch dưới trượt */}
      <nav
        aria-label="Điều hướng 6 nhóm sản phẩm bảng giá"
        className={`sticky top-[64px] sm:top-[72px] z-30 border-b border-navy/12 bg-background/95 backdrop-blur-md transition-shadow duration-200 ${
          isStickyCompact ? "shadow-[0_2px_8px_rgba(10,27,61,0.06)]" : ""
        }`}
      >
        <Container className="flex items-center justify-between gap-4 py-1.5">
          <div
            ref={navTrackRef}
            className="relative flex items-center gap-1 overflow-x-auto no-scrollbar"
          >
            {PRICING_GROUPS.map((group) => {
              const isActive = activeGroup === group.id;
              return (
                <a
                  key={group.id}
                  ref={(el) => {
                    navItemRefs.current[group.id] = el;
                  }}
                  href={`#${group.id}`}
                  onClick={() => setActiveGroup(group.id)}
                  className={`relative inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-3.5 text-xs sm:text-sm font-semibold transition-colors shrink-0 ${
                    isActive
                      ? "text-navy"
                      : "text-muted-foreground hover:bg-paper hover:text-foreground"
                  }`}
                >
                  {group.shortLabel}
                </a>
              );
            })}

            {/* Sliding underline bar — chỉ animate transform */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-0.5 rounded-full bg-primary transition-[transform,width] duration-200 ease-out"
              style={{
                width: indicatorStyle.width > 0 ? `${indicatorStyle.width}px` : "0px",
                transform: `translateX(${indicatorStyle.left}px)`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => scrollToQuote(undefined, undefined, "sticky_nav")}
            className="hidden md:inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-primary px-4 text-xs font-semibold text-white transition-colors hover:bg-primary-hover shrink-0"
          >
            <span>Nhận báo giá</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </Container>
      </nav>

      {/* ============================================================
          NHÓM 1: CHỮ KÝ SỐ USB TOKEN (VID Stamp 1024b)
         ============================================================ */}
      <section
        id="usb-token"
        data-pricing-section="true"
        className="scroll-mt-36 border-b border-navy/10 bg-background py-16 lg:py-24"
      >
        <Container className="space-y-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              icon={<KeyRound className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />}
              label="Nhóm 1 · VID Stamp (1024b)"
              title="Chữ ký số USB Token CA2"
              description="Phí thiết bị USB Token 500.000đ cho gói cấp mới 12 và 24 tháng; miễn phí Token khi cấp mới 36 tháng. Thuế VAT 8%."
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center shrink-0">
              <SegmentedControl
                ariaLabel="Chọn đối tượng USB Token"
                value={usbAudience}
                onChange={(val) => {
                  setUsbAudience(val);
                  trackEvent("pricing_tab_change", {
                    group_id: "usb-token",
                    audience: val,
                  });
                }}
                options={[
                  { value: "organization", label: "Tổ chức / DN" },
                  { value: "individual", label: "Cá nhân / HKD" },
                ]}
              />
              <SegmentedControl
                ariaLabel="Chọn cấp mới hoặc gia hạn USB Token"
                value={usbAction}
                onChange={(val) => {
                  setUsbAction(val);
                  trackEvent("pricing_tab_change", {
                    group_id: "usb-token",
                    tab_name: val,
                  });
                }}
                options={[
                  { value: "new", label: "Cấp mới" },
                  { value: "renew", label: "Gia hạn" },
                ]}
              />
            </div>
          </div>

          <div
            data-card-row="usb-token"
            className="grid grid-cols-1 gap-6 md:grid-cols-3 animate-tab-pane"
          >
            {usbPlans.map((plan, idx) => {
              const headlinePrice = includeVat ? plan.totalWithVat : plan.preTaxTotal;
              const isHighlight = plan.freeToken;
              return (
                <PricingReveal key={plan.id} delayMs={idx * 40} className="h-full">
                  <article
                    data-testid={`plan-card-${plan.id}`}
                    data-equal-card="usb-token"
                    className={`flex h-full flex-col rounded-2xl border p-6 shadow-[0_1px_2px_rgba(10,27,61,0.05)] transition-colors ${
                      isHighlight
                        ? "border-primary bg-primary-50/35"
                        : "border-navy/12 bg-card"
                    }`}
                  >
                    {/* Header slot cố định chiều cao để đồng nhất baseline */}
                    <div className="flex min-h-[52px] items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          Gói {plan.durationLabel}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {plan.productName} · {plan.action === "new" ? "Cấp mới" : "Gia hạn"}
                        </p>
                      </div>
                      {plan.freeToken && (
                        <span className="inline-flex items-center rounded-md border border-primary/25 bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-700 shrink-0">
                          Miễn phí Token
                        </span>
                      )}
                    </div>

                    {/* Price slot cố định */}
                    <div className="mt-4 min-h-[84px] space-y-1 border-y border-navy/10 py-4">
                      <AnimatedPrice
                        value={headlinePrice}
                        className="text-3xl font-extrabold tracking-tight text-foreground"
                      />
                      <div className="text-xs font-medium text-muted-foreground">
                        {vatLabel8}
                      </div>
                    </div>

                    {/* Details slot flex-1 */}
                    <dl className="mt-4 flex-1 space-y-2.5 text-sm">
                      <div className="flex items-baseline justify-between gap-2">
                        <dt className="text-muted-foreground">Đơn giá CTS</dt>
                        <dd className="font-semibold text-foreground tabular-nums text-right">
                          {formatVnd(plan.certPrice)}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-2">
                        <dt className="text-muted-foreground">Phí USB Token</dt>
                        <dd
                          className={`font-semibold tabular-nums text-right ${
                            plan.freeToken ? "text-primary-700" : "text-foreground"
                          }`}
                        >
                          {plan.action === "renew"
                            ? "0đ (dùng thiết bị cũ)"
                            : plan.freeToken
                              ? "Miễn phí Token"
                              : formatVnd(plan.tokenFee)}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-2">
                        <dt className="text-muted-foreground">Thuế VAT (8%)</dt>
                        <dd className="font-semibold text-foreground tabular-nums text-right">
                          {formatVnd(plan.vatAmount)}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-2 border-t border-navy/10 pt-2.5">
                        <dt className="font-semibold text-foreground">Thành tiền (gồm VAT)</dt>
                        <dd className="font-bold text-primary-700 tabular-nums text-right">
                          {formatVnd(plan.totalWithVat)}
                        </dd>
                      </div>
                    </dl>

                    {/* CTA canh đáy thẻ */}
                    <button
                      type="button"
                      data-card-cta="usb-token"
                      onClick={() =>
                        scrollToQuote(
                          "chu-ky-so-usb-token",
                          `Quan tâm USB Token ${plan.audience === "organization" ? "Tổ chức/DN" : "Cá nhân/HKD"} — ${plan.action === "new" ? "Cấp mới" : "Gia hạn"} ${plan.durationLabel} (${formatVnd(plan.totalWithVat)} gồm VAT).`,
                          "usb_card"
                        )
                      }
                      className={`mt-6 inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 text-sm font-semibold transition-colors ${
                        isHighlight
                          ? "bg-primary text-white hover:bg-primary-hover"
                          : "border border-navy/15 bg-paper text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      <span>Chọn gói {plan.durationLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </article>
                </PricingReveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ============================================================
          NHÓM 2: CHỮ KÝ SỐ TỪ XA REMOTE SIGNING (CA2-RS)
         ============================================================ */}
      <section
        id="remote-signing"
        data-pricing-section="true"
        className="scroll-mt-36 border-b border-navy/10 bg-paper py-16 lg:py-24"
      >
        <Container className="space-y-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              icon={<Smartphone className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />}
              label="Nhóm 2 · CA2 Remote Signing"
              title="Chữ ký số từ xa (Remote Signing)"
              description={`${REMOTE_SIGNING_NOTES.join(" ")} Thuế VAT 8%.`}
            />

            <div className="overflow-x-auto pb-1 shrink-0">
              <SegmentedControl
                ariaLabel="Chọn nhóm đối tượng Remote Signing"
                size="sm"
                value={rsAudience}
                onChange={(val) => {
                  setRsAudience(val);
                  trackEvent("pricing_tab_change", {
                    group_id: "remote-signing",
                    audience: val,
                  });
                }}
                options={[
                  { value: "individual", label: "Cá nhân" },
                  { value: "org_individual", label: "CN thuộc TC" },
                  { value: "household", label: "Hộ kinh doanh" },
                  { value: "organization", label: "Doanh nghiệp" },
                ]}
              />
            </div>
          </div>

          <div
            key={rsAudience}
            data-card-row="remote-signing"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 animate-tab-pane"
          >
            {rsPlans.map((plan, idx) => {
              const displayPrice = includeVat ? plan.totalWithVat : plan.serviceFee;
              return (
                <PricingReveal key={plan.id} delayMs={(idx % 3) * 40} className="h-full">
                  <article
                    data-testid={`plan-card-${plan.id}`}
                    data-equal-card="remote-signing"
                    className="flex h-full flex-col rounded-2xl border border-navy/12 bg-card p-6 shadow-[0_1px_2px_rgba(10,27,61,0.05)] transition-colors hover:border-primary/40"
                  >
                    <div className="flex min-h-[32px] items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-foreground">
                        {plan.durationLabel}
                      </h3>
                      <CodeChip code={plan.code} />
                    </div>

                    <div className="mt-4 min-h-[68px]">
                      <AnimatedPrice
                        value={displayPrice}
                        className="text-2xl font-extrabold text-foreground"
                      />
                      <div className="mt-1 text-xs text-muted-foreground">{vatLabel8}</div>
                    </div>

                    <dl className="mt-2 flex-1 space-y-2 border-t border-navy/10 pt-3 text-xs">
                      <div className="flex items-baseline justify-between">
                        <dt className="text-muted-foreground">Phí dịch vụ</dt>
                        <dd className="font-semibold text-foreground tabular-nums text-right">
                          {formatVnd(plan.serviceFee)}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <dt className="text-muted-foreground">VAT (8%)</dt>
                        <dd className="font-semibold text-foreground tabular-nums text-right">
                          {formatVnd(plan.vatAmount)}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <dt className="font-semibold text-foreground">Thành tiền</dt>
                        <dd className="font-bold text-primary-700 tabular-nums text-right">
                          {formatVnd(plan.totalWithVat)}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      data-card-cta="remote-signing"
                      onClick={() =>
                        scrollToQuote(
                          "chu-ky-so-tu-xa",
                          `Quan tâm gói Remote Signing ${plan.code} (${plan.durationLabel}, ${formatVnd(plan.totalWithVat)} gồm VAT).`,
                          "rs_card"
                        )
                      }
                      className="mt-6 inline-flex h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-navy/15 bg-paper px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <span>Đăng ký gói {plan.code}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </article>
                </PricingReveal>
              );
            })}
          </div>

          {/* Gói theo lượt RS-C10 */}
          <div
            data-testid="plan-card-rs-c10"
            className="rounded-2xl border border-primary/25 bg-card p-6 shadow-[0_1px_2px_rgba(10,27,61,0.05)]"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 flex-1 space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  Gói {REMOTE_SIGNING_PER_SIGN.code} — {REMOTE_SIGNING_PER_SIGN.description}
                </h3>
                <p className="max-w-[65ch] text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {REMOTE_SIGNING_PER_SIGN.audienceNote} · Tương đương{" "}
                  <strong className="text-foreground tabular-nums">
                    ≈ {formatVnd(REMOTE_SIGNING_PER_SIGN.unitPriceWithVat)}/lượt
                  </strong>{" "}
                  (đã gồm VAT 8%) · Không phí khởi tạo.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="text-left sm:text-right">
                  <AnimatedPrice
                    value={
                      includeVat
                        ? REMOTE_SIGNING_PER_SIGN.totalWithVat
                        : REMOTE_SIGNING_PER_SIGN.serviceFee
                    }
                    className="text-2xl font-extrabold text-foreground"
                  />
                  <div className="text-xs text-muted-foreground">{vatLabel8}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    scrollToQuote(
                      "chu-ky-so-tu-xa",
                      `Quan tâm gói ký theo lượt ${REMOTE_SIGNING_PER_SIGN.code} (${REMOTE_SIGNING_PER_SIGN.description}).`,
                      "rs_c10"
                    )
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover shrink-0"
                >
                  <span>Đăng ký gói này</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ============================================================
          NHÓM 3: CHỮ KÝ SỐ HSM
         ============================================================ */}
      <section
        id="hsm"
        data-pricing-section="true"
        className="scroll-mt-36 border-b border-navy/10 bg-background py-16 lg:py-24"
      >
        <Container className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              icon={<Server className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />}
              label="Nhóm 3 · Ký số tập trung hiệu năng cao"
              title="Chữ ký số HSM chuyên dụng"
              description="Dành cho doanh nghiệp, tổ chức tài chính cần tích hợp ký số tự động số lượng lớn vào hệ thống ERP, hóa đơn và cổng dịch vụ."
            />
            <button
              type="button"
              onClick={() =>
                scrollToQuote(
                  "chu-ky-so-hsm-1",
                  "Cần tư vấn giải pháp thuê thiết bị HSM SE12 LAN và chứng thư VID Stamp Pro 2048b.",
                  "hsm_primary"
                )
              }
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy/90 shrink-0"
            >
              <span>Liên hệ tư vấn HSM</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* 3.1 Thuê thiết bị HSM SE12 LAN */}
            <div className="lg:col-span-7 rounded-2xl border border-navy/12 bg-card p-6 shadow-[0_1px_2px_rgba(10,27,61,0.05)] space-y-6">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-foreground">
                  Thuê thiết bị chuyên dụng HSM SE12 LAN
                </h3>
                <p className="text-xs text-muted-foreground">
                  Biểu giá niêm yết áp dụng thuế VAT 10% theo bảng giá thiết bị chuyên dụng.
                </p>
              </div>

              <div
                data-card-row="hsm-rental"
                className="grid grid-cols-1 gap-4 sm:grid-cols-3"
              >
                {hsmRentals.map((plan) => {
                  const displayPrice = includeVat ? plan.totalWithVat : plan.preTaxPrice;
                  return (
                    <div
                      key={plan.id}
                      data-testid={`plan-card-${plan.id}`}
                      data-equal-card="hsm-rental"
                      className="flex h-full flex-col justify-between rounded-xl border border-navy/12 bg-paper p-4 space-y-4"
                    >
                      <div className="space-y-1.5">
                        <div className="text-sm font-bold text-foreground">
                          {plan.durationLabel}
                        </div>
                        <AnimatedPrice
                          value={displayPrice}
                          className="text-xl font-extrabold text-foreground"
                        />
                        <div className="text-xs text-muted-foreground">{vatLabel10}</div>
                      </div>
                      <dl className="space-y-1.5 border-t border-navy/10 pt-3 text-xs">
                        <div className="flex items-baseline justify-between">
                          <dt className="text-muted-foreground">Chưa VAT</dt>
                          <dd className="font-semibold text-foreground tabular-nums text-right">
                            {formatVnd(plan.preTaxPrice)}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between">
                          <dt className="text-muted-foreground">VAT 10%</dt>
                          <dd className="font-semibold text-foreground tabular-nums text-right">
                            {formatVnd(plan.vatAmount)}
                          </dd>
                        </div>
                        <div className="flex items-baseline justify-between">
                          <dt className="font-semibold text-foreground">Tổng</dt>
                          <dd className="font-bold text-primary-700 tabular-nums text-right">
                            {formatVnd(plan.totalWithVat)}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3.2 Chứng thư VID Stamp Pro (2048b, DN, nâng cao) */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-navy/12 bg-paper p-6 shadow-[0_1px_2px_rgba(10,27,61,0.05)] space-y-6">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-foreground">
                  Chứng thư số VID Stamp Pro (2048b)
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Chứng thư số doanh nghiệp loại nâng cao dùng cho hạ tầng ký số HSM (các kỳ hạn 01, 02 và 03 năm).
                </p>
              </div>

              <div className="divide-y divide-navy/10 rounded-xl border border-navy/12 bg-card">
                {hsmVidPro.map((plan) => (
                  <div
                    key={plan.id}
                    data-testid={`plan-card-${plan.id}`}
                    className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                  >
                    <div>
                      <div className="font-semibold text-foreground">
                        {plan.productName} · {plan.durationLabel}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {plan.needsConfirmation
                          ? plan.subtitle
                          : `${plan.subtitle} · VAT 8%: ${formatVnd(plan.vatAmount)}`}
                      </div>
                    </div>
                    {plan.needsConfirmation ? (
                      <span className="font-bold text-primary-700 shrink-0">Liên hệ</span>
                    ) : (
                      <div className="text-right shrink-0">
                        <AnimatedPrice
                          value={includeVat ? plan.totalWithVat : plan.preTaxPrice}
                          className="font-extrabold text-foreground"
                        />
                        <div className="text-xs text-muted-foreground">{vatLabel8}</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  scrollToQuote(
                    "chu-ky-so-hsm-1",
                    "Yêu cầu báo giá chứng thư số VID Stamp Pro (2048b, doanh nghiệp nâng cao).",
                    "hsm_vid_pro"
                  )
                }
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                <span>Nhận báo giá VID Stamp Pro</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* ============================================================
          NHÓM 4: HỢP ĐỒNG ĐIỆN TỬ (CA2 Sign Platform + EFY)
         ============================================================ */}
      <section
        id="e-contract"
        data-pricing-section="true"
        className="scroll-mt-36 border-b border-navy/10 bg-paper py-16 lg:py-24"
      >
        <Container className="space-y-12">
          <SectionHeader
            icon={<FileText className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />}
            label="Nhóm 4 · Ký kết hợp đồng điện tử"
            title="Hợp đồng điện tử CA2 Sign Platform & EFY"
            description="Nhập hoặc kéo số lượng hợp đồng dự kiến mỗi năm để ước tính nhanh gói cước phù hợp nhất."
          />

          <ContractEstimator
            onSelectQuote={(slug, note) => scrollToQuote(slug, note, "contract_estimator")}
          />

          {/* 4.1 CA2 Sign Platform */}
          <div className="space-y-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl font-bold text-foreground">
                CA2 Sign Platform (CA2-SP) — Theo năm
              </h3>
              <span className="text-xs font-medium text-muted-foreground">
                Không chịu thuế VAT · Không áp dụng khách lẻ
              </span>
            </div>

            {/* Desktop Table — chữ số giá canh phải, tabular */}
            <div className="hidden md:block overflow-x-auto rounded-2xl border border-navy/12 bg-card shadow-[0_1px_2px_rgba(10,27,61,0.05)]">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-navy/12 bg-paper">
                    <th className="px-6 py-4 font-semibold text-foreground">Mã gói</th>
                    <th className="px-6 py-4 font-semibold text-foreground text-right">Số lượng</th>
                    <th className="px-6 py-4 font-semibold text-foreground text-right">
                      Đơn giá / HĐ
                    </th>
                    <th className="px-6 py-4 font-semibold text-foreground text-right">
                      Thành tiền
                    </th>
                    <th className="px-6 py-4 font-semibold text-foreground">Ghi chú</th>
                    <th className="px-6 py-4 text-right font-semibold text-foreground">
                      Đăng ký
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy/10">
                  {CA2_SP_PLANS.map((plan) => (
                    <tr
                      key={plan.id}
                      data-testid={`plan-row-${plan.id}`}
                      className="hover:bg-paper/50 transition-colors"
                    >
                      <td className="px-6 py-3.5">
                        <CodeChip code={plan.name} />
                      </td>
                      <td className="px-6 py-3.5 text-right text-foreground tabular-nums">
                        {plan.quantityLabel}
                      </td>
                      <td className="px-6 py-3.5 text-right text-muted-foreground tabular-nums">
                        {plan.needsConfirmation && plan.totalPrice !== null
                          ? "Liên hệ"
                          : plan.unitPrice === 0
                            ? "Miễn phí"
                            : formatVnd(plan.unitPrice)}
                      </td>
                      <td className="px-6 py-3.5 text-right font-bold text-foreground tabular-nums">
                        {plan.needsConfirmation || plan.totalPrice === null ? (
                          <span className="text-primary-700">
                            {plan.contactLabel || "Liên hệ"}
                          </span>
                        ) : plan.totalPrice === 0 ? (
                          <span className="text-primary-700">0đ (Miễn phí)</span>
                        ) : (
                          formatVnd(plan.totalPrice)
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-xs text-muted-foreground">
                        {plan.note || "Không chịu VAT"}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            scrollToQuote(
                              "nen-tang-ky-so",
                              `Quan tâm gói CA2 Sign Platform ${plan.name} (${plan.quantityLabel}).`,
                              "ca2_sp_row"
                            )
                          }
                          className="inline-flex min-h-[44px] items-center rounded-xl px-3 text-xs font-semibold text-primary-700 hover:bg-primary-50 transition-colors"
                        >
                          Chọn gói
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards for CA2-SP */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
              {CA2_SP_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className="flex flex-col justify-between rounded-2xl border border-navy/12 bg-card p-5 space-y-4 shadow-[0_1px_2px_rgba(10,27,61,0.05)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <CodeChip code={plan.name} />
                      <div className="text-xs text-muted-foreground tabular-nums">
                        {plan.quantityLabel}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-extrabold text-foreground tabular-nums">
                        {plan.needsConfirmation || plan.totalPrice === null ? (
                          <span className="text-primary-700">
                            {plan.contactLabel || "Liên hệ"}
                          </span>
                        ) : plan.totalPrice === 0 ? (
                          <span className="text-primary-700">Miễn phí</span>
                        ) : (
                          formatVnd(plan.totalPrice)
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {plan.note || "Không chịu VAT"}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToQuote(
                        "nen-tang-ky-so",
                        `Quan tâm gói CA2 Sign Platform ${plan.name} (${plan.quantityLabel}).`,
                        "ca2_sp_mobile"
                      )
                    }
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-navy/15 bg-paper text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                  >
                    Nhận báo giá {plan.name}
                  </button>
                </div>
              ))}
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
              {CA2_SP_NOTES.map((note) => (
                <li key={note} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4.2 Hợp đồng điện tử EFY — Thẻ Business ("Phổ biến") dùng nền Navy đặc */}
          <div className="space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-foreground">
                  Hợp đồng điện tử EFY
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Phí khởi tạo hệ thống (thu 01 lần):{" "}
                  <strong className="text-foreground tabular-nums">
                    {formatVnd(EFY_SETUP_FEE)}
                  </strong>
                  . Giá niêm yết theo từng gói dưới đây.
                </p>
              </div>

              <SegmentedControl
                ariaLabel="Chọn loại hợp đồng điện tử EFY"
                size="sm"
                value={efyType}
                onChange={(val) => {
                  setEfyType(val);
                  trackEvent("pricing_tab_change", {
                    group_id: "efy",
                    tab_name: val,
                  });
                }}
                options={[
                  { value: "labor", label: "Hợp đồng lao động" },
                  { value: "commercial", label: "Hợp đồng thương mại" },
                ]}
              />
            </div>

            <div
              data-testid="efy-setup-fee-notice"
              className="rounded-xl border border-navy/12 bg-card px-5 py-3.5 text-xs sm:text-sm text-foreground flex flex-wrap items-center justify-between gap-2 shadow-[0_1px_2px_rgba(10,27,61,0.04)]"
            >
              <span>
                <strong>
                  {efyType === "labor"
                    ? "Hợp đồng lao động điện tử EFY"
                    : "Hợp đồng thương mại điện tử EFY"}
                </strong>{" "}
                — Áp dụng cho cả 6 gói tiêu chuẩn và gói theo nhu cầu:
              </span>
              <span className="font-bold text-primary-700 tabular-nums">
                Phí khởi tạo hệ thống (thu 01 lần): {formatVnd(EFY_SETUP_FEE)}
              </span>
            </div>

            <div
              key={efyType}
              data-card-row="efy"
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 animate-tab-pane"
            >
              {efyFiltered.map((plan, idx) => {
                const isFeatured = Boolean(plan.isPopular);
                return (
                  <PricingReveal key={plan.id} delayMs={(idx % 4) * 35} className="h-full">
                    <article
                      data-testid={`plan-card-${plan.id}`}
                      data-equal-card="efy"
                      className={`flex h-full flex-col rounded-2xl border p-6 shadow-[0_1px_2px_rgba(10,27,61,0.06)] ${
                        isFeatured
                          ? "border-navy bg-navy text-white"
                          : "border-navy/12 bg-card text-foreground"
                      }`}
                    >
                      <div className="flex min-h-[32px] items-start justify-between gap-2">
                        <h4
                          className={`text-base font-bold ${
                            isFeatured ? "text-white" : "text-foreground"
                          }`}
                        >
                          {plan.name}
                        </h4>
                        {isFeatured && (
                          <span className="rounded-md bg-primary px-2.5 py-0.5 text-xs font-semibold text-white shrink-0">
                            Phổ biến
                          </span>
                        )}
                      </div>

                      <p
                        className={`mt-1 min-h-[20px] text-xs ${
                          isFeatured ? "text-white/75" : "text-muted-foreground"
                        }`}
                      >
                        {plan.quantityLabel}
                      </p>

                      <div
                        className={`mt-4 flex-1 border-t pt-4 ${
                          isFeatured ? "border-white/15" : "border-navy/10"
                        }`}
                      >
                        {plan.listPrice === null ? (
                          <div
                            className={`text-xl font-extrabold ${
                              isFeatured ? "text-white" : "text-primary-700"
                            }`}
                          >
                            Liên hệ tư vấn
                          </div>
                        ) : (
                          <AnimatedPrice
                            value={plan.listPrice}
                            className={`text-2xl font-extrabold ${
                              isFeatured ? "text-white" : "text-foreground"
                            }`}
                          />
                        )}
                        <div
                          className={`mt-2 text-xs leading-relaxed tabular-nums ${
                            isFeatured ? "text-white/80" : "text-muted-foreground"
                          }`}
                        >
                          {plan.listPrice !== null && plan.quantity
                            ? `≈ ${formatVnd(Math.round(plan.listPrice / plan.quantity))}/HĐ · + Phí khởi tạo ${formatVnd(EFY_SETUP_FEE)} (1 lần)`
                            : `Phí khởi tạo ${formatVnd(EFY_SETUP_FEE)} (thu 01 lần)`}
                        </div>
                      </div>

                      <button
                        type="button"
                        data-card-cta="efy"
                        onClick={() =>
                          scrollToQuote(
                            "nen-tang-ky-so",
                            `Quan tâm gói EFY ${efyType === "labor" ? "Hợp đồng lao động" : "Hợp đồng thương mại"} — ${plan.name} (${plan.quantityLabel}).`,
                            "efy_card"
                          )
                        }
                        className={`mt-6 inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-xl px-4 text-xs font-semibold transition-colors ${
                          isFeatured
                            ? "bg-primary text-white hover:bg-primary-hover"
                            : "border border-navy/15 bg-paper text-foreground hover:border-primary hover:text-primary"
                        }`}
                      >
                        {plan.listPrice === null ? "Liên hệ tư vấn" : "Chọn gói này"}
                      </button>
                    </article>
                  </PricingReveal>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* ============================================================
          NHÓM 5: HÓA ĐƠN ĐIỆN TỬ (CA2-eInvoice, MTT, CA2-IVM)
         ============================================================ */}
      <section
        id="e-invoice"
        data-pricing-section="true"
        className="scroll-mt-36 border-b border-navy/10 bg-background py-16 lg:py-24"
      >
        <Container className="space-y-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              icon={<FileSpreadsheet className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />}
              label="Nhóm 5 · Phần mềm không chịu thuế VAT"
              title="Hóa đơn điện tử CA2-eInvoice, MTT & CA2-IVM"
              description={
                eInvoiceLine === "ivm"
                  ? "CA2-IVM quản lý hóa đơn điện tử đầu vào theo năm — không tính phí khởi tạo, không chịu thuế VAT."
                  : `Tổng thanh toán đã bao gồm phí khởi tạo ${formatVnd(EINVOICE_SETUP_FEE)} thu duy nhất lần đầu đăng ký. Sản phẩm phần mềm không chịu thuế VAT.`
              }
            />

            <div className="overflow-x-auto pb-1 shrink-0">
              <SegmentedControl
                ariaLabel="Chọn dòng sản phẩm Hóa đơn điện tử"
                size="sm"
                value={eInvoiceLine}
                onChange={(val) => {
                  setEInvoiceLine(val);
                  trackEvent("pricing_tab_change", {
                    group_id: "e-invoice",
                    tab_name: val,
                  });
                }}
                options={[
                  { value: "einvoice", label: "CA2-eInvoice" },
                  { value: "mtt", label: "Máy tính tiền (MTT)" },
                  { value: "ivm", label: "HĐ đầu vào (IVM)" },
                ]}
              />
            </div>
          </div>

          <InvoiceEstimator
            line={eInvoiceLine}
            onSelectQuote={(slug, note) => scrollToQuote(slug, note, "invoice_estimator")}
          />

          {/* Desktop Table — cột số canh phải, tabular */}
          <div
            key={eInvoiceLine}
            className="hidden md:block overflow-x-auto rounded-2xl border border-navy/12 bg-card shadow-[0_1px_2px_rgba(10,27,61,0.05)] animate-tab-pane"
          >
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-navy/12 bg-paper">
                  <th className="px-6 py-4 font-semibold text-foreground">Mã gói</th>
                  <th className="px-6 py-4 font-semibold text-foreground text-right">Số lượng</th>
                  {eInvoiceLine !== "ivm" && (
                    <th className="px-6 py-4 font-semibold text-foreground text-right">
                      Phí khởi tạo (lần đầu)
                    </th>
                  )}
                  <th className="px-6 py-4 font-semibold text-foreground text-right">
                    Đơn giá / tờ
                  </th>
                  <th className="px-6 py-4 font-semibold text-foreground text-right">
                    {eInvoiceLine === "ivm" ? "Thành tiền / năm" : "Tổng thanh toán"}
                  </th>
                  <th className="px-6 py-4 text-right font-semibold text-foreground">
                    Đăng ký
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10">
                {eInvoiceFiltered.map((plan) => (
                  <tr
                    key={plan.id}
                    data-testid={`plan-row-${plan.id}`}
                    className="hover:bg-paper/50 transition-colors"
                  >
                    <td className="px-6 py-3.5">
                      <CodeChip code={plan.name} />
                    </td>
                    <td className="px-6 py-3.5 text-right text-foreground tabular-nums">
                      {plan.quantityLabel}
                    </td>
                    {eInvoiceLine !== "ivm" && (
                      <td className="px-6 py-3.5 text-right text-muted-foreground tabular-nums">
                        {formatVnd(plan.setupFee)}
                      </td>
                    )}
                    <td className="px-6 py-3.5 text-right text-muted-foreground tabular-nums">
                      {plan.needsConfirmation && plan.totalPayment !== null
                        ? "Liên hệ"
                        : formatVnd(plan.unitPrice)}
                    </td>
                    <td className="px-6 py-3.5 text-right font-bold text-foreground tabular-nums">
                      {plan.needsConfirmation || plan.totalPayment === null ? (
                        <span className="text-primary-700">
                          {plan.contactLabel || "Liên hệ"}
                        </span>
                      ) : (
                        <>
                          {formatVnd(plan.totalPayment)}
                          <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                            (Không VAT)
                          </span>
                        </>
                      )}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          scrollToQuote(
                            "hoa-don-dien-tu",
                            `Quan tâm gói ${plan.name} (${plan.quantityLabel}).`,
                            "einvoice_row"
                          )
                        }
                        className="inline-flex min-h-[44px] items-center rounded-xl px-3 text-xs font-semibold text-primary-700 hover:bg-primary-50 transition-colors"
                      >
                        Chọn gói
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards for eInvoice */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:hidden">
            {eInvoiceFiltered.map((plan) => (
              <div
                key={plan.id}
                className="flex flex-col justify-between rounded-2xl border border-navy/12 bg-card p-5 space-y-4 shadow-[0_1px_2px_rgba(10,27,61,0.05)]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <CodeChip code={plan.name} />
                    <div className="text-xs text-muted-foreground tabular-nums">
                      {plan.quantityLabel}
                      {plan.setupFee > 0
                        ? ` · Đã gồm khởi tạo ${formatVnd(plan.setupFee)}`
                        : " · Không phí khởi tạo"}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-extrabold text-foreground tabular-nums">
                      {plan.needsConfirmation || plan.totalPayment === null ? (
                        <span className="text-primary-700">
                          {plan.contactLabel || "Liên hệ"}
                        </span>
                      ) : (
                        formatVnd(plan.totalPayment)
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">Không chịu VAT</div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    scrollToQuote(
                      "hoa-don-dien-tu",
                      `Quan tâm gói ${plan.name} (${plan.quantityLabel}).`,
                      "einvoice_mobile"
                    )
                  }
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-navy/15 bg-paper text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                >
                  Nhận báo giá {plan.name}
                </button>
              </div>
            ))}
          </div>

          {eInvoiceLine === "ivm" && (
            <p className="max-w-[68ch] text-xs text-muted-foreground">
              Ghi chú CA2-IVM: Gói theo năm, phần mềm không chịu thuế VAT; khi số lượng hóa đơn vượt ngưỡng, tính theo đơn giá bậc đó hoặc nâng gói.
            </p>
          )}
        </Container>
      </section>

      {/* ============================================================
          NHÓM 6: PHẦN MỀM BẢO HIỂM E-BH BASIC
         ============================================================ */}
      <section
        id="e-bh"
        data-pricing-section="true"
        className="scroll-mt-36 bg-paper py-16 lg:py-24"
      >
        <Container className="space-y-8">
          <SectionHeader
            icon={<Shield className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />}
            label="Nhóm 6 · Kê khai Bảo hiểm xã hội điện tử"
            title="Phần mềm bảo hiểm E-BH Basic"
            description="Áp dụng cho đơn vị có số lượng dưới 100 lao động, bao gồm hỗ trợ từ xa, đào tạo sử dụng và hỗ trợ trực tiếp."
          />

          <div
            data-card-row="e-bh"
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {EBH_PLANS.map((plan, idx) => (
              <PricingReveal key={plan.id} delayMs={idx * 40} className="h-full">
                <article
                  data-testid={`plan-card-${plan.id}`}
                  data-equal-card="e-bh"
                  className="flex h-full flex-col rounded-2xl border border-navy/12 bg-card p-6 shadow-[0_1px_2px_rgba(10,27,61,0.05)]"
                >
                  <div className="flex min-h-[32px] items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-foreground">
                      Gói {plan.durationLabel}
                    </h3>
                    <CodeChip code={plan.code} />
                  </div>

                  <div className="mt-4 min-h-[84px] border-y border-navy/10 py-4">
                    <div className="text-3xl font-extrabold text-foreground tabular-nums">
                      {formatVnd(plan.listPrice)}
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Giá niêm yết (liên hệ xác nhận VAT nếu áp dụng)
                    </div>
                  </div>

                  <ul className="mt-4 flex-1 space-y-2.5 text-sm text-muted-foreground">
                    {EBH_INCLUSIONS.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    data-card-cta="e-bh"
                    onClick={() =>
                      scrollToQuote(
                        "ke-khai-bao-hiem-xa-hoi",
                        `Quan tâm phần mềm bảo hiểm ${plan.code} (${plan.durationLabel} — ${formatVnd(plan.listPrice)}).`,
                        "ebh_card"
                      )
                    }
                    className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-navy/15 bg-paper px-4 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>Đăng ký gói {plan.durationLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              </PricingReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* C. PHẦN PHỤ TRỢ: Chọn gói nào?, So sánh, FAQ, Dải tin cậy */}
      <PricingSupportSections
        includeVat={includeVat}
        onSelectQuote={(slug, note) => scrollToQuote(slug, note, "scenario_card")}
      />

      {/* FORM NHẬN BÁO GIÁ CUỐI TRANG */}
      <section
        id="pricing-quote-form"
        data-pricing-section="true"
        ref={quoteSectionRef}
        className="scroll-mt-24 border-t border-navy/10 bg-paper py-16 lg:py-24"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeader
                title="Nhận báo giá chính thức từ Nacencomm CA2"
                description="Điền thông tin ngắn gọn bên cạnh để chuyên viên tư vấn gửi báo giá chi tiết đúng nhu cầu doanh nghiệp hoặc cá nhân."
              />

              <div className="rounded-2xl border border-navy/12 bg-card p-6 space-y-3 text-sm shadow-[0_1px_2px_rgba(10,27,61,0.05)]">
                <div className="font-semibold text-foreground">
                  Hỗ trợ tư vấn & báo giá trực tiếp:
                </div>
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <PhoneCall className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>
                    Tổng đài 24/7:{" "}
                    <a
                      href={COMPANY_INFO.hotline.href}
                      className="font-bold text-primary-700 hover:underline tabular-nums"
                    >
                      {COMPANY_INFO.hotline.display}
                    </a>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-muted-foreground">
                  <Image
                    src={COMPANY_INFO.socials.zalo.icon}
                    alt=""
                    aria-hidden="true"
                    width={16}
                    height={16}
                    className="h-4 w-4 shrink-0 object-contain"
                  />
                  <span>
                    Tư vấn nhanh:{" "}
                    <a
                      href={COMPANY_INFO.socials.zalo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Zalo Official Account CA2 — Chat trực tiếp với Nacencomm CA2 (mở trong tab mới)"
                      onClick={() =>
                        trackEvent("cta_quote_click", {
                          cta_location: "quote_card_zalo",
                        })
                      }
                      className="font-bold text-primary-700 hover:underline"
                    >
                      Zalo Official Account CA2
                    </a>
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {COMPANY_INFO.addresses.headquarters.label}:{" "}
                  {COMPANY_INFO.addresses.headquarters.address}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-navy/12 bg-card p-6 sm:p-8 shadow-[0_1px_2px_rgba(10,27,61,0.05)]">
              <LeadForm
                formType="quote"
                theme="light"
                defaultProduct="chu-ky-so-tu-xa"
                externalProduct={selectedProductSlug}
                externalMessage={selectedPlanNote}
                showEmail={true}
                showMessage={true}
                heading="Thông tin nhận báo giá"
                subheading="Dữ liệu được bảo mật và chỉ sử dụng để tư vấn dịch vụ theo yêu cầu của quý khách."
                submitLabel="Gửi yêu cầu nhận báo giá"
                redirectToThankYou={true}
              />
            </div>
          </div>

          <p className="mt-12 border-t border-navy/10 pt-6 text-center text-xs sm:text-sm text-muted-foreground">
            {PRICING_META.disclaimer}
          </p>
        </Container>
      </section>

      {/* THANH CTA DÍNH DƯỚI MÀN HÌNH MOBILE */}
      {!isQuoteVisible && (
        <div
          data-testid="pricing-mobile-sticky-bar"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/12 bg-background/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden"
          role="region"
          aria-label="Hành động nhanh bảng giá"
        >
          <div className="mx-auto flex max-w-lg items-center gap-2">
            <a
              href={COMPANY_INFO.hotline.href}
              aria-label={`Gọi tổng đài ${COMPANY_INFO.hotline.display}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-navy/15 bg-paper px-2.5 text-xs font-bold text-foreground tabular-nums transition-colors hover:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <PhoneCall className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <span className="hidden min-[430px]:inline">{COMPANY_INFO.hotline.display}</span>
              <span className="min-[430px]:hidden">Gọi</span>
            </a>
            <a
              href={COMPANY_INFO.socials.zalo.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Zalo OA — Liên hệ trực tiếp Nacencomm CA2 qua Zalo Official Account (mở trong tab mới)"
              data-testid="pricing-mobile-sticky-zalo"
              onClick={() =>
                trackEvent("cta_quote_click", {
                  cta_location: "mobile_sticky_zalo",
                })
              }
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-primary/30 bg-primary-50 px-3 text-xs font-bold text-primary-700 transition-colors hover:bg-primary/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Image
                src={COMPANY_INFO.socials.zalo.icon}
                alt=""
                aria-hidden="true"
                width={18}
                height={18}
                className="h-[18px] w-[18px] shrink-0 object-contain"
              />
              <span>Zalo OA</span>
            </a>
            <button
              type="button"
              onClick={() => scrollToQuote(undefined, undefined, "mobile_sticky_cta")}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
            >
              <span>Nhận báo giá</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
