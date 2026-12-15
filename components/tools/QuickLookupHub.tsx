"use client";

import {
  ExternalLink,
  Search,
  Globe2,
} from "lucide-react";

interface LookupPortal {
  id: string;
  name: string;
  agency: string;
  url: string;
  category: "tax" | "business" | "insurance" | "pki";
  description: string;
  neededInfo: string[];
  features: string[];
}

const PORTALS: LookupPortal[] = [
  {
    id: "gdt-mst",
    name: "Tra cứu Người Nộp Thuế & Mã số thuế cá nhân / Doanh nghiệp",
    agency: "Tổng cục Thuế (Bộ Tài chính)",
    url: "https://tracuunnt.gdt.gov.vn/tcnnt/mstdn.jsp",
    category: "tax",
    description:
      "Kiểm tra tình trạng hoạt động của người nộp thuế, ngày cấp mã số thuế, cơ quan thuế quản lý trực tiếp và trạng thái nợ thuế/ngừng hoạt động.",
    neededInfo: ["Mã số thuế doanh nghiệp", "Số Căn cước công dân (CCCD)", "Mã xác thực Captcha của Tổng cục Thuế"],
    features: ["Xác minh tình trạng hoạt động DN", "Kiểm tra MST cá nhân hợp lệ", "Tra cứu địa chỉ trụ sở đăng ký thuế"],
  },
  {
    id: "dang-ky-kinh-doanh",
    name: "Cổng Thông tin Quốc gia về Đăng ký Doanh nghiệp",
    agency: "Bộ Kế hoạch và Đầu tư",
    url: "https://dangkykinhdoanh.gov.vn",
    category: "business",
    description:
      "Tra cứu thông tin pháp lý chính thức của mọi doanh nghiệp trên toàn quốc: Người đại diện theo pháp luật, vốn điều lệ, danh sách ngành nghề kinh doanh đăng ký.",
    neededInfo: ["Tên doanh nghiệp", "Mã số doanh nghiệp (hoặc MST)"],
    features: ["Xem thông tin công khai hợp pháp", "Tra cứu người đại diện pháp luật", "Kiểm tra tình trạng giải thể/tạm ngừng"],
  },
  {
    id: "hoa-don-dien-tu-gdt",
    name: "Cổng Tra cứu Hóa đơn điện tử Quốc gia",
    agency: "Tổng cục Thuế",
    url: "https://hoadondientu.gdt.gov.vn",
    category: "tax",
    description:
      "Tra cứu tính hợp pháp và hợp lệ của hóa đơn điện tử có mã hoặc không có mã của cơ quan thuế theo Nghị định 123/2020/NĐ-CP và Thông tư 78/2021/TT-BTC.",
    neededInfo: ["Mã số thuế người bán", "Loại hóa đơn (1/2/5...)", "Ký hiệu hóa đơn & Số hóa đơn", "Tổng tiền thanh toán"],
    features: ["Xác thực hóa đơn thật hay giả", "Kiểm tra trạng thái hóa đơn gốc", "Tránh rủi ro mua bán hóa đơn bất hợp pháp"],
  },
  {
    id: "baohiemxahoi-portal",
    name: "Cổng Giao dịch điện tử Bảo hiểm Xã hội Việt Nam",
    agency: "Bảo hiểm Xã hội Việt Nam",
    url: "https://baohiemxahoi.gov.vn/tracuu",
    category: "insurance",
    description:
      "Cổng dịch vụ công trực tuyến của BHXH Việt Nam cho phép tra cứu mã số BHXH, quá trình tham gia bảo hiểm, giá trị sử dụng thẻ BHYT và tình trạng hồ sơ.",
    neededInfo: ["Họ tên & Ngày sinh", "Số CCCD / CMND", "Mã số BHXH hoặc Số thẻ BHYT"],
    features: ["Tra cứu mã số BHXH người lao động", "Kiểm tra thời hạn thẻ BHYT", "Theo dõi tình trạng hồ sơ điện tử"],
  },
  {
    id: "neac-pki-verify",
    name: "Hệ thống Xác thực Chữ ký số Quốc gia (NEAC)",
    agency: "Trung tâm Chứng thực điện tử Quốc gia (Bộ TT&TT)",
    url: "https://neac.gov.vn",
    category: "pki",
    description:
      "Công cụ trực tuyến của cơ quan quản lý nhà nước cho phép tải file PDF lên để kiểm tra tính toàn vẹn và giá trị pháp lý của chữ ký số của mọi nhà cung cấp CA.",
    neededInfo: ["File tài liệu PDF đã ký số"],
    features: ["Kiểm tra tính toàn vẹn tài liệu", "Xác thực danh tính chủ chứng thư CA2", "Kiểm tra dấu thời gian TSA"],
  },
  {
    id: "ca2-support-portal",
    name: "Cổng Tra cứu & Hỗ trợ Khách hàng CA2 Nacencomm",
    agency: "Công ty Cổ phần Công nghệ Thẻ Nacencomm",
    url: "/support",
    category: "pki",
    description:
      "Cổng dịch vụ tra cứu thời hạn chứng thư số CA2, tải phần mềm driver USB Token mới nhất, hướng dẫn cấu hình ký số trên trình duyệt Chrome/Edge.",
    neededInfo: ["Số Serial chứng thư số", "Mã số thuế khách hàng"],
    features: ["Kiểm tra hạn sử dụng Token CA2", "Tải driver Token Manager v9", "Tổng đài hỗ trợ kỹ thuật 24/7"],
  },
];

export function QuickLookupHub() {
  return (
    <div className="space-y-8">
      {/* Intro Box */}
      <div className="p-6 bg-card border border-border rounded-2xl shadow-sm space-y-2">
        <div className="flex items-center gap-2 text-primary font-bold text-sm">
          <Search className="h-4 w-4" />
          <span>Cổng thông tin chính thức của các cơ quan nhà nước</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Nacencomm tổng hợp các liên kết chính thức từ Tổng cục Thuế, Bộ Kế hoạch & Đầu tư, Bảo hiểm Xã hội Việt Nam và Trung tâm NEAC giúp kế toán và doanh nghiệp tra cứu thông tin nhanh chóng, chính xác và an toàn và hợp pháp.
        </p>
      </div>

      {/* Grid of Portals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTALS.map((portal) => (
          <div
            key={portal.id}
            className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:border-primary/50 transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary px-2.5 py-0.5 rounded-full bg-primary/10">
                  <Globe2 className="h-3 w-3" />
                  <span>{portal.agency}</span>
                </span>
              </div>

              <h4 className="text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                {portal.name}
              </h4>

              <p className="text-xs text-muted-foreground leading-relaxed">
                {portal.description}
              </p>

              {/* Needed Information */}
              <div className="p-3 bg-muted/40 rounded-xl space-y-1.5 text-xs">
                <div className="font-semibold text-foreground">Thông tin cần chuẩn bị:</div>
                <ul className="space-y-1 text-muted-foreground">
                  {portal.neededInfo.map((info, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-primary font-bold">•</span>
                      <span>{info}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Outbound Link CTA */}
            <div className="pt-2 border-t border-border">
              <a
                href={portal.url}
                target={portal.url.startsWith("http") ? "_blank" : "_self"}
                rel={portal.url.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-muted hover:bg-primary hover:text-white text-xs font-semibold text-foreground transition-colors group-hover:bg-primary group-hover:text-white"
              >
                <span>Mở cổng tra cứu trực tuyến</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Trust Callout */}
      <div className="p-6 bg-slate-50 border border-slate-200/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-5 text-slate-800">
        <div className="space-y-1">
          <div className="text-xs font-bold text-primary uppercase tracking-wider">
            Hỗ trợ kỹ thuật 24/7 từ Nacencomm
          </div>
          <h4 className="text-base font-bold text-foreground">
            Gặp khó khăn khi nộp tờ khai hoặc lỗi cắm USB Token trên cổng Thuế?
          </h4>
          <p className="text-xs text-muted-foreground">
            Tổng đài kỹ thuật viên chuyên trách Nacencomm hỗ trợ kết nối UltraViewer / TeamViewer xử lý ngay lập tức.
          </p>
        </div>
        <a
          href="tel:1900545407"
          className="shrink-0 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
        >
          Hotline: 1900 54 54 07
        </a>
      </div>
    </div>
  );
}
