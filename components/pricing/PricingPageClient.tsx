"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
import { AnimatedPrice } from "./AnimatedPrice";
import { SegmentedControl } from "./SegmentedControl";
import { ContractEstimator, InvoiceEstimator } from "./PricingEstimators";
import { PricingSupportSections } from "./PricingSupportSections";

type QuickPersona = "business" | "individual";

export function PricingPageClient() {
  const [persona, setPersona] = useState<QuickPersona>("business");
  const [includeVat, setIncludeVat] = useState<boolean>(false); // Mặc định "Chưa VAT" cho DN
  const [activeGroup, setActiveGroup] = useState<PricingGroupId>("usb-token");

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

  // Track initial pricing_view event (only fires when GA4 is configured & consented)
  useEffect(() => {
    trackEvent("pricing_view", { page_path: "/bang-gia" });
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

  const vatLabel8 = includeVat ? "Đã gồm VAT (8%)" : "Chưa gồm VAT (8%)";
  const vatLabel10 = includeVat ? "Đã gồm VAT (10%)" : "Chưa gồm VAT (10%)";

  return (
    <main className="flex-1 bg-background pb-24 lg:pb-0">
      {/* A. HERO BÁO GIÁ — NGẮN GỌN, VỪA VIEWPORT */}
      <section
        id="pricing-hero"
        className="border-b border-border bg-paper pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                <span>Giá niêm yết công khai · Cập nhật {PRICING_META.lastReviewed.split("-").reverse().join("/")}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-[1.18]">
                Bảng giá dịch vụ chữ ký số và hóa đơn điện tử
              </h1>

              <p className="max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                Biểu giá niêm yết minh bạch của Nacencomm CA2, tách rõ đơn giá dịch vụ, phí thiết bị và thuế VAT cho doanh nghiệp, hộ kinh doanh và cá nhân.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToQuote(undefined, undefined, "hero_primary")}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Nhận báo giá</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#pricing-compare"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <span>So sánh nhóm dịch vụ</span>
                </a>
              </div>
            </div>

            {/* Bộ chọn nhanh "Bạn là ai?" + Chuyển Chưa VAT / Đã gồm VAT */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4 shadow-xs">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-foreground">
                    Bạn là ai? Chọn nhanh để lọc bảng giá phù hợp:
                  </div>
                  <div
                    role="group"
                    aria-label="Chọn đối tượng khách hàng"
                    className="grid grid-cols-2 gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => handlePersonaChange("business")}
                      aria-pressed={persona === "business"}
                      className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                        persona === "business"
                          ? "border-primary bg-primary-50 text-primary-700"
                          : "border-border bg-paper text-foreground/80 hover:border-primary/40"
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
                          : "border-border bg-paper text-foreground/80 hover:border-primary/40"
                      }`}
                    >
                      <User className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Cá nhân & HKD</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col gap-2 border-t border-border/70 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-xs font-semibold text-foreground">
                    Chế độ hiển thị thuế VAT:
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
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THANH ĐIỀU HƯỚNG NHÓM SẢN PHẨM DÍNH (STICKY + SCROLL-SPY) */}
      <nav
        aria-label="Điều hướng 6 nhóm sản phẩm bảng giá"
        className="sticky top-[64px] sm:top-[72px] z-30 border-b border-border bg-background/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar">
            {PRICING_GROUPS.map((group) => {
              const isActive = activeGroup === group.id;
              return (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  onClick={() => setActiveGroup(group.id)}
                  className={`inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-3 text-xs sm:text-sm font-semibold transition-colors shrink-0 ${
                    isActive
                      ? "bg-navy text-white"
                      : "text-muted-foreground hover:bg-paper hover:text-foreground"
                  }`}
                >
                  {group.shortLabel}
                </a>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollToQuote(undefined, undefined, "sticky_nav")}
            className="hidden md:inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-white transition-colors hover:bg-primary-hover shrink-0"
          >
            <span>Nhận báo giá</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* ============================================================
          NHÓM 1: CHỮ KÝ SỐ USB TOKEN (VID Stamp 1024b)
         ============================================================ */}
      <section
        id="usb-token"
        className="scroll-mt-36 border-b border-border bg-background py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700">
                <KeyRound className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Nhóm 1 · VID Stamp (1024b)</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Chữ ký số USB Token CA2
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Phí thiết bị USB Token 500.000đ cho gói cấp mới 12 và 24 tháng; miễn phí Token khi cấp mới 36 tháng. Thuế VAT 8%.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {usbPlans.map((plan) => {
              const headlinePrice = includeVat ? plan.totalWithVat : plan.preTaxTotal;
              const isHighlight = plan.freeToken;
              return (
                <article
                  key={plan.id}
                  data-testid={`plan-card-${plan.id}`}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                    isHighlight
                      ? "border-primary bg-primary-50/35 shadow-sm"
                      : "border-border bg-card"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          Gói {plan.durationLabel}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {plan.productName} · {plan.action === "new" ? "Cấp mới" : "Gia hạn"}
                        </p>
                      </div>
                      {plan.freeToken && (
                        <span className="inline-flex items-center rounded-full bg-primary-50 border border-primary/25 px-2.5 py-1 text-xs font-semibold text-primary-700">
                          Miễn phí Token
                        </span>
                      )}
                    </div>

                    <div className="space-y-1 border-y border-border/70 py-4">
                      <AnimatedPrice
                        value={headlinePrice}
                        className="text-3xl font-extrabold tracking-tight text-foreground"
                      />
                      <div className="text-xs font-medium text-muted-foreground">
                        {vatLabel8}
                      </div>
                    </div>

                    <dl className="space-y-2 text-sm">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-muted-foreground">Đơn giá CTS</dt>
                        <dd className="font-semibold text-foreground tabular-nums">
                          {formatVnd(plan.certPrice)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-muted-foreground">Phí USB Token</dt>
                        <dd
                          className={`font-semibold tabular-nums ${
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
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-muted-foreground">Thuế VAT (8%)</dt>
                        <dd className="font-semibold text-foreground tabular-nums">
                          {formatVnd(plan.vatAmount)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2">
                        <dt className="font-semibold text-foreground">Thành tiền (gồm VAT)</dt>
                        <dd className="font-bold text-primary-700 tabular-nums">
                          {formatVnd(plan.totalWithVat)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      scrollToQuote(
                        "chu-ky-so-usb-token",
                        `Quan tâm USB Token ${plan.audience === "organization" ? "Tổ chức/DN" : "Cá nhân/HKD"} — ${plan.action === "new" ? "Cấp mới" : "Gia hạn"} ${plan.durationLabel} (${formatVnd(plan.totalWithVat)} gồm VAT).`,
                        "usb_card"
                      )
                    }
                    className={`mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                      isHighlight
                        ? "bg-primary text-white hover:bg-primary-hover"
                        : "border border-border bg-paper text-foreground hover:border-primary hover:text-primary"
                    }`}
                  >
                    <span>Chọn gói {plan.durationLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          NHÓM 2: CHỮ KÝ SỐ TỪ XA REMOTE SIGNING (CA2-RS)
         ============================================================ */}
      <section
        id="remote-signing"
        className="scroll-mt-36 border-b border-border bg-paper py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700">
                <Smartphone className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Nhóm 2 · CA2 Remote Signing</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Chữ ký số từ xa (Remote Signing)
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {REMOTE_SIGNING_NOTES.join(" ")} Thuế VAT 8%.
              </p>
            </div>

            <div className="overflow-x-auto pb-1">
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
            className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${
              rsPlans.length > 3 ? "lg:grid-cols-3" : "lg:grid-cols-3"
            }`}
          >
            {rsPlans.map((plan) => {
              const displayPrice = includeVat ? plan.totalWithVat : plan.serviceFee;
              return (
                <article
                  key={plan.id}
                  data-testid={`plan-card-${plan.id}`}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-foreground">
                        {plan.durationLabel}
                      </h3>
                      <span className="rounded-md bg-paper px-2 py-0.5 font-mono text-xs font-medium text-muted-foreground">
                        {plan.code}
                      </span>
                    </div>

                    <div>
                      <AnimatedPrice
                        value={displayPrice}
                        className="text-2xl font-extrabold text-foreground"
                      />
                      <div className="mt-0.5 text-xs text-muted-foreground">{vatLabel8}</div>
                    </div>

                    <dl className="space-y-1.5 border-t border-border/70 pt-3 text-xs">
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Phí dịch vụ</dt>
                        <dd className="font-semibold text-foreground tabular-nums">
                          {formatVnd(plan.serviceFee)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">VAT (8%)</dt>
                        <dd className="font-semibold text-foreground tabular-nums">
                          {formatVnd(plan.vatAmount)}
                        </dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="font-semibold text-foreground">Thành tiền</dt>
                        <dd className="font-bold text-primary-700 tabular-nums">
                          {formatVnd(plan.totalWithVat)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      scrollToQuote(
                        "chu-ky-so-tu-xa",
                        `Quan tâm gói Remote Signing ${plan.code} (${plan.durationLabel}, ${formatVnd(plan.totalWithVat)} gồm VAT).`,
                        "rs_card"
                      )
                    }
                    className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-paper px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <span>Đăng ký gói {plan.code}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>

          {/* Gói theo lượt RS-C10 */}
          <div
            data-testid="plan-card-rs-c10"
            className="rounded-2xl border border-primary/25 bg-card p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-foreground">
                  Gói {REMOTE_SIGNING_PER_SIGN.code} — {REMOTE_SIGNING_PER_SIGN.description}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {REMOTE_SIGNING_PER_SIGN.audienceNote} · Tương đương{" "}
                  <strong className="text-foreground tabular-nums">
                    ≈ {formatVnd(REMOTE_SIGNING_PER_SIGN.unitPriceWithVat)}/lượt
                  </strong>{" "}
                  (đã gồm VAT 8%) · Không phí khởi tạo.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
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
        </div>
      </section>

      {/* ============================================================
          NHÓM 3: CHỮ KÝ SỐ HSM
         ============================================================ */}
      <section
        id="hsm"
        className="scroll-mt-36 border-b border-border bg-background py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700">
                <Server className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Nhóm 3 · Ký số tập trung hiệu năng cao</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Chữ ký số HSM chuyên dụng
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Dành cho doanh nghiệp, tổ chức tài chính cần tích hợp ký số tự động số lượng lớn vào hệ thống ERP, hóa đơn và cổng dịch vụ.
              </p>
            </div>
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
            <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 space-y-5">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-foreground">
                  Thuê thiết bị chuyên dụng HSM SE12 LAN
                </h3>
                <p className="text-xs text-muted-foreground">
                  Biểu giá niêm yết áp dụng thuế VAT 10% theo bảng giá thiết bị chuyên dụng.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {hsmRentals.map((plan) => {
                  const displayPrice = includeVat ? plan.totalWithVat : plan.preTaxPrice;
                  return (
                    <div
                      key={plan.id}
                      data-testid={`plan-card-${plan.id}`}
                      className="flex flex-col justify-between rounded-xl border border-border bg-paper p-4 space-y-3"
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
                      <div className="space-y-1 border-t border-border/70 pt-2.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Chưa VAT</span>
                          <span className="font-semibold text-foreground tabular-nums">
                            {formatVnd(plan.preTaxPrice)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">VAT 10%</span>
                          <span className="font-semibold text-foreground tabular-nums">
                            {formatVnd(plan.vatAmount)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-semibold text-foreground">Tổng</span>
                          <span className="font-bold text-primary-700 tabular-nums">
                            {formatVnd(plan.totalWithVat)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3.2 Chứng thư VID Stamp Pro (2048b, DN, nâng cao) — needsConfirmation -> Liên hệ */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-border bg-paper p-6 space-y-5">
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-foreground">
                  Chứng thư số VID Stamp Pro (2048b)
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Chứng thư số doanh nghiệp loại nâng cao dùng cho hạ tầng ký số HSM (các kỳ hạn 01, 02 và 03 năm).
                </p>
              </div>

              <div className="divide-y divide-border/70 rounded-xl border border-border bg-card">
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
                        <div className="text-[11px] text-muted-foreground">{vatLabel8}</div>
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
        </div>
      </section>

      {/* ============================================================
          NHÓM 4: HỢP ĐỒNG ĐIỆN TỬ (CA2 Sign Platform + EFY)
         ============================================================ */}
      <section
        id="e-contract"
        className="scroll-mt-36 border-b border-border bg-paper py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700">
              <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Nhóm 4 · Ký kết hợp đồng điện tử</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Hợp đồng điện tử CA2 Sign Platform & EFY
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Nhập hoặc kéo số lượng hợp đồng dự kiến mỗi năm để ước tính nhanh gói cước phù hợp nhất.
            </p>
          </div>

          {/* Công cụ ước tính số lượng hợp đồng */}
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

            {/* Desktop Table */}
            <div className="hidden md:block overflow-hidden rounded-2xl border border-border bg-card">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-paper">
                    <th className="px-5 py-3.5 font-semibold text-foreground">Gói cước</th>
                    <th className="px-5 py-3.5 font-semibold text-foreground">Số lượng</th>
                    <th className="px-5 py-3.5 font-semibold text-foreground">Đơn giá / HĐ</th>
                    <th className="px-5 py-3.5 font-semibold text-foreground">Thành tiền</th>
                    <th className="px-5 py-3.5 font-semibold text-foreground">Ghi chú</th>
                    <th className="px-5 py-3.5 text-right font-semibold text-foreground">
                      Đăng ký
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {CA2_SP_PLANS.map((plan) => (
                    <tr
                      key={plan.id}
                      data-testid={`plan-row-${plan.id}`}
                      className="hover:bg-paper/50 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-bold text-foreground">{plan.name}</td>
                      <td className="px-5 py-3.5 text-foreground tabular-nums">
                        {plan.quantityLabel}
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground tabular-nums">
                        {plan.needsConfirmation && plan.totalPrice !== null
                          ? "Liên hệ"
                          : plan.unitPrice === 0
                            ? "Miễn phí"
                            : formatVnd(plan.unitPrice)}
                      </td>
                      <td className="px-5 py-3.5 font-bold text-foreground tabular-nums">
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
                      <td className="px-5 py-3.5 text-xs text-muted-foreground">
                        {plan.note || "Không chịu VAT"}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            scrollToQuote(
                              "nen-tang-ky-so",
                              `Quan tâm gói CA2 Sign Platform ${plan.name} (${plan.quantityLabel}).`,
                              "ca2_sp_row"
                            )
                          }
                          className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-xs font-semibold text-primary-700 hover:bg-primary-50 transition-colors"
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
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
              {CA2_SP_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className="flex flex-col justify-between rounded-xl border border-border bg-card p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-foreground">{plan.name}</div>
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
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-border bg-paper text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                  >
                    Nhận báo giá {plan.name}
                  </button>
                </div>
              ))}
            </div>

            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
              {CA2_SP_NOTES.map((note) => (
                <li key={note} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4.2 Hợp đồng điện tử EFY */}
          <div className="space-y-5 pt-2">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-foreground">
                  Hợp đồng điện tử EFY
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Phí khởi tạo hệ thống (thu 01 lần):{" "}
                  <strong className="text-foreground tabular-nums">
                    {formatVnd(EFY_SETUP_FEE)}
                  </strong>
                  . Giá niêm yết theo gói dưới đây.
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
              className="rounded-xl border border-primary/20 bg-card px-4 py-3 text-xs sm:text-sm text-foreground flex flex-wrap items-center justify-between gap-2"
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {efyFiltered.map((plan) => (
                <article
                  key={plan.id}
                  data-testid={`plan-card-${plan.id}`}
                  className={`flex flex-col justify-between rounded-2xl border p-5 ${
                    plan.isPopular
                      ? "border-primary bg-card ring-1 ring-primary/20"
                      : "border-border bg-card"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-base font-bold text-foreground">{plan.name}</h4>
                      {plan.isPopular && (
                        <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-white">
                          Phổ biến
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground">{plan.quantityLabel}</p>

                    <div className="border-t border-border/70 pt-3">
                      {plan.listPrice === null ? (
                        <div className="text-xl font-extrabold text-primary-700">
                          Liên hệ tư vấn
                        </div>
                      ) : (
                        <AnimatedPrice
                          value={plan.listPrice}
                          className="text-2xl font-extrabold text-foreground"
                        />
                      )}
                      <div className="mt-1 text-xs text-muted-foreground">
                        {plan.listPrice !== null && plan.quantity
                          ? `≈ ${formatVnd(Math.round(plan.listPrice / plan.quantity))}/HĐ · + Phí khởi tạo ${formatVnd(EFY_SETUP_FEE)} (1 lần)`
                          : `Phí khởi tạo ${formatVnd(EFY_SETUP_FEE)} (thu 01 lần)`}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      scrollToQuote(
                        "nen-tang-ky-so",
                        `Quan tâm gói EFY ${efyType === "labor" ? "Hợp đồng lao động" : "Hợp đồng thương mại"} — ${plan.name} (${plan.quantityLabel}).`,
                        "efy_card"
                      )
                    }
                    className={`mt-5 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                      plan.isPopular
                        ? "bg-primary text-white hover:bg-primary-hover"
                        : "border border-border bg-paper text-foreground hover:border-primary hover:text-primary"
                    }`}
                  >
                    {plan.listPrice === null ? "Liên hệ tư vấn" : `Chọn gói ${plan.name}`}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          NHÓM 5: HÓA ĐƠN ĐIỆN TỬ (CA2-eInvoice, MTT, CA2-IVM)
         ============================================================ */}
      <section
        id="e-invoice"
        className="scroll-mt-36 border-b border-border bg-background py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700">
                <FileSpreadsheet className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Nhóm 5 · Phần mềm không chịu thuế VAT</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Hóa đơn điện tử CA2-eInvoice, MTT & CA2-IVM
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {eInvoiceLine === "ivm"
                  ? "CA2-IVM quản lý hóa đơn điện tử đầu vào theo năm — không tính phí khởi tạo, không chịu thuế VAT."
                  : `Tổng thanh toán đã bao gồm phí khởi tạo ${formatVnd(EINVOICE_SETUP_FEE)} thu duy nhất lần đầu đăng ký. Sản phẩm phần mềm không chịu thuế VAT.`}
              </p>
            </div>

            <div className="overflow-x-auto pb-1">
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

          {/* Công cụ ước tính theo số hóa đơn/năm */}
          <InvoiceEstimator
            line={eInvoiceLine}
            onSelectQuote={(slug, note) => scrollToQuote(slug, note, "invoice_estimator")}
          />

          {/* Desktop Table */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-border bg-card">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-paper">
                  <th className="px-5 py-3.5 font-semibold text-foreground">Gói cước</th>
                  <th className="px-5 py-3.5 font-semibold text-foreground">Số lượng</th>
                  {eInvoiceLine !== "ivm" && (
                    <th className="px-5 py-3.5 font-semibold text-foreground">
                      Phí khởi tạo (lần đầu)
                    </th>
                  )}
                  <th className="px-5 py-3.5 font-semibold text-foreground">Đơn giá / tờ</th>
                  <th className="px-5 py-3.5 font-semibold text-foreground">
                    {eInvoiceLine === "ivm" ? "Thành tiền / năm" : "Tổng thanh toán"}
                  </th>
                  <th className="px-5 py-3.5 text-right font-semibold text-foreground">
                    Đăng ký
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {eInvoiceFiltered.map((plan) => (
                  <tr
                    key={plan.id}
                    data-testid={`plan-row-${plan.id}`}
                    className="hover:bg-paper/50 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-bold text-foreground">{plan.name}</td>
                    <td className="px-5 py-3.5 text-foreground tabular-nums">
                      {plan.quantityLabel}
                    </td>
                    {eInvoiceLine !== "ivm" && (
                      <td className="px-5 py-3.5 text-muted-foreground tabular-nums">
                        {formatVnd(plan.setupFee)}
                      </td>
                    )}
                    <td className="px-5 py-3.5 text-muted-foreground tabular-nums">
                      {plan.needsConfirmation && plan.totalPayment !== null
                        ? "Liên hệ"
                        : formatVnd(plan.unitPrice)}
                    </td>
                    <td className="px-5 py-3.5 font-bold text-foreground tabular-nums">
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
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          scrollToQuote(
                            "hoa-don-dien-tu",
                            `Quan tâm gói ${plan.name} (${plan.quantityLabel}).`,
                            "einvoice_row"
                          )
                        }
                        className="inline-flex min-h-[44px] items-center rounded-lg px-3 text-xs font-semibold text-primary-700 hover:bg-primary-50 transition-colors"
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
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:hidden">
            {eInvoiceFiltered.map((plan) => (
              <div
                key={plan.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-foreground">{plan.name}</div>
                    <div className="text-xs text-muted-foreground tabular-nums">
                      {plan.quantityLabel}
                      {plan.setupFee > 0 ? ` · Đã gồm khởi tạo ${formatVnd(plan.setupFee)}` : " · Không phí khởi tạo"}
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
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-border bg-paper text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                >
                  Nhận báo giá {plan.name}
                </button>
              </div>
            ))}
          </div>
          {eInvoiceLine === "ivm" && (
            <p className="text-xs text-muted-foreground">
              Ghi chú CA2-IVM: Gói theo năm, phần mềm không chịu thuế VAT; khi số lượng hóa đơn vượt ngưỡng, tính theo đơn giá bậc đó hoặc nâng gói.
            </p>
          )}
        </div>
      </section>

      {/* ============================================================
          NHÓM 6: PHẦN MỀM BẢO HIỂM E-BH BASIC
         ============================================================ */}
      <section
        id="e-bh"
        className="scroll-mt-36 bg-paper py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700">
              <Shield className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Nhóm 6 · Kê khai Bảo hiểm xã hội điện tử</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Phần mềm bảo hiểm E-BH Basic
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Áp dụng cho đơn vị có số lượng dưới 100 lao động, bao gồm hỗ trợ từ xa, đào tạo sử dụng và hỗ trợ trực tiếp.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {EBH_PLANS.map((plan) => (
              <article
                key={plan.id}
                data-testid={`plan-card-${plan.id}`}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-foreground">
                      Gói {plan.durationLabel}
                    </h3>
                    <span className="rounded-md bg-paper px-2 py-0.5 font-mono text-xs text-muted-foreground">
                      {plan.code}
                    </span>
                  </div>

                  <div className="border-y border-border/70 py-3.5">
                    <div className="text-3xl font-extrabold text-foreground tabular-nums">
                      {formatVnd(plan.listPrice)}
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">
                      Giá niêm yết (liên hệ xác nhận VAT nếu áp dụng)
                    </div>
                  </div>

                  <ul className="space-y-2 text-sm text-muted-foreground">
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
                </div>

                <button
                  type="button"
                  onClick={() =>
                    scrollToQuote(
                      "ke-khai-bao-hiem-xa-hoi",
                      `Quan tâm phần mềm bảo hiểm ${plan.code} (${plan.durationLabel} — ${formatVnd(plan.listPrice)}).`,
                      "ebh_card"
                    )
                  }
                  className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-border bg-paper px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <span>Đăng ký gói {plan.durationLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* C. PHẦN PHỤ TRỢ: Chọn gói nào?, So sánh, FAQ, Dải tin cậy */}
      <PricingSupportSections
        includeVat={includeVat}
        onSelectQuote={(slug, note) => scrollToQuote(slug, note, "scenario_card")}
      />

      {/* FORM NHẬN BÁO GIÁ CUỐI TRANG */}
      <section
        id="pricing-quote-form"
        ref={quoteSectionRef}
        className="scroll-mt-24 border-t border-border bg-paper py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Nhận báo giá chính thức từ Nacencomm CA2
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  Điền thông tin ngắn gọn bên cạnh để chuyên viên tư vấn gửi báo giá chi tiết đúng nhu cầu doanh nghiệp hoặc cá nhân.
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5 space-y-3 text-sm">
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
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {COMPANY_INFO.addresses.headquarters.label}:{" "}
                  {COMPANY_INFO.addresses.headquarters.address}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs">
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

          {/* Chú thích bắt buộc cuối trang */}
          <p className="mt-10 border-t border-border pt-6 text-center text-xs sm:text-sm text-muted-foreground">
            {PRICING_META.disclaimer}
          </p>
        </div>
      </section>

      {/* THANH CTA DÍNH DƯỚI MÀN HÌNH MOBILE (Ẩn khi form đang hiển thị để không che nội dung) */}
      {!isQuoteVisible && (
        <div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden"
          role="region"
          aria-label="Hành động nhanh bảng giá"
        >
          <div className="mx-auto flex max-w-lg items-center gap-2.5">
            <a
              href={COMPANY_INFO.hotline.href}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-paper px-3.5 text-xs font-bold text-foreground tabular-nums"
            >
              <PhoneCall className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.hotline.display}</span>
            </a>
            <button
              type="button"
              onClick={() => scrollToQuote(undefined, undefined, "mobile_sticky_cta")}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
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
