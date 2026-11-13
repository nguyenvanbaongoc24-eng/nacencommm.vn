import Link from "next/link";
import Image from "next/image";
import { Shield, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="closing bg-navy text-navy-muted border-t border-navy/40">
      <div className="wrap mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info */}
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
            <p className="text-sm leading-relaxed text-navy-muted/90">
              Công ty Cổ phần Công nghệ Thẻ Nacencomm là một trong những đơn vị tiên phong được Bộ Thông tin và Truyền thông cấp phép cung cấp dịch vụ chứng thực chữ ký số công cộng CA2 tại Việt Nam.
            </p>
            <div className="space-y-2 text-xs text-navy-muted/80">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary-300 shrink-0 mt-0.5" />
                <span>Trụ sở: Tầng 5, Tòa nhà Báo Sinh Viên, Đường Phạm Văn Bạch, P. Yên Hòa, Q. Cầu Giấy, Hà Nội</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary-300 shrink-0" />
                <span>Tổng đài hỗ trợ 24/7: 1900 54 54 07</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary-300 shrink-0" />
                <span>Email: contact@nacencomm.vn</span>
              </div>
            </div>
          </div>

          {/* Solution Links */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-white uppercase tracking-wider">Giải pháp số</div>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/product/chu-ky-so-tu-xa" className="hover:text-white transition-colors">
                  Chữ ký số từ xa
                </Link>
              </li>
              <li>
                <Link href="/product/chu-ky-so-usb-token" className="hover:text-white transition-colors">
                  CKS USB Token CA2
                </Link>
              </li>
              <li>
                <Link href="/product/chu-ky-so-hsm-1" className="hover:text-white transition-colors">
                  Chữ ký số Server HSM
                </Link>
              </li>
              <li>
                <Link href="/product/hoa-don-dien-tu" className="hover:text-white transition-colors">
                  Hóa đơn điện tử CA2
                </Link>
              </li>
              <li>
                <Link href="/product/dich-vu-dau-thoi-gian" className="hover:text-white transition-colors">
                  Dấu thời gian TSA
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Support Links */}
          <div className="space-y-3">
            <div className="text-sm font-semibold text-white uppercase tracking-wider">Hỗ trợ & Tra cứu</div>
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
                <Link href="/support?tab=agents-list" className="hover:text-white transition-colors">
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
            <div className="text-sm font-semibold text-white uppercase tracking-wider">Pháp lý & An ninh</div>
            <div className="space-y-2 text-xs text-navy-muted/80 leading-relaxed">
              <p>Giấy phép cung cấp dịch vụ CKS số 414/GP‑BTTTT do Bộ TT&TT cấp.</p>
              <p>Tuân thủ Nghị định 130/2018/NĐ‑CP, Thông tư 16/2019/TT‑BTTTT và tiêu chuẩn an toàn EU pháp luật giao dịch điện tử.</p>
            </div>
            <div className="pt-2 flex items-center gap-2 text-xs text-primary-300 font-medium">
              <Shield className="h-4 w-4" />
              <span>Bảo mật chứng thư 2048-bit RSA</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-navy-muted/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-muted/70">
          <p>© 2026 Công ty Cổ phần Công nghệ Thẻ Nacencomm. Bảo lưu mọi quyền.</p>
          <div className="flex gap-6">
            <Link href="/introduce" className="hover:text-white transition-colors">Về chúng tôi</Link>
            <Link href="/support" className="hover:text-white transition-colors">Chính sách bảo mật</Link>
            <Link href="/news-list" className="hover:text-white transition-colors">Tin tức thị trường</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
