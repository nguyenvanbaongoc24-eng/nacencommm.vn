"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, PhoneCall } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-10 w-36 sm:h-11 sm:w-44">
            <Image
              src="/brand/nacencomm-logo.jpg"
              alt="Nacencomm CA2 Logo"
              fill
              priority
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-foreground whitespace-nowrap">
          <Link
            href="/#solutions"
            className="hover:text-primary transition-colors py-2"
          >
            Giải pháp
          </Link>
          <div className="relative group py-2 focus-within:block">
            <button
              type="button"
              className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer"
            >
              <span>Sản phẩm</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-transform group-hover:rotate-180" />
            </button>
            <div className="absolute top-full left-0 hidden group-hover:block group-focus-within:block w-64 p-3 bg-card rounded-xl border border-border shadow-lg">
              <Link
                href="/product/chu-ky-so-tu-xa"
                className="block p-2 rounded-lg hover:bg-muted text-sm"
              >
                <div className="font-semibold text-foreground">Ký số từ xa (Remote)</div>
                <div className="text-xs text-muted-foreground">Ký trên mobile, chuẩn eIDAS</div>
              </Link>
              <Link
                href="/product/chu-ky-so-usb-token"
                className="block p-2 rounded-lg hover:bg-muted text-sm mt-1"
              >
                <div className="font-semibold text-foreground">Chữ ký số USB Token</div>
                <div className="text-xs text-muted-foreground">Kê khai thuế, BHXH, hải quan</div>
              </Link>
              <Link
                href="/product/chu-ky-so-hsm-1"
                className="block p-2 rounded-lg hover:bg-muted text-sm mt-1"
              >
                <div className="font-semibold text-foreground">Ký số Server HSM</div>
                <div className="text-xs text-muted-foreground">Ký tự động hàng loạt tốc độ cao</div>
              </Link>
              <Link
                href="/product/hoa-don-dien-tu"
                className="block p-2 rounded-lg hover:bg-muted text-sm mt-1"
              >
                <div className="font-semibold text-foreground">Hóa đơn điện tử</div>
                <div className="text-xs text-muted-foreground">Chuẩn Thông tư 78 Tổng cục Thuế</div>
              </Link>
            </div>
          </div>
          <Link
            href="/#compare-section"
            className="hover:text-primary transition-colors py-2"
          >
            So sánh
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
            href="#register-steps"
            className={buttonVariants({ variant: "outline", size: "sm", className: "font-medium" })}
          >
            Nhận tư vấn
          </Link>
          <Link
            href="#compare-section"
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
          className="lg:hidden border-b border-border bg-background px-4 pt-3 pb-6 space-y-4 animate-drawer"
        >
          <nav className="flex flex-col space-y-3 font-medium text-sm">
            <Link
              href="/#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted text-foreground"
            >
              Giải pháp số
            </Link>
            <Link
              href="/product/chu-ky-so-tu-xa"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted text-foreground"
            >
              Chữ ký số từ xa (Remote Signing)
            </Link>
            <Link
              href="/product/chu-ky-so-usb-token"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted text-foreground"
            >
              Chữ ký số USB Token
            </Link>
            <Link
              href="/#compare-section"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1.5 rounded-md hover:bg-muted text-foreground"
            >
              Bảng so sánh CKS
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
              href="#compare-section"
              className={buttonVariants({
                className: "w-full bg-primary hover:bg-primary-hover text-white font-semibold justify-center",
              })}
              onClick={() => setMobileMenuOpen(false)}
            >
              Đăng ký chữ ký số
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
