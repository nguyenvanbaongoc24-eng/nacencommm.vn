"use client";

import Link from "next/link";
import { Users, CheckCircle2, ArrowRight, Building2, Briefcase, UserCheck } from "lucide-react";

interface TargetAudienceSectionProps {
  targetAudience?: string[];
  productName: string;
  productSlug?: string;
}

const AUDIENCE_METADATA: Record<string, { icon: typeof Users; rationale: string }> = {
  "Chủ tịch & Tổng Giám đốc": {
    icon: Briefcase,
    rationale: "Ký phê duyệt hợp đồng kinh tế và nghị quyết HĐQT ngay trên điện thoại khi đi công tác hoặc hội họp.",
  },
  "Giám đốc điều hành": {
    icon: Briefcase,
    rationale: "Ký duyệt quyết định bổ nhiệm, chứng từ điều hành nội bộ đa chi nhánh mà không bị chậm trễ quy trình.",
  },
  "Cán bộ quản lý phê duyệt": {
    icon: UserCheck,
    rationale: "Kiểm tra và ký nháy tờ trình, hồ sơ đề xuất mọi lúc mọi nơi trên thiết bị di động an toàn.",
  },
  "Doanh nhân di động": {
    icon: UserCheck,
    rationale: "Không cần mang theo máy tính cồng kềnh hay USB Token vật lý, ký kết giao dịch kinh doanh linh hoạt mọi lúc mọi nơi.",
  },
  "Kế toán trưởng & Kế toán viên": {
    icon: Building2,
    rationale: "Kê khai Thuế định kỳ, nộp báo cáo Hải quan, nộp hồ sơ Bảo hiểm xã hội điện tử và phát hành hóa đơn.",
  },
  "Doanh nghiệp vừa và nhỏ (SME)": {
    icon: Building2,
    rationale: "Tối ưu hóa ngân sách vận hành, cắm vào máy tính là ký được ngay với tính tương thích toàn diện.",
  },
  "Hộ kinh doanh kê khai thuế": {
    icon: Users,
    rationale: "Thực hiện đầy đủ nghĩa vụ thuế điện tử theo quy định Nhà nước đơn giản, thuận tiện.",
  },
  "Đơn vị xuất nhập khẩu": {
    icon: Building2,
    rationale: "Ký tờ khai hải quan điện tử VNACCS/VCIS nhanh chóng, thông quan hàng hóa đúng thời hạn.",
  },
  "Ngân hàng & Tổ chức Tài chính": {
    icon: Building2,
    rationale: "Ký số tự động hàng loạt hợp đồng tín dụng, sao kê tài khoản với tốc độ xử lý phần cứng cao.",
  },
  "Tập đoàn viễn thông & Bán lẻ lớn": {
    icon: Building2,
    rationale: "Tích hợp sâu vào hệ thống ERP/Core, ký phát hành khối lượng lớn chứng từ giao dịch mỗi ngày.",
  },
  "Đơn vị phát hành số lượng lớn hóa đơn điện tử": {
    icon: Building2,
    rationale: "Ký số tập trung qua hạ tầng HSM chuyên dụng, bảo đảm tính liên tục và an toàn dữ liệu.",
  },
  "Doanh nghiệp thương mại, dịch vụ": {
    icon: Building2,
    rationale: "Khởi tạo và gửi hóa đơn điện tử có mã của cơ quan thuế đến khách hàng chỉ qua vài thao tác.",
  },
  "Chuỗi bán lẻ & F&B": {
    icon: Building2,
    rationale: "Xuất hóa đơn từ máy tính tiền kết nối trực tiếp cơ quan thuế theo đúng chuẩn quy định.",
  },
  "Doanh nghiệp sản xuất và xuất khẩu": {
    icon: Building2,
    rationale: "Lưu trữ hóa đơn điện tử an toàn 10 năm theo Luật Kế toán, dễ dàng đối soát số liệu kiểm toán.",
  },
};

export function TargetAudienceSection({
  targetAudience = [],
  productName,
}: TargetAudienceSectionProps) {
  if (!Array.isArray(targetAudience) || targetAudience.length === 0) {
    return null;
  }

  return (
    <section id="phu-hop-voi-ai" aria-labelledby="target-audience-heading" className="py-14 sm:py-18 bg-surface/50 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            <Users className="h-3.5 w-3.5" />
            <span>ĐỐI TƯỢNG KHÁCH HÀNG</span>
          </div>
          <h2 id="target-audience-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            {productName} phù hợp với ai?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Thiết kế chuyên biệt nhằm giải quyết đúng các khó khăn đặc thù của từng vai trò và quy mô tổ chức
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {targetAudience.map((audienceName, idx) => {
            const meta = AUDIENCE_METADATA[audienceName] || {
              icon: Users,
              rationale: "Giải pháp đáp ứng đầy đủ nghiệp vụ ký số, xác thực và lưu trữ tài liệu điện tử theo chuẩn pháp luật.",
            };
            const IconComponent = meta.icon;

            return (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs hover:border-primary/40 hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-4">
                  <div className="h-12 w-12 rounded-xl bg-primary-50 border border-primary-100 flex items-center justify-center text-primary">
                    <IconComponent className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground leading-snug">
                      {audienceName}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
                      {meta.rationale}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-border/60">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                    <span>Đáp ứng đầy đủ nghiệp vụ</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/solution"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:text-primary-hover hover:underline underline-offset-4"
          >
            <span>Khám phá thêm các gói giải pháp theo từng phòng ban & ngành nghề</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
