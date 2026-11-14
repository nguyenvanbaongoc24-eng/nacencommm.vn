import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Phone, MapPin, FileText, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-muted border-t border-navy/40 pb-16 sm:pb-0" aria-label="Chân trang">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Cột 1: Thông tin doanh nghiệp & Giấy phép pháp lý đã xác thực */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white inline-block px-3 py-1.5 rounded-lg">
              <Image
                src="/brand/nacencomm-logo.webp"
                alt="Nacencomm CA2 Logo"
                width={150}
                height={32}
                unoptimized
                className="h-8 w-[150px] object-contain"
              />
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-navy-muted/90">
              Công ty Cổ phần Công nghệ Thẻ Nacencomm là một trong những nhà cung cấp dịch vụ chứng thực chữ ký số công cộng CA2 tiên phong tại Việt Nam, hoạt động theo Giấy phép số 414/GP‑BTTTT do Bộ Thông tin và Truyền thông cấp ngày 31/08/2020 (hiệu lực đến 31/08/2030).
            </p>
            <div className="space-y-2.5 text-xs text-navy-muted/80">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Trụ sở Hà Nội:</strong> Tầng 5, Tòa nhà Báo Sinh Viên, Đường Phạm Văn Bạch, P. Yên Hòa, Q. Cầu Giấy, Hà Nội
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary-300 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong>Văn phòng TP.HCM:</strong> Tầng 2, Tòa nhà C&T, 22B Phan Đăng Lưu, P. 6, Q. Bình Thạnh, TP. Hồ Chí Minh
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary-300 shrink-0" aria-hidden="true" />
                <span>
                  <strong>Tổng đài kỹ thuật:</strong>{" "}
                  <a href={SITE_CONFIG.hotlineTel} className="text-white hover:underline">
                    {SITE_CONFIG.hotline}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary-300 shrink-0" aria-hidden="true" />
                <span>
                  <strong>Hỗ trợ trực tuyến:</strong>{" "}
                  <Link href="/quote?mode=tu-van" className="text-white hover:underline">
                    Gửi yêu cầu hỗ trợ &amp; tư vấn
                  </Link>
                </span>
              </div>
            </div>
          </div>

          {/* Cột 2: Giải pháp theo đối tượng */}
          <div className="space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
              Giải pháp số
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/solution/ke-toan-tai-chinh" className="hover:text-white transition-colors">
                  Kế toán & Tài chính
                </Link>
              </li>
              <li>
                <Link href="/solution/lanh-dao-dieu-hanh" className="hover:text-white transition-colors">
                  Lãnh đạo & Điều hành
                </Link>
              </li>
              <li>
                <Link href="/solution/doanh-nghiep-sme" className="hover:text-white transition-colors">
                  Doanh nghiệp vừa & nhỏ (SME)
                </Link>
              </li>
              <li>
                <Link href="/solution/tich-hop-he-thong" className="hover:text-white transition-colors">
                  Tích hợp hệ thống & Ngân hàng
                </Link>
              </li>
              <li>
                <Link href="/solution" className="inline-flex items-center gap-1 text-primary-300 hover:text-white transition-colors pt-1">
                  <span>Tất cả giải pháp</span>
                  <ChevronRight className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 3: Sản phẩm dịch vụ */}
          <div className="space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
              Sản phẩm CA2
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/product/chu-ky-so-tu-xa" className="hover:text-white transition-colors">
                  Ký số từ xa (Remote Signing)
                </Link>
              </li>
              <li>
                <Link href="/product/chu-ky-so-usb-token" className="hover:text-white transition-colors">
                  Chữ ký số USB Token
                </Link>
              </li>
              <li>
                <Link href="/product/chu-ky-so-hsm-1" className="hover:text-white transition-colors">
                  Chữ ký số Server HSM
                </Link>
              </li>
              <li>
                <Link href="/product/hoa-don-dien-tu" className="hover:text-white transition-colors">
                  Hóa đơn điện tử Smart Invoice
                </Link>
              </li>
              <li>
                <Link href="/quote" className="inline-flex items-center gap-1 text-primary-300 hover:text-white transition-colors pt-1">
                  <span>Bảng giá & Báo giá</span>
                  <ChevronRight className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Cột 4: Hỗ trợ, Tài liệu & Pháp lý */}
          <div className="space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
              Hỗ trợ & Pháp lý
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/support#lookup" className="hover:text-white transition-colors">
                  Tra cứu chứng thư số
                </Link>
              </li>
              <li>
                <Link href="/support#driver" className="hover:text-white transition-colors">
                  Tải driver CA2 Token
                </Link>
              </li>
              <li>
                <Link href="/support/documents" className="hover:text-white transition-colors">
                  Thư viện tài liệu & Biểu mẫu
                </Link>
              </li>
              <li>
                <Link href="/news-list" className="hover:text-white transition-colors">
                  Tin tức & Quy định pháp luật
                </Link>
              </li>
              <li>
                <Link href="/policy" className="hover:text-white transition-colors flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-primary-300" />
                  <span>Chính sách bảo vệ DLCN</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Căn cứ pháp lý & Bản quyền chân trang */}
        <div className="mt-12 pt-6 border-t border-navy-muted/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-navy-muted/70">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary-300" aria-hidden="true" />
            <span>
              Giấy phép số 414/GP‑BTTTT • Tuân thủ Nghị định 130/2018/NĐ‑CP & Thông tư 16/2019/TT‑BTTTT
            </span>
          </div>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <Link href="/policy" className="hover:text-white transition-colors">
              Chính sách bảo vệ dữ liệu cá nhân
            </Link>
            <span>•</span>
            <Link href="/support" className="hover:text-white transition-colors">
              Trung tâm hỗ trợ
            </Link>
            <span>•</span>
            <p>© 2026 Nacencomm. Bảo lưu mọi quyền.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
