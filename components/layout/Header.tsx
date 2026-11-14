"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  PhoneCall,
  ShieldCheck,
  FileCheck,
  Building2,
  Briefcase,
  Users,
  Server,
  Smartphone,
  KeyRound,
  FileText,
  Search,
  DownloadCloud,
  HelpCircle,
  ArrowRight,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { AnnouncementBanner } from "@/components/layout/AnnouncementBanner";
import { SITE_CONFIG } from "@/lib/site-config";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Close mobile drawer and dropdowns on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Top Announcement Banner (Auto-expires based on dates) */}
      <AnnouncementBanner />

      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md">
        <div
          ref={navRef}
          className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
          >
            <Image
              src="/brand/nacencomm-logo.webp"
              alt="Nacencomm CA2 Logo"
              width={185}
              height={40}
              priority
              unoptimized
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation (Mega Menu theo việc cần làm) */}
          <nav
            aria-label="Thanh điều hướng chính"
            className="hidden lg:flex items-center gap-2 xl:gap-4 text-sm font-semibold text-foreground"
          >
            {/* 1. Mega Menu: Giải pháp */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("solutions")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "solutions" ? null : "solutions")
                }
                aria-haspopup="true"
                aria-expanded={activeDropdown === "solutions"}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg hover:text-primary transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                  activeDropdown === "solutions" ? "text-primary bg-surface" : ""
                }`}
              >
                <span>Giải pháp</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                    activeDropdown === "solutions" ? "rotate-180 text-primary" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Mega Dropdown: Giải pháp */}
              {activeDropdown === "solutions" && (
                <div
                  role="menu"
                  aria-label="Danh mục giải pháp theo đối tượng"
                  className="absolute top-full left-0 w-[580px] p-5 bg-card rounded-2xl border border-border shadow-xl grid grid-cols-12 gap-5 animate-in fade-in-50 zoom-in-95 duration-150"
                >
                  <div className="col-span-8 space-y-2">
                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-2 pb-1 border-b border-border/60">
                      Theo nghiệp vụ & Đối tượng
                    </div>
                    <Link
                      href="/solution/ke-toan-tai-chinh"
                      onClick={() => setActiveDropdown(null)}
                      role="menuitem"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-surface transition-colors group"
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                        <Building2 className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                          Kế toán & Tài chính
                        </div>
                        <div className="text-xs text-muted-foreground leading-snug">
                          Kê khai Thuế, Hải quan, BHXH và phát hành hóa đơn
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/solution/lanh-dao-dieu-hanh"
                      onClick={() => setActiveDropdown(null)}
                      role="menuitem"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-surface transition-colors group"
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                          Lãnh đạo & Điều hành
                        </div>
                        <div className="text-xs text-muted-foreground leading-snug">
                          Ký duyệt văn bản di động mọi lúc mọi nơi
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/solution/doanh-nghiep-sme"
                      onClick={() => setActiveDropdown(null)}
                      role="menuitem"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-surface transition-colors group"
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                        <Users className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                          Doanh nghiệp vừa & nhỏ (SME)
                        </div>
                        <div className="text-xs text-muted-foreground leading-snug">
                          Gói cước linh hoạt, cắm vào máy tính là ký được ngay
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/solution/tich-hop-he-thong"
                      onClick={() => setActiveDropdown(null)}
                      role="menuitem"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-surface transition-colors group"
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                        <Server className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                          Tích hợp hệ thống & Ngân hàng
                        </div>
                        <div className="text-xs text-muted-foreground leading-snug">
                          Ký tự động hàng loạt qua API HSM tốc độ cao
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* Right Promotion Card */}
                  <div className="col-span-4 rounded-xl bg-surface p-4 border border-border/80 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="text-[11px] font-bold text-primary uppercase tracking-wider">
                        Trợ lý giải pháp
                      </div>
                      <div className="text-xs font-semibold text-foreground leading-snug">
                        Chưa rõ gói nào phù hợp với đơn vị của bạn?
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        Nhận tư vấn phương án kỹ thuật và báo giá riêng theo quy mô.
                      </div>
                    </div>
                    <Link
                      href="/solution"
                      onClick={() => setActiveDropdown(null)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover"
                    >
                      <span>Xem tất cả giải pháp</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Mega Menu: Sản phẩm */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("products")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "products" ? null : "products")
                }
                aria-haspopup="true"
                aria-expanded={activeDropdown === "products"}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg hover:text-primary transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                  activeDropdown === "products" ? "text-primary bg-surface" : ""
                }`}
              >
                <span>Sản phẩm</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                    activeDropdown === "products" ? "rotate-180 text-primary" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Mega Dropdown: Sản phẩm */}
              {activeDropdown === "products" && (
                <div
                  role="menu"
                  aria-label="Danh mục sản phẩm chứng thực số"
                  className="absolute top-full left-0 w-[580px] p-5 bg-card rounded-2xl border border-border shadow-xl grid grid-cols-12 gap-5 animate-in fade-in-50 zoom-in-95 duration-150"
                >
                  <div className="col-span-8 space-y-2">
                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-2 pb-1 border-b border-border/60">
                      Công nghệ chứng thực số CA2
                    </div>

                    <Link
                      href="/product/chu-ky-so-tu-xa"
                      onClick={() => setActiveDropdown(null)}
                      role="menuitem"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-surface transition-colors group"
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                        <Smartphone className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                          Ký số từ xa (Remote Signing)
                        </div>
                        <div className="text-xs text-muted-foreground leading-snug">
                          Ký trên smartphone, không cần cắm USB Token
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/product/chu-ky-so-usb-token"
                      onClick={() => setActiveDropdown(null)}
                      role="menuitem"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-surface transition-colors group"
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                        <KeyRound className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                          Chữ ký số USB Token Doanh nghiệp
                        </div>
                        <div className="text-xs text-muted-foreground leading-snug">
                          Khóa phần cứng an toàn cho kế toán và khai thuế
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/product/chu-ky-so-hsm-1"
                      onClick={() => setActiveDropdown(null)}
                      role="menuitem"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-surface transition-colors group"
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                        <Server className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                          Chữ ký số Server HSM Tốc độ cao
                        </div>
                        <div className="text-xs text-muted-foreground leading-snug">
                          Khối bảo mật phần cứng chuyên dụng ngân hàng
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/product/hoa-don-dien-tu"
                      onClick={() => setActiveDropdown(null)}
                      role="menuitem"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-surface transition-colors group"
                    >
                      <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors">
                        <FileText className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-bold text-foreground group-hover:text-primary transition-colors">
                          Hóa đơn điện tử CA2 Smart Invoice
                        </div>
                        <div className="text-xs text-muted-foreground leading-snug">
                          Chuẩn Thông tư 78 kết nối Tổng cục Thuế
                        </div>
                      </div>
                    </Link>
                  </div>

                  {/* Right Promotion Card */}
                  <div className="col-span-4 rounded-xl bg-surface p-4 border border-border/80 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-1 text-[10px] font-bold text-primary bg-primary-50 px-2 py-0.5 rounded border border-primary/20">
                        <ShieldCheck className="h-3 w-3" />
                        <span>Giấy phép số 414/GP‑BTTTT</span>
                      </div>
                      <div className="text-xs font-semibold text-foreground leading-snug">
                        Dịch vụ chứng thực chữ ký số công cộng được Bộ TT&TT cấp phép
                      </div>
                    </div>
                    <Link
                      href="/quote"
                      onClick={() => setActiveDropdown(null)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-hover"
                    >
                      <span>Xem bảng giá & Báo giá</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Link: So sánh */}
            <Link
              href="/#compare-section"
              className="px-3 py-2 rounded-lg hover:text-primary hover:bg-surface transition-colors"
            >
              So sánh
            </Link>

            {/* 4. Dropdown: Kiến thức */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("knowledge")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "knowledge" ? null : "knowledge")
                }
                aria-haspopup="true"
                aria-expanded={activeDropdown === "knowledge"}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg hover:text-primary transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                  activeDropdown === "knowledge" ? "text-primary bg-surface" : ""
                }`}
              >
                <span>Kiến thức</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                    activeDropdown === "knowledge" ? "rotate-180 text-primary" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {activeDropdown === "knowledge" && (
                <div
                  role="menu"
                  aria-label="Cẩm nang và tin tức pháp lý"
                  className="absolute top-full left-0 w-80 p-3 bg-card rounded-2xl border border-border shadow-xl space-y-1 animate-in fade-in-50 zoom-in-95 duration-150"
                >
                  <Link
                    href="/news-list"
                    onClick={() => setActiveDropdown(null)}
                    role="menuitem"
                    className="block p-2.5 rounded-xl hover:bg-surface transition-colors"
                  >
                    <div className="font-bold text-foreground text-xs">
                      Tất cả tin tức & Pháp lý
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Cập nhật quy định mới về giao dịch điện tử
                    </div>
                  </Link>

                  <Link
                    href="/news/huong-dan-tich-hop-remote-signing-noi-bo"
                    onClick={() => setActiveDropdown(null)}
                    role="menuitem"
                    className="block p-2.5 rounded-xl hover:bg-surface transition-colors"
                  >
                    <div className="font-bold text-foreground text-xs">
                      Tích hợp Remote Signing nội bộ
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Hướng dẫn kỹ thuật kết nối phần mềm
                    </div>
                  </Link>

                  <Link
                    href="/news/diem-moi-quy-dinh-truyen-nhan-hoa-don-2026"
                    onClick={() => setActiveDropdown(null)}
                    role="menuitem"
                    className="block p-2.5 rounded-xl hover:bg-surface transition-colors"
                  >
                    <div className="font-bold text-foreground text-xs">
                      Điểm mới truyền nhận hóa đơn 2026
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Quy chuẩn hóa đơn theo Tổng cục Thuế
                    </div>
                  </Link>

                  <Link
                    href="/news/chu-dong-bao-ve-thiet-bi-an-ninh-so"
                    onClick={() => setActiveDropdown(null)}
                    role="menuitem"
                    className="block p-2.5 rounded-xl hover:bg-surface transition-colors"
                  >
                    <div className="font-bold text-foreground text-xs">
                      Bảo vệ thiết bị an ninh số
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Khuyến nghị an toàn bảo quản khóa bí mật
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* 5. Mega Menu: Hỗ trợ tra cứu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("support")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "support" ? null : "support")
                }
                aria-haspopup="true"
                aria-expanded={activeDropdown === "support"}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg hover:text-primary transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                  activeDropdown === "support" ? "text-primary bg-surface" : ""
                }`}
              >
                <span>Hỗ trợ tra cứu</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                    activeDropdown === "support" ? "rotate-180 text-primary" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {activeDropdown === "support" && (
                <div
                  role="menu"
                  aria-label="Cổng hỗ trợ khách hàng và tra cứu"
                  className="absolute top-full right-0 w-[480px] p-4 bg-card rounded-2xl border border-border shadow-xl grid grid-cols-2 gap-3 animate-in fade-in-50 zoom-in-95 duration-150"
                >
                  <Link
                    href="/support#lookup"
                    onClick={() => setActiveDropdown(null)}
                    role="menuitem"
                    className="p-3 rounded-xl hover:bg-surface border border-transparent hover:border-border transition-colors group"
                  >
                    <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center mb-2 group-hover:bg-primary group-hover:text-white transition-colors">
                      <Search className="h-4 w-4" />
                    </div>
                    <div className="font-bold text-xs text-foreground group-hover:text-primary transition-colors">
                      Tra cứu chứng thư số
                    </div>
                    <div className="text-[11px] text-muted-foreground leading-snug mt-1">
                      Kiểm tra thời hạn và trạng thái chứng thư CA2
                    </div>
                  </Link>

                  <Link
                    href="/support#driver"
                    onClick={() => setActiveDropdown(null)}
                    role="menuitem"
                    className="p-3 rounded-xl hover:bg-surface border border-transparent hover:border-border transition-colors group"
                  >
                    <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center mb-2 group-hover:bg-primary group-hover:text-white transition-colors">
                      <DownloadCloud className="h-4 w-4" />
                    </div>
                    <div className="font-bold text-xs text-foreground group-hover:text-primary transition-colors">
                      Cài đặt & Hướng dẫn
                    </div>
                    <div className="text-[11px] text-muted-foreground leading-snug mt-1">
                      Tải driver PKI và hướng dẫn cài đặt thiết bị
                    </div>
                  </Link>

                  <Link
                    href="/support/documents"
                    onClick={() => setActiveDropdown(null)}
                    role="menuitem"
                    className="p-3 rounded-xl hover:bg-surface border border-transparent hover:border-border transition-colors group"
                  >
                    <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center mb-2 group-hover:bg-primary group-hover:text-white transition-colors">
                      <FileCheck className="h-4 w-4" />
                    </div>
                    <div className="font-bold text-xs text-foreground group-hover:text-primary transition-colors">
                      Thư viện tài liệu
                    </div>
                    <div className="text-[11px] text-muted-foreground leading-snug mt-1">
                      Biểu mẫu đăng ký và văn bản pháp lý chính thức
                    </div>
                  </Link>

                  <Link
                    href="/support#contact"
                    onClick={() => setActiveDropdown(null)}
                    role="menuitem"
                    className="p-3 rounded-xl hover:bg-surface border border-transparent hover:border-border transition-colors group"
                  >
                    <div className="h-8 w-8 rounded-lg bg-primary-50 text-primary flex items-center justify-center mb-2 group-hover:bg-primary group-hover:text-white transition-colors">
                      <HelpCircle className="h-4 w-4" />
                    </div>
                    <div className="font-bold text-xs text-foreground group-hover:text-primary transition-colors">
                      Tổng đài kỹ thuật
                    </div>
                    <div className="text-[11px] text-muted-foreground leading-snug mt-1">
                      Hỗ trợ từ xa qua hotline 1900 54 54 07
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0 whitespace-nowrap">
            <a
              href={SITE_CONFIG.hotlineTel}
              className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-primary transition-colors"
              aria-label={`Gọi hotline ${SITE_CONFIG.hotline}`}
            >
              <PhoneCall className="h-3.5 w-3.5 text-primary" />
              <span>{SITE_CONFIG.hotline}</span>
            </a>
            <Link
              href="/quote"
              className={buttonVariants({
                variant: "outline",
                size: "sm",
                className: "font-semibold border-border hover:bg-surface text-foreground",
              })}
            >
              Yêu cầu báo giá
            </Link>
            <Link
              href="/#compare-section"
              className={buttonVariants({
                size: "sm",
                className: "font-bold bg-primary hover:bg-primary-hover text-white shadow-xs",
              })}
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
            className="lg:hidden p-2 rounded-lg hover:bg-surface focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Grouped Drawer Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu điều hướng di động"
            className="lg:hidden max-h-[calc(100vh-4.5rem)] overflow-y-auto border-b border-border bg-background px-4 pt-4 pb-8 space-y-6 shadow-2xl animate-in slide-in-from-top-2 duration-200"
          >
            {/* Nhóm 1: Giải pháp số theo đối tượng */}
            <div className="space-y-2">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-bold text-primary uppercase tracking-wider">
                  Giải pháp số
                </span>
                <Link
                  href="/solution"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[11px] font-semibold text-primary hover:underline"
                >
                  Xem tất cả
                </Link>
              </div>
              <div className="space-y-1">
                <Link
                  href="/solution/ke-toan-tai-chinh"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <Building2 className="h-4 w-4 text-primary" />
                  <span>Kế toán & Tài chính</span>
                </Link>
                <Link
                  href="/solution/lanh-dao-dieu-hanh"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <Briefcase className="h-4 w-4 text-primary" />
                  <span>Lãnh đạo & Điều hành</span>
                </Link>
                <Link
                  href="/solution/doanh-nghiep-sme"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <Users className="h-4 w-4 text-primary" />
                  <span>Doanh nghiệp vừa & nhỏ (SME)</span>
                </Link>
                <Link
                  href="/solution/tich-hop-he-thong"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <Server className="h-4 w-4 text-primary" />
                  <span>Tích hợp hệ thống & Ngân hàng</span>
                </Link>
              </div>
            </div>

            {/* Nhóm 2: Sản phẩm & Công nghệ */}
            <div className="space-y-2 pt-2 border-t border-border">
              <div className="text-xs font-bold text-primary uppercase tracking-wider px-2">
                Sản phẩm & Công nghệ
              </div>
              <div className="space-y-1">
                <Link
                  href="/product/chu-ky-so-tu-xa"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <Smartphone className="h-4 w-4 text-primary" />
                  <span>Chữ ký số từ xa (Remote Signing)</span>
                </Link>
                <Link
                  href="/product/chu-ky-so-usb-token"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <KeyRound className="h-4 w-4 text-primary" />
                  <span>Chữ ký số USB Token</span>
                </Link>
                <Link
                  href="/product/chu-ky-so-hsm-1"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <Server className="h-4 w-4 text-primary" />
                  <span>Chữ ký số Server HSM</span>
                </Link>
                <Link
                  href="/product/hoa-don-dien-tu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <FileText className="h-4 w-4 text-primary" />
                  <span>Hóa đơn điện tử CA2</span>
                </Link>
              </div>
            </div>

            {/* Nhóm 3: Hỗ trợ tra cứu & Tài liệu */}
            <div className="space-y-2 pt-2 border-t border-border">
              <div className="text-xs font-bold text-primary uppercase tracking-wider px-2">
                Hỗ trợ tra cứu & Tài liệu
              </div>
              <div className="space-y-1">
                <Link
                  href="/support#lookup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <Search className="h-4 w-4 text-primary" />
                  <span>Tra cứu chứng thư số công cộng</span>
                </Link>
                <Link
                  href="/support#driver"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <DownloadCloud className="h-4 w-4 text-primary" />
                  <span>Tải driver & Hướng dẫn kỹ thuật</span>
                </Link>
                <Link
                  href="/support/documents"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <FileCheck className="h-4 w-4 text-primary" />
                  <span>Thư viện tài liệu & Biểu mẫu</span>
                </Link>
              </div>
            </div>

            {/* Nhóm 4: So sánh & Kiến thức */}
            <div className="space-y-2 pt-2 border-t border-border">
              <div className="text-xs font-bold text-primary uppercase tracking-wider px-2">
                So sánh & Kiến thức
              </div>
              <div className="space-y-1">
                <Link
                  href="/#compare-section"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <span>Bảng so sánh công nghệ chữ ký số</span>
                </Link>
                <Link
                  href="/news-list"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface text-xs font-semibold text-foreground"
                >
                  <span>Cẩm nang pháp lý & Tin tức</span>
                </Link>
              </div>
            </div>

            {/* Chân Mobile Drawer: Nút hành động */}
            <div className="pt-4 border-t border-border flex flex-col gap-2.5">
              <a
                href={SITE_CONFIG.hotlineTel}
                className="flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-primary bg-primary-50 rounded-lg border border-primary/20"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Tổng đài 24/7: {SITE_CONFIG.hotline}</span>
              </a>
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/quote"
                  onClick={() => setMobileMenuOpen(false)}
                  className={buttonVariants({
                    variant: "outline",
                    className: "w-full text-xs font-bold justify-center border-border text-foreground",
                  })}
                >
                  Báo giá
                </Link>
                <Link
                  href="/quote?mode=tu-van"
                  onClick={() => setMobileMenuOpen(false)}
                  className={buttonVariants({
                    className: "w-full bg-primary hover:bg-primary-hover text-white text-xs font-bold justify-center shadow-xs",
                  })}
                >
                  Nhận tư vấn
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
