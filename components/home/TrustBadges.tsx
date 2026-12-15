import {
  ShieldCheck,
  Scale,
  FileText,
  Lock,
  Award,
  ShieldAlert,
} from "lucide-react";

interface LegalItem {
  id: string;
  name: string;
  code: string;
  desc: string;
  icon: React.ReactNode;
}

const LEGAL_ITEMS: LegalItem[] = [
  {
    id: "license-414",
    name: "Bộ Thông tin và Truyền thông",
    code: "414/GP-BTTTT",
    desc: "Giấy phép cung cấp dịch vụ chứng thực chữ ký số công cộng CA2 có giá trị đến năm 2030.",
    icon: <ShieldCheck className="h-5 w-5 text-primary" />,
  },
  {
    id: "decree-130",
    name: "Chính phủ ban hành",
    code: "NĐ 130/2018/NĐ-CP",
    desc: "Quy định chi tiết thi hành Luật Giao dịch điện tử về chữ ký số và nhà cung cấp dịch vụ chứng thực.",
    icon: <Scale className="h-5 w-5 text-primary" />,
  },
  {
    id: "circular-78",
    name: "Bộ Tài chính & Tổng cục Thuế",
    code: "TT 78/2021/TT-BTC & NĐ 123",
    desc: "Quy chuẩn truyền nhận hóa đơn điện tử và xác thực mã cơ quan thuế.",
    icon: <FileText className="h-5 w-5 text-primary" />,
  },
  {
    id: "info-security",
    name: "Tổ chức Chứng nhận Quốc tế",
    code: "An toàn thông tin CA2",
    desc: "Hệ thống quản lý an toàn thông tin toàn diện cho hạ tầng trung tâm dữ liệu và khóa bí mật CA.",
    icon: <Lock className="h-5 w-5 text-primary" />,
  },
  {
    id: "etsi-tt16",
    name: "Viện Tiêu chuẩn Viễn thông Châu Âu",
    code: "ETSI EN 319 & TT 16/2019",
    desc: "Quy chuẩn kỹ thuật tương thích chữ ký số từ xa (Remote Signing) mức bảo vệ khóa theo Thông tư 16/2019/TT-BTTTT.",
    icon: <Award className="h-5 w-5 text-primary" />,
  },
  {
    id: "decree-13",
    name: "Chính phủ ban hành",
    code: "NĐ 13/2023/NĐ-CP",
    desc: "Tuân thủ nghiêm ngặt quy định về bảo vệ dữ liệu cá nhân của người sử dụng chứng thư số.",
    icon: <ShieldAlert className="h-5 w-5 text-primary" />,
  },
];

export function TrustBadges({ data }: { data?: { title?: string } } = {}) {
  const sectionTitle = data?.title && !data.title.includes("CHỨNG NHẬN") ? data.title : "Cơ sở pháp lý & Tiêu chuẩn kỹ thuật";

  return (
    <section id="legal-section" className="section border-y border-border bg-white py-14 lg:py-18">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="legal-compliance-block">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            Hành lang pháp lý & Tiêu chuẩn kỹ thuật
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            Chữ ký số Nacencomm CA2 được cấp phép chính thức bởi Bộ Thông tin và Truyền thông, đảm bảo 100% giá trị pháp lý tương đương chữ ký tay và con dấu doanh nghiệp.
          </p>
        </div>

        {/* Unified 6-Item Legal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {LEGAL_ITEMS.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-border bg-surface/50 p-5 hover:bg-white hover:border-primary/40 hover:shadow-sm transition-all duration-200 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="h-10 w-10 rounded-lg bg-white border border-border/80 flex items-center justify-center shadow-xs">
                    {item.icon}
                  </div>
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-primary-50 text-primary border border-primary/15">
                    {item.code}
                  </span>
                </div>

                <div>
                  <div className="text-xs text-muted-foreground font-medium">
                    {item.name}
                  </div>
                  <div className="text-sm font-bold text-foreground mt-0.5">
                    {item.code}
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
