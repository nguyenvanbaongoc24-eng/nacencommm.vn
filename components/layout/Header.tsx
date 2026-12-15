"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  Menu,
  X,
  ChevronDown,
  PhoneCall,
  ArrowRight,
  Smartphone,
  KeyRound,
  Server,
  FileSignature,
  Clock,
  GlobeLock,
  FileSpreadsheet,
  Calculator,
  ShieldCheck,
  Ship,
  ShieldAlert,
  Store,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ALL_PRODUCTS, PRODUCT_CATEGORIES, Product } from "@/data/products";
import { COMPANY_INFO, SHOW_TOOLS } from "@/lib/company";

function getProductIcon(slug: string) {
  switch (slug) {
    case "chu-ky-so-tu-xa":
      return <Smartphone className="h-6 w-6 text-primary shrink-0" />;
    case "chu-ky-so-usb-token":
      return <KeyRound className="h-6 w-6 text-primary shrink-0" />;
    case "chu-ky-so-hsm-1":
      return <Server className="h-6 w-6 text-primary shrink-0" />;
    case "nen-tang-ky-so":
      return <FileSignature className="h-6 w-6 text-primary shrink-0" />;
    case "dich-vu-dau-thoi-gian":
      return <Clock className="h-6 w-6 text-primary shrink-0" />;
    case "chu-ky-so-cho-website":
      return <GlobeLock className="h-6 w-6 text-primary shrink-0" />;
    case "hoa-don-dien-tu":
      return <FileSpreadsheet className="h-6 w-6 text-primary shrink-0" />;
    case "phan-mem-ke-toan":
      return <Calculator className="h-6 w-6 text-primary shrink-0" />;
    case "ke-khai-bao-hiem-xa-hoi":
      return <ShieldCheck className="h-6 w-6 text-primary shrink-0" />;
    case "ca2-co-van":
      return <Ship className="h-6 w-6 text-primary shrink-0" />;
    case "bitdefender":
      return <ShieldAlert className="h-6 w-6 text-primary shrink-0" />;
    case "tppos":
      return <Store className="h-6 w-6 text-primary shrink-0" />;
    default:
      return <ShieldCheck className="h-6 w-6 text-primary shrink-0" />;
  }
}

export function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const [openMobileCategory, setOpenMobileCategory] = useState<string>("pki");
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMegaOpen(false);
    setMobileMenuOpen(false);
  }

  const megaWrapperRef = useRef<HTMLDivElement>(null);
  const megaTriggerRef = useRef<HTMLButtonElement>(null);
  const megaPanelRef = useRef<HTMLDivElement>(null);
  const hoverOpenTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hoverCloseTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Lock background scroll when mobile full-screen drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close on Escape key or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (megaOpen) {
          setMegaOpen(false);
          megaTriggerRef.current?.focus();
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
        }
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (
        megaOpen &&
        megaWrapperRef.current &&
        !megaWrapperRef.current.contains(e.target as Node)
      ) {
        setMegaOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleMouseDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [megaOpen, mobileMenuOpen]);

  // Hover handlers with 120ms open delay and 160ms close grace period
  const handleMouseEnterMega = useCallback(() => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
    hoverOpenTimerRef.current = setTimeout(() => {
      setMegaOpen(true);
    }, 120);
  }, []);

  const handleMouseLeaveMega = useCallback(() => {
    if (hoverOpenTimerRef.current) {
      clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }
    hoverCloseTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 160);
  }, []);

  // Keyboard navigation inside Mega Menu using Arrow keys
  const handleMegaKeyDown = (e: React.KeyboardEvent) => {
    if (!megaOpen) {
      if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setMegaOpen(true);
        requestAnimationFrame(() => {
          const firstLink = megaPanelRef.current?.querySelector<HTMLAnchorElement>(
            "a[data-mega-item]"
          );
          firstLink?.focus();
        });
      }
      return;
    }

    const items = Array.from(
      megaPanelRef.current?.querySelectorAll<HTMLAnchorElement>("a[data-mega-item]") || []
    );
    if (!items.length) return;

    const currentIndex = items.indexOf(document.activeElement as HTMLAnchorElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0;
      items[nextIndex]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prevIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1;
      items[prevIndex]?.focus();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextColIndex = Math.min(items.length - 1, Math.max(0, currentIndex) + 4);
      items[nextColIndex]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevColIndex = Math.max(0, currentIndex - 4);
      items[prevColIndex]?.focus();
    }
  };

  // Logo click handler (Task E)
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReduced ? "auto" : "smooth",
      });
      if (window.location.hash || window.location.search) {
        window.history.replaceState(null, "", "/");
      }
    }
  };

  const pkiProducts = ALL_PRODUCTS.filter((p) => p.category === "pki");
  const invoiceProducts = ALL_PRODUCTS.filter((p) => p.category === "invoice_accounting");
  const securityProducts = ALL_PRODUCTS.filter((p) => p.category === "security_integration");

  const renderMegaItem = (p: Product) => (
    <Link
      key={p.slug}
      href={`/product/${p.slug}`}
      data-mega-item="true"
      onClick={() => setMegaOpen(false)}
      className="group/item flex items-start gap-3 p-2.5 rounded-xl hover:bg-muted focus-visible:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors min-w-0"
    >
      <div className="mt-0.5 p-1.5 rounded-lg bg-primary/8 group-hover/item:bg-primary/15 transition-colors shrink-0">
        {getProductIcon(p.slug)}
      </div>
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex items-start gap-1.5 min-w-0">
          <span className="font-semibold text-sm text-foreground group-hover/item:text-primary transition-colors line-clamp-2 leading-snug">
            {p.name}
          </span>
          {p.kind === "partner" && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-primary/10 text-primary shrink-0">
              Đối tác
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {p.tagline}
        </p>
      </div>
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full h-18 border-b border-border bg-background/95 backdrop-blur-md">
      <div
        data-layout-container="true"
        className="mx-auto flex h-18 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo (Task E) */}
        <Link
          href="/"
          onClick={handleLogoClick}
          aria-label="Nacencomm – về trang chủ"
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1 shrink-0"
        >
          <BrandLogo variant="light" height={34} />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Menu điều hướng chính"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-foreground"
        >
          <Link
            href="/#solutions"
            className="hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-2 transition-colors"
          >
            Giải pháp
          </Link>

          {/* Mega Dropdown for 12 Products (Task C) */}
          <div
            ref={megaWrapperRef}
            className="relative py-2"
            onMouseEnter={handleMouseEnterMega}
            onMouseLeave={handleMouseLeaveMega}
            onKeyDown={handleMegaKeyDown}
          >
            <button
              ref={megaTriggerRef}
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-haspopup="true"
              aria-expanded={megaOpen}
              aria-controls="products-mega-menu"
              className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                megaOpen || pathname.startsWith("/product/")
                  ? "text-primary font-semibold"
                  : "hover:text-primary"
              }`}
            >
              <span>Sản phẩm</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  megaOpen ? "rotate-180 text-primary" : "text-muted-foreground"
                }`}
              />
            </button>

            {/* 3-Column Mega Dropdown Panel — 8px below header, centered, min(1120px, 100vw - 48px) */}
            {megaOpen && (
              <div
                id="products-mega-menu"
                ref={megaPanelRef}
                role="region"
                aria-label="Danh mục 12 sản phẩm và dịch vụ Nacencomm"
                className="fixed top-[80px] left-1/2 -translate-x-1/2 z-[100] w-[min(1120px,calc(100vw-48px))] p-6 bg-card rounded-2xl border border-border shadow-2xl animate-tab-pane"
              >
                {/* Invisible 12px Hover Bridge so cursor moves smoothly from button to panel */}
                <div className="absolute -top-3 inset-x-0 h-3 bg-transparent" aria-hidden="true" />

                <div className="grid grid-cols-[repeat(3,minmax(0,1fr))] gap-8 items-start">
                  {/* Column 1: Chữ ký số & Chứng thực */}
                  <div className="min-w-0 space-y-2">
                    <div className="text-sm font-semibold text-primary px-2.5 pb-2 border-b border-border flex items-center justify-between">
                      <span>Chữ ký số & Chứng thực</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        ({pkiProducts.length})
                      </span>
                    </div>
                    <div className="space-y-1 pt-1">
                      {pkiProducts.map((p) => renderMegaItem(p))}
                    </div>
                  </div>

                  {/* Column 2: Hóa đơn, kế toán & Kê khai */}
                  <div className="min-w-0 space-y-2">
                    <div className="text-sm font-semibold text-primary px-2.5 pb-2 border-b border-border flex items-center justify-between">
                      <span>Hóa đơn, kế toán & Kê khai</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        ({invoiceProducts.length})
                      </span>
                    </div>
                    <div className="space-y-1 pt-1">
                      {invoiceProducts.map((p) => renderMegaItem(p))}
                    </div>
                  </div>

                  {/* Column 3: Bảo mật & Giải pháp liên kết + Consultation Box */}
                  <div className="min-w-0 flex flex-col justify-between h-full space-y-4">
                    <div className="space-y-2">
                      <div className="text-sm font-semibold text-primary px-2.5 pb-2 border-b border-border flex items-center justify-between">
                        <span>Bảo mật & Giải pháp liên kết</span>
                        <span className="font-mono text-xs text-muted-foreground">
                          ({securityProducts.length})
                        </span>
                      </div>
                      <div className="space-y-1 pt-1">
                        {securityProducts.map((p) => renderMegaItem(p))}
                      </div>
                    </div>

                    {/* Consultation Banner Callout */}
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2.5 min-w-0">
                      <div className="font-semibold text-sm text-slate-900 leading-snug">
                        Cần tư vấn gói giải pháp?
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed whitespace-normal">
                        Đội ngũ chuyên viên Nacencomm hỗ trợ khảo sát nghiệp vụ và tư vấn lộ trình tích hợp phù hợp nhất.
                      </p>
                      <div className="pt-1">
                        <Link
                          href="/quote"
                          data-mega-item="true"
                          onClick={() => setMegaOpen(false)}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition-colors shadow-xs"
                        >
                          <span>Yêu cầu báo giá</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/bang-gia"
            className={`hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-2 transition-colors ${
              pathname.startsWith("/bang-gia") ? "text-primary font-semibold" : ""
            }`}
          >
            Bảng giá
          </Link>

          <Link
            href="/#compare-section"
            className="hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-2 transition-colors"
          >
            So sánh
          </Link>

          {SHOW_TOOLS && (
            <Link
              href="/tien-ich"
              className={`hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-2 transition-colors ${
                pathname.startsWith("/tien-ich") ? "text-primary font-semibold" : ""
              }`}
            >
              Tiện ích
            </Link>
          )}

          <Link
            href="/#knowledge-news"
            className={`hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-2 transition-colors ${
              pathname.startsWith("/news") ? "text-primary font-semibold" : ""
            }`}
          >
            Kiến thức
          </Link>

          <Link
            href="/support"
            className={`hover:text-primary focus-visible:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md px-1 py-2 transition-colors ${
              pathname.startsWith("/support") ? "text-primary font-semibold" : ""
            }`}
          >
            Hỗ trợ tra cứu
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
          <a
            href={COMPANY_INFO.hotline.href}
            className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5 text-primary" />
            <span>{COMPANY_INFO.hotline.display}</span>
          </a>
          <Link
            href="/quote"
            className={buttonVariants({ variant: "outline", size: "sm", className: "font-medium" })}
          >
            Yêu cầu báo giá
          </Link>
          <Link
            href="/#consult-form"
            className={buttonVariants({
              size: "sm",
              className: "font-semibold bg-primary hover:bg-primary-hover text-white",
            })}
          >
            Đăng ký ngay
          </Link>
        </div>

        {/* Mobile / Tablet Hamburger Button (44px touch target) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
          className="lg:hidden h-11 w-11 inline-flex items-center justify-center rounded-xl hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
      </div>

      {/* Full-Screen Mobile Drawer Menu (<1024px) */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu điều hướng di động"
          className="lg:hidden fixed inset-0 top-0 z-[110] h-dvh w-screen bg-background flex flex-col overflow-y-auto animate-drawer"
        >
          {/* Drawer Header with Logo & 44px Close Button */}
          <div className="flex h-18 items-center justify-between px-4 sm:px-6 border-b border-border shrink-0">
            <Link
              href="/"
              onClick={handleLogoClick}
              aria-label="Nacencomm – về trang chủ"
              className="flex items-center py-1"
            >
              <BrandLogo variant="light" height={30} />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Đóng menu điều hướng"
              className="h-11 w-11 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl hover:bg-muted text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 px-4 sm:px-6 py-5 space-y-5 overflow-y-auto">
            <nav className="flex flex-col space-y-1.5 font-medium text-base">
              <Link
                href="/#solutions"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-muted text-foreground"
              >
                Giải pháp
              </Link>

              {/* Accordion for Products in Mobile */}
              <div className="rounded-xl border border-border/70 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  aria-expanded={mobileProductsOpen}
                  className="w-full flex items-center justify-between px-3 py-2.5 bg-muted/40 hover:bg-muted text-foreground font-semibold"
                >
                  <span>Sản phẩm & Dịch vụ ({ALL_PRODUCTS.length})</span>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground transition-transform ${
                      mobileProductsOpen ? "rotate-180 text-primary" : ""
                    }`}
                  />
                </button>

                {mobileProductsOpen && (
                  <div className="p-2.5 space-y-2 bg-background">
                    {PRODUCT_CATEGORIES.filter((c) => c.id !== "all").map((cat) => {
                      const catProducts = ALL_PRODUCTS.filter((p) => p.category === cat.id);
                      const isCatOpen = openMobileCategory === cat.id;
                      return (
                        <div key={cat.id} className="rounded-lg border border-border/60 overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenMobileCategory(isCatOpen ? "" : cat.id)
                            }
                            aria-expanded={isCatOpen}
                            className="w-full flex items-center justify-between px-3 py-2 text-sm font-semibold text-primary bg-primary/5 hover:bg-primary/10 transition-colors"
                          >
                            <span>
                              {cat.name} ({catProducts.length})
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                isCatOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {isCatOpen && (
                            <div className="p-2 space-y-1 divide-y divide-border/40">
                              {catProducts.map((p) => (
                                <Link
                                  key={p.slug}
                                  href={`/product/${p.slug}`}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="flex items-start gap-2.5 px-2 py-2 rounded-lg hover:bg-muted text-foreground"
                                >
                                  <div className="mt-0.5 shrink-0">
                                    {getProductIcon(p.slug)}
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-1.5">
                                      <span className="font-semibold text-sm text-foreground line-clamp-2">
                                        {p.name}
                                      </span>
                                      {p.kind === "partner" && (
                                        <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-primary/10 text-primary shrink-0">
                                          Đối tác
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                                      {p.tagline}
                                    </p>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                href="/bang-gia"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-xl hover:bg-muted ${
                  pathname.startsWith("/bang-gia")
                    ? "text-primary font-semibold bg-primary/5"
                    : "text-foreground"
                }`}
              >
                Bảng giá
              </Link>

              <Link
                href="/#compare-section"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-muted text-foreground"
              >
                So sánh
              </Link>

              {SHOW_TOOLS && (
                <Link
                  href="/tien-ich"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl hover:bg-muted text-foreground"
                >
                  Tiện ích
                </Link>
              )}

              <Link
                href="/#knowledge-news"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-muted text-foreground"
              >
                Kiến thức
              </Link>

              <Link
                href="/support"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-muted text-foreground"
              >
                Hỗ trợ tra cứu
              </Link>
            </nav>
          </div>

          {/* Drawer Footer CTAs */}
          <div className="p-4 sm:p-6 border-t border-border bg-muted/20 flex flex-col gap-3 shrink-0">
            <a
              href={COMPANY_INFO.hotline.href}
              className="flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-primary bg-primary/10 rounded-xl"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Hotline 24/7: {COMPANY_INFO.hotline.display}</span>
            </a>
            <Link
              href="/quote"
              className={buttonVariants({
                className:
                  "w-full bg-primary hover:bg-primary-hover text-white font-semibold justify-center py-3",
              })}
              onClick={() => setMobileMenuOpen(false)}
            >
              Yêu cầu báo giá
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
