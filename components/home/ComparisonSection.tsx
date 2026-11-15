import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

interface ComparisonRow {
  label: string;
  remote: string;
  usb: string;
  hsm: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: "Thiết bị",
    remote: "Không cần thiết bị (Ký qua Cloud HSM)",
    usb: "USB Token phần cứng chuyên dụng",
    hsm: "Máy chủ HSM chuyên dụng tại Datacenter",
  },
  {
    label: "Phù hợp ai",
    remote: "Lãnh đạo, giám đốc điều hành, cấp quản lý",
    usb: "Kế toán viên, chuyên viên khai thuế, BHXH",
    hsm: "Ngân hàng, bảo hiểm, sàn TMĐT, tập đoàn lớn",
  },
  {
    label: "Tốc độ",
    remote: "Phê duyệt tức thời mọi lúc trên di động",
    usb: "Ký từng chứng từ trên máy tính có cắm Token",
    hsm: "Hàng nghìn đến hàng vạn chứng từ/giây (Tự động)",
  },
  {
    label: "Triển khai",
    remote: "Kích hoạt online trong 15 phút, cài app",
    usb: "Cắm trực tiếp cổng USB, cài đặt driver",
    hsm: "Tích hợp hệ thống Backend qua API REST/SOAP",
  },
  {
    label: "Bảo mật",
    remote: "Chuẩn eIDAS SCAL2 + Sinh trắc học Face ID",
    usb: "Chip PKI phần cứng chống sao chép khóa",
    hsm: "Mô-đun phần cứng FIPS 140-2 Level 3 cao nhất",
  },
  {
    label: "Chi phí",
    remote: "Tối ưu cho cá nhân & doanh nghiệp di động",
    usb: "Tiết kiệm nhất, phù hợp ngân sách mọi SME",
    hsm: "Đầu tư hạ tầng doanh nghiệp theo quy mô giao dịch",
  },
];

export function ComparisonSection({ data }: { data?: { title?: string; subtitle?: string } }) {
  const title = data?.title || "So sánh 3 loại hình chữ ký số doanh nghiệp";
  const subtitle = data?.subtitle || "Lựa chọn công nghệ ký số phù hợp nhất với quy mô hoạt động, thiết bị và yêu cầu pháp lý thực tế của bạn.";

  return (
    <section id="compare-section" className="snap-section section py-14 sm:py-18 lg:py-20 bg-white border-y border-border scroll-mt-20 flex flex-col justify-center">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="comparison-matrix">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Unified 3-Product Illustration Cards (4:3 ratio, trimmed objects taking ~80% height) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {/* Column 1: Remote Signing */}
          <div className="rounded-2xl border-2 border-primary bg-primary-50/20 p-5 sm:p-6 flex flex-col justify-between relative shadow-sm">
            <div className="absolute -top-3 right-5 px-3 py-0.5 rounded-full bg-primary text-white text-[11px] font-bold tracking-wide">
              Khuyên dùng cho Lãnh đạo
            </div>
            <div>
              <div className="w-full aspect-[4/3] max-h-[220px] bg-slate-50/70 rounded-xl relative mb-4 flex items-center justify-center overflow-hidden p-3 border border-slate-100">
                <Image
                  src="/images/solutions/remote-signing.webp"
                  alt="Chữ ký số từ xa trên điện thoại và máy tính bảng"
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority
                />
              </div>
              <h3 className="text-lg font-bold text-foreground text-center">
                Chữ ký số từ xa (Remote)
              </h3>
              <p className="text-xs text-muted-foreground text-center mt-1">
                Ký trên smartphone, tablet không cần cắm thiết bị
              </p>
            </div>
            <div className="pt-5 mt-4 border-t border-border/80">
              <Link
                href="/product/chu-ky-so-tu-xa"
                className={buttonVariants({
                  size: "sm",
                  className: "w-full bg-primary hover:bg-primary-hover text-white font-semibold text-xs justify-center",
                })}
              >
                <span>Xem chi tiết Remote</span>
              </Link>
            </div>
          </div>

          {/* Column 2: USB Token (Rotated -25 deg for full horizontal frame coverage) */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 flex flex-col justify-between relative shadow-xs hover:border-slate-300 transition-colors">
            <div>
              <div className="w-full aspect-[4/3] max-h-[220px] bg-slate-50/70 rounded-xl relative mb-4 flex items-center justify-center overflow-hidden p-3 border border-slate-100">
                <Image
                  src="/images/solutions/usb-token-ca2-horizontal.webp"
                  alt="Thiết bị USB Token CA2 an toàn bảo mật"
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h3 className="text-lg font-bold text-foreground text-center">
                USB Token CA2
              </h3>
              <p className="text-xs text-muted-foreground text-center mt-1">
                Thiết bị phần cứng PKI an toàn cho Kế toán
              </p>
            </div>
            <div className="pt-5 mt-4 border-t border-border/80">
              <Link
                href="/product/chu-ky-so-usb-token"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "w-full border-border hover:bg-surface text-foreground font-semibold text-xs justify-center",
                })}
              >
                <span>Xem chi tiết Token</span>
              </Link>
            </div>
          </div>

          {/* Column 3: HSM Server */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 flex flex-col justify-between relative shadow-xs hover:border-slate-300 transition-colors">
            <div>
              <div className="w-full aspect-[4/3] max-h-[220px] bg-slate-50/70 rounded-xl relative mb-4 flex items-center justify-center overflow-hidden p-3 border border-slate-100">
                <Image
                  src="/images/solutions/hsm-server.webp"
                  alt="Máy chủ ký số tập trung HSM tốc độ cao"
                  fill
                  className="object-contain p-2"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h3 className="text-lg font-bold text-foreground text-center">
                Ký số Server HSM
              </h3>
              <p className="text-xs text-muted-foreground text-center mt-1">
                Máy chủ ký số tốc độ cao cho Hệ thống lớn
              </p>
            </div>
            <div className="pt-5 mt-4 border-t border-border/80">
              <Link
                href="/product/chu-ky-so-hsm-1"
                className={buttonVariants({
                  variant: "outline",
                  size: "sm",
                  className: "w-full border-border hover:bg-surface text-foreground font-semibold text-xs justify-center",
                })}
              >
                <span>Xem chi tiết HSM</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Real Detailed Comparison Matrix Table */}
        <div className="rounded-2xl border border-border overflow-hidden bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-surface/80 border-b border-border">
                  <th scope="col" className="py-3.5 px-4 sm:px-6 font-bold text-foreground w-[22%]">
                    Tiêu chí đối chiếu
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6 font-bold text-primary w-[26%] bg-primary-50/40">
                    Chữ ký số Từ xa (Remote)
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6 font-bold text-foreground w-[26%]">
                    USB Token CA2
                  </th>
                  <th scope="col" className="py-3.5 px-4 sm:px-6 font-bold text-foreground w-[26%]">
                    Ký số Server HSM
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 text-slate-700">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-white hover:bg-slate-50/60" : "bg-slate-50/30 hover:bg-slate-50"}
                  >
                    <td className="py-3.5 px-4 sm:px-6 font-bold text-navy">
                      {row.label}
                    </td>
                    <td className="py-3.5 px-4 sm:px-6 font-medium text-foreground bg-primary-50/20">
                      <div className="flex items-start gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        <span>{row.remote}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6">
                      <div className="flex items-start gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{row.usb}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 sm:px-6">
                      <div className="flex items-start gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{row.hsm}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
