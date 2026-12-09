import Image from "next/image";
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
    <section id="register-steps" className="snap-section section py-14 sm:py-18 lg:py-20 bg-surface scroll-mt-20 flex flex-col justify-center">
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

        {/* 3 Balanced Step Cards with 16:9 Illustrations Flush at Bottom */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Chọn giải pháp & Gửi hồ sơ */}
          <div className="flex flex-col justify-between rounded-2xl bg-white border border-border hover:border-primary/40 hover:shadow-md transition-all duration-200 overflow-hidden">
            <div className="p-6 sm:p-7">
              {/* Header Step Counter */}
              <div className="flex items-center justify-between mb-5">
                <div className="h-11 w-11 rounded-xl bg-primary-50 flex items-center justify-center border border-primary/15 text-primary">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <span className="font-mono text-3xl font-extrabold text-primary">
                  01
                </span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                {steps[0].title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {steps[0].desc}
              </p>
            </div>

            {/* Step Illustration Flush at Bottom (16:9) */}
            <div className="relative w-full aspect-[16/9] bg-surface/50 border-t border-border/60">
              <Image
                src="/images/steps/step-01-kyc-verify.webp"
                alt="Bước 1: Chọn giải pháp và gửi hồ sơ đăng ký chữ ký số CA2"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>

          {/* Card 2: Thẩm định danh tính số */}
          <div className="flex flex-col justify-between rounded-2xl bg-white border border-border hover:border-primary/40 hover:shadow-md transition-all duration-200 overflow-hidden">
            <div className="p-6 sm:p-7">
              {/* Header Step Counter */}
              <div className="flex items-center justify-between mb-5">
                <div className="h-11 w-11 rounded-xl bg-primary-50 flex items-center justify-center border border-primary/15 text-primary">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="font-mono text-3xl font-extrabold text-primary">
                  02
                </span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                {steps[1].title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {steps[1].desc}
              </p>
            </div>

            {/* Step Illustration Flush at Bottom (16:9) */}
            <div className="relative w-full aspect-[16/9] bg-surface/50 border-t border-border/60">
              <Image
                src="/images/steps/step-02-contract-issue.webp"
                alt="Bước 2: Thẩm định danh tính số và hồ sơ pháp lý"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>

          {/* Card 3: Cấp chứng thư & Kích hoạt */}
          <div className="flex flex-col justify-between rounded-2xl bg-white border border-border hover:border-primary/40 hover:shadow-md transition-all duration-200 overflow-hidden">
            <div className="p-6 sm:p-7">
              {/* Header Step Counter */}
              <div className="flex items-center justify-between mb-5">
                <div className="h-11 w-11 rounded-xl bg-primary-50 flex items-center justify-center border border-primary/15 text-primary">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="font-mono text-3xl font-extrabold text-primary">
                  03
                </span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2">
                {steps[2].title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {steps[2].desc}
              </p>
            </div>

            {/* Step Illustration Flush at Bottom (16:9) */}
            <div className="relative w-full aspect-[16/9] bg-surface/50 border-t border-border/60">
              <Image
                src="/images/steps/step-03-token-package.webp"
                alt="Bước 3: Cấp chứng thư số CA2 và kích hoạt sử dụng"
                fill
                className="object-contain p-2"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
