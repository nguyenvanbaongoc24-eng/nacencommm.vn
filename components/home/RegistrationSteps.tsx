import { ClipboardList, ShieldCheck, Zap } from "lucide-react";

interface StepItem {
  step: string;
  title: string;
  desc: string;
}

interface RegistrationStepsData {
  title?: string;
  subtitle?: string;
  steps?: StepItem[];
}

export function RegistrationSteps({ data }: { data?: RegistrationStepsData }) {
  const steps: StepItem[] = data?.steps || [
    {
      step: "01",
      title: "Chọn giải pháp & Gửi hồ sơ",
      desc: "Điền thông tin doanh nghiệp, mã số thuế và lựa chọn loại chữ ký số phù hợp (Từ xa, USB Token hoặc HSM Server) qua form trực tuyến.",
    },
    {
      step: "02",
      title: "Thẩm định danh tính số",
      desc: "Nacencomm tiến hành xác thực hồ sơ pháp lý và danh tính người đại diện theo đúng quy định cấp phép của cơ quan nhà nước.",
    },
    {
      step: "03",
      title: "Cấp chứng thư & Kích hoạt",
      desc: "Nhận chứng thư số CA2 hợp lệ, cài đặt ứng dụng hoặc nhận bàn giao USB Token và bắt đầu ký văn bản, hóa đơn điện tử ngay.",
    },
  ];

  return (
    <section id="register-steps" className="section py-16 sm:py-20 lg:py-24 bg-surface">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="registration-steps-flow">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            Quy trình chuẩn mực
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
            Đăng ký chữ ký số trong 3 bước
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Thủ tục thẩm định và kích hoạt chữ ký số tuân thủ nghiêm ngặt quy định của Bộ Thông tin & Truyền thông, nhanh chóng và chuẩn xác.
          </p>
        </div>

        {/* 3 Balanced Step Cards with Visual Micro-diagrams */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Chọn giải pháp & Gửi hồ sơ */}
          <div className="flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 border border-border hover:border-primary/40 hover:shadow-md transition-all duration-200">
            <div>
              {/* Header Step Counter */}
              <div className="flex items-center justify-between mb-5">
                <div className="h-11 w-11 rounded-xl bg-primary-50 flex items-center justify-center border border-primary/15 text-primary">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <span className="font-mono text-3xl font-extrabold text-primary">
                  01
                </span>
              </div>

              {/* Micro Illustration: Online Application Submission */}
              <div className="h-28 w-full rounded-xl bg-surface/70 border border-border/70 p-3 mb-5 flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 160 80" fill="none" className="h-full w-auto">
                  {/* Document Page */}
                  <rect x="25" y="10" width="110" height="60" rx="6" fill="#FFFFFF" stroke="#D8E0EC" strokeWidth="1.5" />
                  {/* Form fields mockup */}
                  <rect x="35" y="20" width="50" height="5" rx="2" fill="#0B5FFF" fillOpacity="0.8" />
                  <rect x="35" y="30" width="75" height="4" rx="2" fill="#94A3B8" />
                  <rect x="35" y="38" width="60" height="4" rx="2" fill="#CBD5E1" />
                  <rect x="35" y="46" width="85" height="4" rx="2" fill="#E2E8F0" />
                  {/* Submit Button */}
                  <rect x="95" y="55" width="30" height="10" rx="3" fill="#0B5FFF" />
                  <text x="110" y="62" fontFamily="system-ui" fontSize="5" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
                    GỬI ĐI
                  </text>
                  {/* Upload Pill */}
                  <circle cx="120" cy="22" r="7" fill="#EEF4FF" stroke="#0B5FFF" strokeWidth="1" />
                  <path d="M120 19V25M118 21L120 19L122 21" stroke="#0B5FFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                {steps[0].title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {steps[0].desc}
              </p>
            </div>
          </div>

          {/* Card 2: Thẩm định danh tính số */}
          <div className="flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 border border-border hover:border-primary/40 hover:shadow-md transition-all duration-200">
            <div>
              {/* Header Step Counter */}
              <div className="flex items-center justify-between mb-5">
                <div className="h-11 w-11 rounded-xl bg-primary-50 flex items-center justify-center border border-primary/15 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="font-mono text-3xl font-extrabold text-primary">
                  02
                </span>
              </div>

              {/* Micro Illustration: Identity Verification & Security Check */}
              <div className="h-28 w-full rounded-xl bg-surface/70 border border-border/70 p-3 mb-5 flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 160 80" fill="none" className="h-full w-auto">
                  {/* Center Shield */}
                  <path d="M80 12L55 22V42C55 57 65 67 80 70C95 67 105 57 105 42V22L80 12Z" fill="#EEF4FF" stroke="#0B5FFF" strokeWidth="1.5" />
                  <path d="M72 40L78 46L90 32" stroke="#12A56B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  {/* Left Identity Card */}
                  <rect x="18" y="26" width="30" height="24" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                  <circle cx="28" cy="36" r="4" fill="#94A3B8" />
                  <rect x="23" y="43" width="10" height="2" rx="1" fill="#CBD5E1" />
                  {/* Right Verification Tag */}
                  <rect x="112" y="28" width="34" height="18" rx="4" fill="#FFFFFF" stroke="#19C2D8" strokeWidth="1" />
                  <text x="129" y="39" fontFamily="system-ui" fontSize="5.5" fontWeight="bold" fill="#0891B2" textAnchor="middle">
                    HỢP LỆ
                  </text>
                  {/* Verified Checkmarks */}
                  <circle cx="129" cy="54" r="5" fill="#12A56B" />
                  <path d="M127 54L128.5 55.5L131.5 52.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                {steps[1].title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {steps[1].desc}
              </p>
            </div>
          </div>

          {/* Card 3: Cấp chứng thư & Kích hoạt */}
          <div className="flex flex-col justify-between rounded-2xl bg-white p-6 sm:p-7 border border-border hover:border-primary/40 hover:shadow-md transition-all duration-200">
            <div>
              {/* Header Step Counter */}
              <div className="flex items-center justify-between mb-5">
                <div className="h-11 w-11 rounded-xl bg-primary-50 flex items-center justify-center border border-primary/15 text-primary">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="font-mono text-3xl font-extrabold text-primary">
                  03
                </span>
              </div>

              {/* Micro Illustration: Certificate Issuance & Activation */}
              <div className="h-28 w-full rounded-xl bg-surface/70 border border-border/70 p-3 mb-5 flex items-center justify-center overflow-hidden">
                <svg viewBox="0 0 160 80" fill="none" className="h-full w-auto">
                  {/* Certificate Document */}
                  <rect x="35" y="10" width="90" height="60" rx="5" fill="#FFFFFF" stroke="#0B5FFF" strokeWidth="1.5" />
                  <rect x="45" y="18" width="40" height="4" rx="2" fill="#0A1B3D" />
                  <rect x="45" y="26" width="70" height="3" rx="1.5" fill="#94A3B8" />
                  <rect x="45" y="32" width="60" height="3" rx="1.5" fill="#CBD5E1" />
                  {/* Official Green Stamp */}
                  <circle cx="102" cy="48" r="14" fill="#12A56B" fillOpacity="0.15" stroke="#12A56B" strokeWidth="1.5" strokeDasharray="3 2" />
                  <path d="M96 48L100 52L108 44" stroke="#12A56B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="102" y="58" fontFamily="system-ui" fontSize="4" fontWeight="bold" fill="#12A56B" textAnchor="middle">
                    CA2 ĐÃ KÝ
                  </text>
                  {/* Key Emblem */}
                  <circle cx="48" cy="48" r="5" fill="#EEF4FF" stroke="#0B5FFF" strokeWidth="1" />
                  <path d="M48 45V51M48 49H51" stroke="#0B5FFF" strokeWidth="1" strokeLinecap="round" />
                </svg>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                {steps[2].title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {steps[2].desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
