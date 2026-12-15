"use client";

import { useState } from "react";
import {
  ArrowRight,
  Building2,
  ChevronDown,
  PhoneCall,
  Server,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from "lucide-react";
import { COMPANY_INFO } from "@/lib/company";
import { formatVnd } from "@/data/pricing";

interface PricingSupportSectionsProps {
  includeVat: boolean;
  onSelectQuote: (productSlug: string, note: string) => void;
}

interface ScenarioCard {
  id: string;
  title: string;
  description: string;
  recommendation: string;
  priceDisplay: string;
  productSlug: string;
  icon: "user" | "company" | "mobile" | "server";
}

interface PricingFaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * FAQ chỉ sử dụng thông tin có nguồn từ BÁO_GIÁ_SP_CA2.xlsx và FaqSection.tsx hiện hành.
 */
const PRICING_FAQS: readonly PricingFaqItem[] = [
  {
    id: "pricing-faq-vat",
    question: "Giá niêm yết trên trang đã bao gồm thuế VAT chưa?",
    answer:
      "Quý khách có thể chuyển trực tiếp giữa giá Chưa VAT và Đã gồm VAT bằng nút chuyển ở đầu trang. Theo bảng giá niêm yết: Chữ ký số USB Token và Remote Signing áp dụng thuế VAT 8%; Thuê thiết bị chuyên dụng HSM SE12 LAN áp dụng thuế VAT 10%; các sản phẩm phần mềm CA2 Sign Platform, CA2-eInvoice, Hóa đơn máy tính tiền và CA2-IVM thuộc đối tượng không chịu thuế VAT.",
  },
  {
    id: "pricing-faq-renew",
    question: "Chính sách gia hạn chữ ký số được áp dụng như thế nào?",
    answer:
      "Với USB Token CA2, khách hàng gia hạn sử dụng tiếp thiết bị hiện có nên không mất phí Token (500.000đ) và áp dụng biểu giá gia hạn riêng theo từng kỳ hạn 12, 24 hoặc 36 tháng. Với chữ ký số từ xa CA2 Remote Signing, dịch vụ không thu phí khởi tạo và không tách giá gia hạn riêng — khách hàng gia hạn mua theo gói niêm yết.",
  },
  {
    id: "pricing-faq-time",
    question: "Thời gian thẩm định và kích hoạt chữ ký số mất bao lâu?",
    answer:
      "Với hình thức Ký số từ xa (Remote Signing), sau khi nhận đủ hồ sơ điện tử hợp lệ, quá trình thẩm định và cấp chứng thư mất từ 15 đến 30 phút. Với hình thức USB Token, thiết bị đã cài sẵn chứng thư số được bàn giao tận nơi trong ngày tại các thành phố lớn hoặc gửi chuyển phát nhanh trên toàn quốc.",
  },
  {
    id: "pricing-faq-docs",
    question: "Doanh nghiệp cần chuẩn bị hồ sơ gì khi đăng ký cấp mới hoặc gia hạn?",
    answer:
      "Hồ sơ đăng ký tiêu chuẩn gồm: (1) Bản scan hoặc ảnh chụp Giấy chứng nhận Đăng ký kinh doanh (hoặc Quyết định thành lập); (2) Bản scan CCCD/Hộ chiếu của người đại diện theo pháp luật; (3) Giấy ủy quyền (nếu người ký nộp hồ sơ không phải đại diện pháp luật); (4) Phiếu đăng ký cấp chứng thư số theo mẫu chính thức của Nacencomm CA2.",
  },
];

const COMPARISON_ROWS = [
  {
    criterion: "Hình thức ký số",
    usb: "Cắm thiết bị USB Token vào máy tính",
    rs: "Ký trên điện thoại/tablet qua ứng dụng CA2-RS",
    hsm: "Tích hợp máy chủ, ký tự động qua mạng LAN/API",
  },
  {
    criterion: "Phí thiết bị / khởi tạo",
    usb: "500.000đ (Miễn phí khi cấp mới 36 tháng)",
    rs: "Không phí khởi tạo",
    hsm: "Thuê thiết bị HSM SE12 LAN theo năm",
  },
  {
    criterion: "Đối tượng phù hợp",
    usb: "Kế toán thuế, hộ kinh doanh, DN cố định văn phòng",
    rs: "Cá nhân, lãnh đạo hay di chuyển, ký duyệt từ xa",
    hsm: "Doanh nghiệp phát hành hóa đơn, chứng từ số lượng lớn",
  },
  {
    criterion: "Giá khởi điểm (Chưa VAT)",
    usb: "Từ 490.000đ (Gia hạn CN 12T) / 1.161.000đ (DN gia hạn 12T)",
    rs: "Từ 18.000đ (RS-C10) / 31.800đ (CN 1T) / 1.136.000đ (DN 1 năm)",
    hsm: "Từ 12.400.000đ/năm (Thuê thiết bị HSM SE12 LAN)",
  },
  {
    criterion: "Thuế VAT theo biểu giá",
    usb: "8%",
    rs: "8%",
    hsm: "10% (Thuê thiết bị HSM SE12 LAN)",
  },
] as const;

export function PricingSupportSections({
  includeVat,
  onSelectQuote,
}: PricingSupportSectionsProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>("pricing-faq-vat");

  const scenarios: ScenarioCard[] = [
    {
      id: "scenario-individual",
      title: "Cá nhân ký hồ sơ hành chính, hợp đồng lẻ",
      description:
        "Không cần mua USB Token, thao tác ngay trên điện thoại với mức chi phí tối ưu theo nhu cầu.",
      recommendation: "RS-C10 (10 lượt/tháng) hoặc RS-CN1y (1 năm)",
      priceDisplay: includeVat
        ? `${formatVnd(19_440)} / ${formatVnd(196_344)} (đã VAT)`
        : `${formatVnd(18_000)} / ${formatVnd(181_800)} (chưa VAT)`,
      productSlug: "chu-ky-so-tu-xa",
      icon: "user",
    },
    {
      id: "scenario-new-sme",
      title: "Doanh nghiệp mới thành lập kê khai Thuế, BHXH",
      description:
        "Chọn USB Token cấp mới 36 tháng để được miễn phí thiết bị Token, kèm gói hóa đơn điện tử ban đầu.",
      recommendation: "USB Token DN 36 tháng + CA2-eI300",
      priceDisplay: includeVat
        ? `${formatVnd(3_054_240)} (đã VAT) + ${formatVnd(800_000)} (không VAT)`
        : `${formatVnd(2_828_000)} (chưa VAT) + ${formatVnd(800_000)} (không VAT)`,
      productSlug: "chu-ky-so-usb-token",
      icon: "company",
    },
    {
      id: "scenario-executive",
      title: "Lãnh đạo phê duyệt từ xa, không mang theo USB",
      description:
        "Ký duyệt hợp đồng và văn bản trực tiếp trên điện thoại, không mất phí khởi tạo ban đầu.",
      recommendation: "CA2 Remote Signing Doanh nghiệp (RS-DN1y)",
      priceDisplay: includeVat
        ? `${formatVnd(1_226_880)}/năm (đã VAT)`
        : `${formatVnd(1_136_000)}/năm (chưa VAT)`,
      productSlug: "chu-ky-so-tu-xa",
      icon: "mobile",
    },
    {
      id: "scenario-enterprise",
      title: "Hệ thống lớn ký tự động hóa đơn & chứng từ",
      description:
        "Thuê thiết bị chuyên dụng HSM SE12 LAN kết hợp gói hóa đơn số lượng lớn không chịu VAT.",
      recommendation: "HSM SE12 LAN (01 năm) + CA2-eI10.000",
      priceDisplay: includeVat
        ? `${formatVnd(13_640_000)} (đã VAT 10%) + ${formatVnd(4_000_000)}`
        : `${formatVnd(12_400_000)} (chưa VAT) + ${formatVnd(4_000_000)}`,
      productSlug: "chu-ky-so-hsm-1",
      icon: "server",
    },
  ];

  const renderScenarioIcon = (icon: ScenarioCard["icon"]) => {
    switch (icon) {
      case "user":
        return <UserCheck className="h-5 w-5 text-primary" aria-hidden="true" />;
      case "company":
        return <Building2 className="h-5 w-5 text-primary" aria-hidden="true" />;
      case "mobile":
        return <Smartphone className="h-5 w-5 text-primary" aria-hidden="true" />;
      case "server":
        return <Server className="h-5 w-5 text-primary" aria-hidden="true" />;
    }
  };

  return (
    <>
      {/* Chọn gói nào? */}
      <section
        id="pricing-advisor"
        className="scroll-mt-36 border-t border-border bg-paper py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Chọn gói nào phù hợp với nhu cầu của bạn?
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Gợi ý bốn tình huống phổ biến dựa trên đúng mức giá niêm yết đã xác nhận ở trên.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {scenarios.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 sm:p-6 transition-colors hover:border-primary/40"
              >
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50">
                      {renderScenarioIcon(item.icon)}
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-foreground leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-3 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-primary-700">
                      {item.recommendation}
                    </div>
                    <div className="text-sm font-bold text-foreground tabular-nums">
                      {item.priceDisplay}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectQuote(
                        item.productSlug,
                        `Tư vấn theo tình huống: ${item.title} (${item.recommendation}).`
                      )
                    }
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border bg-paper px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary shrink-0"
                  >
                    <span>Nhận tư vấn gói này</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bảng so sánh thu gọn */}
      <section
        id="pricing-compare"
        className="scroll-mt-36 border-t border-border bg-background py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              So sánh nhanh 3 dòng chữ ký số CA2
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Đối chiếu cách vận hành, chi phí thiết bị và đối tượng sử dụng giữa USB Token, Remote Signing và HSM.
            </p>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-border bg-card">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-paper">
                  <th className="w-1/4 px-5 py-4 font-semibold text-foreground">Tiêu chí</th>
                  <th className="w-1/4 px-5 py-4 font-semibold text-foreground">
                    USB Token (VID Stamp)
                  </th>
                  <th className="w-1/4 px-5 py-4 font-semibold text-primary-700">
                    Remote Signing (CA2-RS)
                  </th>
                  <th className="w-1/4 px-5 py-4 font-semibold text-foreground">
                    Máy chủ HSM
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criterion} className="hover:bg-paper/50 transition-colors">
                    <th scope="row" className="px-5 py-4 font-semibold text-foreground">
                      {row.criterion}
                    </th>
                    <td className="px-5 py-4 text-muted-foreground tabular-nums">{row.usb}</td>
                    <td className="px-5 py-4 text-foreground font-medium tabular-nums">
                      {row.rs}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground tabular-nums">{row.hsm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Comparison Cards (no horizontal overflow) */}
          <div className="space-y-3 md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.criterion}
                className="rounded-xl border border-border bg-card p-4 space-y-2.5"
              >
                <h3 className="text-sm font-bold text-foreground">{row.criterion}</h3>
                <dl className="space-y-2 text-xs">
                  <div className="rounded-lg bg-paper p-2.5">
                    <dt className="font-semibold text-foreground">USB Token (VID Stamp)</dt>
                    <dd className="mt-0.5 text-muted-foreground tabular-nums">{row.usb}</dd>
                  </div>
                  <div className="rounded-lg bg-primary-50/70 p-2.5">
                    <dt className="font-semibold text-primary-700">Remote Signing (CA2-RS)</dt>
                    <dd className="mt-0.5 text-foreground tabular-nums">{row.rs}</dd>
                  </div>
                  <div className="rounded-lg bg-paper p-2.5">
                    <dt className="font-semibold text-foreground">Máy chủ HSM</dt>
                    <dd className="mt-0.5 text-muted-foreground tabular-nums">{row.hsm}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ ngắn */}
      <section
        id="pricing-faq"
        className="scroll-mt-36 border-t border-border bg-paper py-14 sm:py-16"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Câu hỏi thường gặp về bảng giá & đăng ký
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Thông tin về thuế VAT, gia hạn, thời gian cấp và hồ sơ đăng ký chữ ký số Nacencomm CA2.
            </p>
          </div>

          <div className="space-y-3">
            {PRICING_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-xl border border-border bg-card"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${faq.id}`}
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-paper/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                  >
                    <span className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-primary transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`panel-${faq.id}`}
                      role="region"
                      className="border-t border-border/70 bg-paper/40 px-5 py-4 text-sm leading-relaxed text-muted-foreground animate-tab-pane"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dải tin cậy từ lib/company.ts */}
      <section className="border-t border-border bg-background py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-paper p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:items-center">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-cyan/15 text-primary-700">
                  <ShieldCheck className="h-5 w-5 text-accent-cyan" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-foreground">
                    Giấy phép {COMPANY_INFO.license.number}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {COMPANY_INFO.license.fullText}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-foreground">
                    {COMPANY_INFO.parentGroup}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {COMPANY_INFO.legalName} · MST {COMPANY_INFO.taxCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-foreground">
                    {COMPANY_INFO.hotline.hours}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Tổng đài:{" "}
                    <a
                      href={COMPANY_INFO.hotline.href}
                      className="font-semibold text-primary-700 hover:underline tabular-nums"
                    >
                      {COMPANY_INFO.hotline.display}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
