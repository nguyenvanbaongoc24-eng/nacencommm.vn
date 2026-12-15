"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Shield, Phone, Mail, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { COMPANY_INFO, ACTIVE_SOCIAL_LINKS } from "@/lib/company";

export function Footer() {
  const pathname = usePathname();

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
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

  return (
    <footer className="closing bg-navy text-navy-muted border-t border-navy/40">
      <div
        data-layout-container="true"
        className="wrap mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info (SSOT from lib/company.ts) */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              onClick={handleLogoClick}
              aria-label="Nacencomm – về trang chủ"
              className="inline-flex items-center rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
            >
              <BrandLogo variant="dark" height={34} />
            </Link>

            <div className="text-xs font-bold text-white uppercase tracking-wider">
              {COMPANY_INFO.legalName}
            </div>

            <div className="space-y-2.5 text-xs text-navy-muted/90 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary-300 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">{COMPANY_INFO.addresses.registered.label}:</strong>{" "}
                  <span>{COMPANY_INFO.addresses.registered.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary-300 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">{COMPANY_INFO.addresses.headquarters.label}:</strong>{" "}
                  <span>{COMPANY_INFO.addresses.headquarters.address}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary-300 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">{COMPANY_INFO.addresses.hcmBranch.label}:</strong>{" "}
                  <span>{COMPANY_INFO.addresses.hcmBranch.address}</span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-primary-300 shrink-0" />
                <span>
                  <strong className="text-white">Tổng đài 24/7:</strong>{" "}
                  <a
                    href={COMPANY_INFO.hotline.href}
                    className="hover:text-white underline-offset-2 hover:underline font-mono font-semibold"
                  >
                    {COMPANY_INFO.hotline.display}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-primary-300 shrink-0" />
                <span>
                  <strong className="text-white">Email:</strong>{" "}
                  <a
                    href={COMPANY_INFO.email.href}
                    className="hover:text-white underline-offset-2 hover:underline"
                  >
                    {COMPANY_INFO.email.support}
                  </a>
                </span>
              </div>
            </div>

            {/* Social Media Channels (>=44px touch targets) */}
            <div className="pt-2 space-y-2">
              <div className="text-xs font-semibold text-white/80">Kết nối với Nacencomm CA2</div>
              <div className="flex items-center gap-2.5">
                {ACTIVE_SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    title={social.name}
                    className="h-11 w-11 min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center transition-all hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
                  >
                    <Image
                      src={social.icon}
                      alt={social.name}
                      width={24}
                      height={24}
                      className="h-6 w-6 object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Solution Links */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-white uppercase tracking-wider">
              Giải pháp số
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/product/chu-ky-so-tu-xa" className="hover:text-white transition-colors">
                  Chữ ký số từ xa
                </Link>
              </li>
              <li>
                <Link
                  href="/product/chu-ky-so-usb-token"
                  className="hover:text-white transition-colors"
                >
                  CKS USB Token CA2
                </Link>
              </li>
              <li>
                <Link
                  href="/product/chu-ky-so-hsm-1"
                  className="hover:text-white transition-colors"
                >
                  Chữ ký số Server HSM
                </Link>
              </li>
              <li>
                <Link
                  href="/product/hoa-don-dien-tu"
                  className="hover:text-white transition-colors"
                >
                  Hóa đơn điện tử CA2
                </Link>
              </li>
              <li>
                <Link
                  href="/product/dich-vu-dau-thoi-gian"
                  className="hover:text-white transition-colors"
                >
                  Dấu thời gian TSA
                </Link>
              </li>
              <li>
                <Link
                  href="/bang-gia"
                  className="hover:text-white transition-colors font-medium text-white"
                >
                  Bảng giá dịch vụ
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Support Links */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-white uppercase tracking-wider">
              Hỗ trợ & Tra cứu
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/support" className="hover:text-white transition-colors">
                  Tra cứu chứng thư số
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition-colors">
                  Tải driver CA2 Token
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-white transition-colors">
                  Phần mềm Ký số từ xa
                </Link>
              </li>
              <li>
                <Link
                  href="/support?tab=agents-list"
                  className="hover:text-white transition-colors"
                >
                  Danh sách đại lý ủy quyền
                </Link>
              </li>
              <li>
                <Link href="/introduce" className="hover:text-white transition-colors">
                  Hồ sơ năng lực CA2
                </Link>
              </li>
            </ul>
          </div>

          {/* Compliance & Legal */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-white uppercase tracking-wider">
              Pháp lý & An ninh
            </div>
            <div className="space-y-2 text-xs text-navy-muted/80 leading-relaxed">
              <p>{COMPANY_INFO.license.fullText}</p>
              <p>
                Tuân thủ Nghị định 130/2018/NĐ-CP, Thông tư 16/2019/TT-BTTTT và tiêu chuẩn an toàn EU eIDAS.
              </p>
            </div>
            <div className="pt-2 flex items-center gap-2 text-xs text-primary-300 font-medium">
              <Shield className="h-4 w-4 shrink-0" />
              <span>Tổ chức chứng thực CKS công cộng CA2</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-navy-muted/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-muted/80">
          <p>{COMPANY_INFO.copyright}</p>
          <div className="flex gap-6">
            <Link href="/introduce" className="hover:text-white transition-colors">
              Về chúng tôi
            </Link>
            <Link href="/policy" className="hover:text-white transition-colors">
              Chính sách & Pháp lý
            </Link>
            <Link href="/news-list" className="hover:text-white transition-colors">
              Tin tức thị trường
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
