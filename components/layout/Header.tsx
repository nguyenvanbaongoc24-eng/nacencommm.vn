"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, PhoneCall, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ALL_PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  // Close mobile drawer on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const pkiProducts = ALL_PRODUCTS.filter((p) => p.category === "pki");
  const invoiceProducts = ALL_PRODUCTS.filter((p) => p.category === "invoice_accounting");
  const securityProducts = ALL_PRODUCTS.filter((p) => p.category === "security_integration");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo - Official Vector Asset with Transparent Background */}
        <Link href="/" className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-1">
          <BrandLogo variant="light" height={34} />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-foreground whitespace-nowrap">
          <Link
            href="/#solutions"
            className="hover:text-primary transition-colors py-2"
          >
            Giải pháp
          </Link>

          {/* Mega Dropdown for 12 Products */}
          <div className="relative group py-2 focus-within:block">
            <button
              type="button"
              className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
              aria-haspopup="true"
              aria-expanded="false"
            >
              <span>Sản phẩm</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-transform group-hover:rotate-180" />
            </button>

            {/* 3-Column Mega Dropdown Panel */}
            <div className="absolute top-full left-1/2 -translate-x-1/3 hidden group-hover:block group-focus-within:block w-[780px] p-5 bg-card rounded-2xl border border-border shadow-xl animate-tab-pane">
              <div className="grid grid-cols-3 gap-5">
                {/* Column 1: Chữ ký số & Chứng thực */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-primary uppercase tracking-wider px-2 pb-1 border-b border-border/80 flex items-center justify-between">
                    <span>Chữ ký số & Chứng thực</span>
                    <span className="font-mono text-[10px] text-muted-foreground">({pkiProducts.length})</span>
                  </div>
                  <div className="space-y-0.5 pt-1">
                    {pkiProducts.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/product/${p.slug}`}
                        className="block p-2 rounded-lg hover:bg-muted text-xs transition-colors"
                      >
                        <div className="font-semibold text-foreground line-clamp-1">{p.name}</div>
                        <div className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">{p.tagline}</div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Column 2: Hóa đơn, Kế toán & Kê khai */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-primary uppercase tracking-wider px-2 pb-1 border-b border-border/80 flex items-center justify-between">
                    <span>Hóa đơn & Kế toán</span>
                    <span className="font-mono text-[10px] text-muted-foreground">({invoiceProducts.length})</span>
                  </div>
                  <div className="space-y-0.5 pt-1">
                    {invoiceProducts.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/product/${p.slug}`}
                        className="block p-2 rounded-lg hover:bg-muted text-xs transition-colors"
                      >
                        <div className="font-semibold text-foreground line-clamp-1">{p.name}</div>
                        <div className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">{p.tagline}</div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Column 3: Bảo mật & Giải pháp liên kết + Callout */}
                <div className="space-y-3 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-amber-700 uppercase tracking-wider px-2 pb-1 border-b border-border/80 flex items-center justify-between">
                      <span>Bảo mật & Đối tác</span>
                      <span className="font-mono text-[10px] text-muted-foreground">({securityProducts.length})</span>
                    </div>
                    <div className="space-y-0.5 pt-1">
                      {securityProducts.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/product/${p.slug}`}
                          className="block p-2 rounded-lg hover:bg-muted text-xs transition-colors"
                        >
                          <div className="font-semibold text-foreground line-clamp-1">{p.name}</div>
                          <div className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">{p.tagline}</div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Consultation Banner Callout */}
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1.5">
                    <div className="font-semibold text-slate-800">Cần tư vấn gói giải pháp?</div>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      Đội ngũ chuyên viên Nacencomm hỗ trợ khảo sát và tư vấn lộ trình phù hợp.
                    </p>
                    <Link
                      href="/quote"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-primary hover:underline pt-1"
                    >
                      <span>Yêu cầu báo giá</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/#compare-section"
            className="hover:text-primary transition-colors py-2"
          >
            So sánh
          </Link>
          <Link
            href="/tien-ich"
            className="hover:text-primary transition-colors py-2"
          >
            Tiện ích
          </Link>
          <Link
            href="/#knowledge-news"
            className="hover:text-primary transition-colors py-2"
          >
            Kiến thức
          </Link>
          <Link
            href="/support"
            className="hover:text-primary transition-colors py-2"
          >
            Hỗ trợ tra cứu
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0 whitespace-nowrap">
          <a
            href="tel:1900545407"
            className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary"
          >
            <PhoneCall className="h-3.5 w-3.5 text-primary" />
            <span>1900 54 54 07</span>
          </a>
          <Link
            href="/quote"
            className={buttonVariants({ variant: "outline", size: "sm", className: "font-medium" })}
          >
            Yêu cầu báo giá
          </Link>
          <Link
            href="#consult-form"
            className={buttonVariants({ size: "sm", className: "font-semibold bg-primary hover:bg-primary-hover text-white" })}
          >
            Đăng ký ngay
          </Link>
        </div>

        {/* Mobile / Tablet Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
          className="lg:hidden p-2 rounded-lg hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {mobileMenuOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu điều hướng di động"
          className="lg:hidden border-b border-border bg-background px-4 pt-3 pb-6 space-y-4 animate-drawer max-h-[85vh] overflow-y-auto"
        >
          <nav className="flex flex-col space-y-2 font-medium text-sm">
            <Link
              href="/#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted text-foreground"
            >
              Giải pháp số
            </Link>

            {/* Accordion for Products in Mobile */}
            <div>
              <button
                type="button"
                onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                className="w-full flex items-center justify-between px-2 py-1.5 rounded-md hover:bg-muted text-foreground font-semibold"
              >
                <span>Sản phẩm & Dịch vụ ({ALL_PRODUCTS.length})</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform ${
                    mobileProductsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileProductsOpen && (
                <div className="pl-3 pr-1 py-1 space-y-3 border-l-2 border-primary/20 ml-2 mt-1">
                  {PRODUCT_CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                    <div key={cat.id} className="space-y-1">
                      <div className="text-[11px] font-bold text-primary uppercase tracking-wider px-2">
                        {cat.name}
                      </div>
                      <div className="space-y-0.5">
                        {ALL_PRODUCTS.filter((p) => p.category === cat.id).map((p) => (
                          <Link
                            key={p.slug}
                            href={`/product/${p.slug}`}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block px-2 py-1 rounded text-xs text-foreground hover:bg-muted"
                          >
                            <span className="font-medium">{p.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#compare-section"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted text-foreground"
            >
              Bảng so sánh CKS
            </Link>
            <Link
              href="/tien-ich"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted text-foreground"
            >
              Tiện ích thuế & lương
            </Link>
            <Link
              href="/#register-steps"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted text-foreground"
            >
              Quy trình đăng ký 3 bước
            </Link>
            <Link
              href="/#knowledge-news"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted text-foreground"
            >
              Kiến thức & Tin tức
            </Link>
            <Link
              href="/support"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted text-foreground"
            >
              Hỗ trợ tra cứu
            </Link>
          </nav>

          <div className="pt-3 border-t border-border flex flex-col gap-2.5">
            <a
              href="tel:1900545407"
              className="flex items-center justify-center gap-2 py-2 text-sm font-semibold text-primary bg-primary-50 rounded-lg"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Hotline 24/7: 1900 54 54 07</span>
            </a>
            <Link
              href="/quote"
              className={buttonVariants({
                className: "w-full bg-primary hover:bg-primary-hover text-white font-semibold justify-center",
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
