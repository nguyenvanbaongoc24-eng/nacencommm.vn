"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calculator,
  Briefcase,
  Building2,
  Server,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  KeyRound,
  FileCheck,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

interface RoleSolution {
  id: string;
  name: string;
  badge: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  personImage: string;
  personAlt: string;
  floatingBadge: string;
  recommendedProducts: {
    name: string;
    type: string;
    href: string;
    icon: React.ReactNode;
  }[];
  keyBenefits: string[];
  ctaText: string;
  ctaHref: string;
}

const ROLES: RoleSolution[] = [
  {
    id: "accountant",
    name: "Kế toán & Tài chính",
    badge: "Kê khai & Hóa đơn điện tử",
    title: "Kê khai thuế, BHXH và xuất hóa đơn không gián đoạn",
    description:
      "Tối ưu hóa công việc hàng ngày của phòng kế toán với thiết bị USB Token phần cứng PKI và hóa đơn điện tử chuẩn Thông tư 78. Cắm vào máy tính là ký nộp báo cáo tức thì, an toàn và hợp pháp.",
    icon: <Calculator className="h-5 w-5" />,
    personImage: "/images/people/person-accountant-laptop.webp",
    personAlt: "Kế toán viên doanh nghiệp sử dụng CA2",
    floatingBadge: "Kê khai Thuế & BHXH",
    recommendedProducts: [
      {
        name: "Chữ ký số USB Token CA2",
        type: "Khóa bảo mật PKI vật lý",
        href: "/product/chu-ky-so-usb-token",
        icon: <KeyRound className="h-4 w-4 text-primary" />,
      },
      {
        name: "Hóa đơn điện tử & Dấu TSA",
        type: "Chuẩn Tổng cục Thuế",
        href: "/product/hoa-don-dien-tu",
        icon: <FileCheck className="h-4 w-4 text-primary" />,
      },
    ],
    keyBenefits: [
      "Tương thích 100% cổng Thuế điện tử (thuedientu.gdt.gov.vn), Hải quan và BHXH",
      "Khóa riêng mã hóa trong chip an toàn, chống sao chép và chống trích xuất",
      "Hỗ trợ kỹ thuật từ xa 24/7 khi gặp sự cố cài đặt driver hay lỗi kết nối mạng",
    ],
    ctaText: "Xem gói USB Token cho Kế toán",
    ctaHref: "/product/chu-ky-so-usb-token",
  },
  {
    id: "executive",
    name: "Lãnh đạo & Quản trị",
    badge: "Phê duyệt di động",
    title: "Phê duyệt văn bản và hợp đồng mọi lúc, không cần USB",
    description:
      "Giải phóng ban giám đốc và cấp quản lý khỏi bàn làm việc với giải pháp ký số từ xa (Remote Signing). Ký số hợp đồng kinh tế và tờ trình nội bộ ngay trên điện thoại di động với bảo mật Face ID chuẩn châu Âu.",
    icon: <Briefcase className="h-5 w-5" />,
    personImage: "/images/people/person-leader-phone.webp",
    personAlt: "Lãnh đạo phê duyệt văn bản số",
    floatingBadge: "Phê duyệt Face ID",
    recommendedProducts: [
      {
        name: "Chữ ký số từ xa (Remote Signing)",
        type: "Ký qua Cloud HSM trên Mobile",
        href: "/product/chu-ky-so-tu-xa",
        icon: <Smartphone className="h-4 w-4 text-primary" />,
      },
      {
        name: "Hợp đồng điện tử eContract",
        type: "Ký kết đa bên không giấy tờ",
        href: "/solution/doanh-nghiep-sme",
        icon: <FileCheck className="h-4 w-4 text-primary" />,
      },
    ],
    keyBenefits: [
      "Ký duyệt văn bản mọi nơi trên smartphone hoặc tablet mà không cần cắm USB",
      "Xác thực sinh trắc học Face ID / Vân tay chuẩn Thông tư 16/2019/TT-BTTTT",
      "Theo dõi lịch sử và tiến độ ký kết hợp đồng theo thời gian thực",
    ],
    ctaText: "Khám phá Remote Signing cho Lãnh đạo",
    ctaHref: "/product/chu-ky-so-tu-xa",
  },
  {
    id: "enterprise",
    name: "Hệ thống lớn & Tập đoàn",
    badge: "Hạ tầng ký số tập trung",
    title: "Ký số tự động số lượng lớn giao dịch với máy chủ HSM",
    description:
      "Hạ tầng chuyên dụng cho ngân hàng, fintech, sàn thương mại điện tử và tập đoàn bán lẻ. Xử lý ký số hàng loạt hóa đơn, sao kê và hợp đồng tín dụng qua API với độ trễ thấp và an toàn cấp độ cao nhất.",
    icon: <Server className="h-5 w-5" />,
    personImage: "/images/people/person-enterprise-cto.webp",
    personAlt: "Chuyên gia công nghệ tư vấn kiến trúc ký số tập trung HSM",
    floatingBadge: "Phần cứng HSM chuyên dụng",
    recommendedProducts: [
      {
        name: "Máy chủ ký số HSM Server",
        type: "Phần cứng bảo mật chuyên dụng",
        href: "/product/chu-ky-so-hsm-1",
        icon: <Server className="h-4 w-4 text-primary" />,
      },
      {
        name: "Dịch vụ Dấu thời gian TSA",
        type: "Chuẩn thời gian RFC 3161",
        href: "/product/hoa-don-dien-tu",
        icon: <ShieldCheck className="h-4 w-4 text-primary" />,
      },
    ],
    keyBenefits: [
      "Công suất xử lý số lượng lớn chứng từ/giây qua RESTful API tốc độ cao",
      "Mô-đun bảo mật phần cứng chuyên dụng đạt chứng chỉ quốc tế bảo mật phần cứng PKI",
      "Dấu thời gian TSA RFC 3161 đảm bảo tính bất biến và chống chối bỏ thời điểm",
    ],
    ctaText: "Nhận tư vấn kiến trúc HSM Server",
    ctaHref: "#consult-form",
  },
  {
    id: "sme",
    name: "Doanh nghiệp vừa & nhỏ (SME)",
    badge: "Trọn bộ khởi tạo",
    title: "Khởi tạo nhanh chóng, tối ưu ngân sách cho doanh nghiệp mới",
    description:
      "Gói giải pháp toàn diện thiết kế riêng cho các công ty mới thành lập và doanh nghiệp SME: Tích hợp đầy đủ chữ ký số khai thuế ban đầu và hóa đơn điện tử khởi tạo, kích hoạt nhanh trong ngày.",
    icon: <Building2 className="h-5 w-5" />,
    personImage: "/images/people/team-three-people.webp",
    personAlt: "Đội ngũ chuyên nghiệp đại diện doanh nghiệp SME",
    floatingBadge: "Kích hoạt 15 phút",
    recommendedProducts: [
      {
        name: "Gói tích hợp CKS + Hóa đơn điện tử",
        type: "Combo tiết kiệm cho SME",
        href: "/quote",
        icon: <KeyRound className="h-4 w-4 text-primary" />,
      },
      {
        name: "Chứng thư số cá nhân trong tổ chức",
        type: "Phân quyền ký duyệt nội bộ",
        href: "/product/chu-ky-so-tu-xa",
        icon: <Smartphone className="h-4 w-4 text-primary" />,
      },
    ],
    keyBenefits: [
      "Tiết kiệm đến 80% chi phí chuyển phát văn bản và lưu trữ chứng từ giấy",
      "Quy trình cấp phát hồ sơ số nhanh chóng, hoàn tất thủ tục trong 15 phút",
      "Đội ngũ kỹ thuật viên hỗ trợ tận nơi hoặc qua UltraView/AnyDesk ngay khi cần",
    ],
    ctaText: "Xem bảng giá ưu đãi cho SME",
    ctaHref: "#pricing-section",
  },
];

export function SolutionGroups({ data }: { data?: { title?: string; subtitle?: string } }) {
  const [selectedRole, setSelectedRole] = useState<string>("accountant");
  const activeRole = ROLES.find((r) => r.id === selectedRole) || ROLES[0];
  const sectionTitle = data?.title ? "Lựa chọn giải pháp phù hợp với vị trí của bạn" : "Lựa chọn giải pháp phù hợp với vị trí của bạn";
  const sectionSubtitle = data?.subtitle || "Mỗi vị trí trong doanh nghiệp có nhu cầu ký số và kiểm soát khác nhau. Hãy chọn vai trò của bạn để khám phá giải pháp tối ưu.";

  return (
    <section id="solutions" className="snap-section section py-14 sm:py-18 lg:py-20 bg-surface flex flex-col justify-center">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="solutions-roles">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            Giải pháp chuyên biệt theo vai trò
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
            {sectionTitle}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {sectionSubtitle}
          </p>
        </div>

        {/* Role Selector Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 4 Role Switcher Buttons */}
          <div className="lg:col-span-5 flex flex-col gap-3" role="tablist" aria-label="Bộ chọn vai trò doanh nghiệp">
            {ROLES.map((role) => {
              const isSelected = role.id === selectedRole;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedRole(role.id)}
                  className={`text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-primary ${
                    isSelected
                      ? "border-primary bg-white shadow-md shadow-primary/5 ring-1 ring-primary"
                      : "border-border bg-white/70 hover:bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`h-11 w-11 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-primary text-white"
                          : "bg-surface text-navy"
                      }`}
                    >
                      {role.icon}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-primary uppercase tracking-wide">
                        {role.badge}
                      </div>
                      <div className="text-base font-bold text-foreground">
                        {role.name}
                      </div>
                    </div>
                  </div>

                  <div className={`h-2 w-2 rounded-full transition-colors ${isSelected ? "bg-primary" : "bg-transparent"}`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Tailored Solution Panel */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm animate-tab-pane">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                {/* Content */}
                <div className="md:col-span-7 space-y-6">
                  {/* Badge & Title */}
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
                      <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                      <span>Dành riêng cho {activeRole.name}</span>
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-snug">
                      {activeRole.title}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed pt-1">
                      {activeRole.description}
                    </p>
                  </div>

                  {/* Recommended Products */}
                  <div className="pt-4 border-t border-border/80">
                    <div className="text-xs font-bold text-muted-foreground mb-3">
                      Sản phẩm khuyên dùng
                    </div>
                    <div className="grid grid-cols-1 gap-2.5">
                      {activeRole.recommendedProducts.map((prod, idx) => (
                        <Link
                          key={idx}
                          href={prod.href}
                          className="group p-3 rounded-xl border border-border bg-surface/50 hover:bg-surface hover:border-primary/40 transition-all flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="h-8 w-8 rounded-lg bg-white border border-border/70 flex items-center justify-center shrink-0">
                              {prod.icon}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                                {prod.name}
                              </div>
                              <div className="text-[11px] text-muted-foreground">
                                {prod.type}
                              </div>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Key Highlights / Benefits */}
                  <div className="pt-4 border-t border-border/80">
                    <div className="text-xs font-bold text-muted-foreground mb-3">
                      Ưu thế nghiệp vụ nổi bật
                    </div>
                    <ul className="space-y-2">
                      {activeRole.keyBenefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground">
                          <CheckCircle2 className="h-4 w-4 text-accent-green shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <div className="pt-2">
                    <a
                      href={activeRole.ctaHref}
                      className={buttonVariants({
                        size: "lg",
                        className:
                          "bg-primary hover:bg-primary-hover text-white text-sm font-semibold px-6 py-3 rounded-lg inline-flex items-center transition-all shadow-sm w-full sm:w-auto justify-center",
                      })}
                    >
                      <span>{activeRole.ctaText}</span>
                    </a>
                  </div>
                </div>

                {/* Person Visual */}
                <div className="md:col-span-5 flex flex-col items-center justify-center pt-4 md:pt-0">
                  <div className="relative w-full max-w-[240px] aspect-[4/5] mx-auto">
                    <Image
                      src={activeRole.personImage}
                      alt={activeRole.personAlt}
                      fill
                      className="object-contain object-bottom drop-shadow-lg"
                      sizes="(max-width: 768px) 200px, 240px"
                    />
                    <div className="absolute top-2 -left-2 bg-white/95 backdrop-blur-sm rounded-lg shadow-md border border-slate-100 px-2.5 py-1.5 text-[11px] font-bold text-primary flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-accent-cyan" />
                      <span>{activeRole.floatingBadge}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
