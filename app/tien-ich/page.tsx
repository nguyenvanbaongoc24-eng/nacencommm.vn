import { Metadata } from "next";
import { notFound } from "next/navigation";
import { UtilityDirectory } from "@/components/tools/UtilityDirectory";
import { Sparkles, ShieldCheck } from "lucide-react";
import { SHOW_TOOLS } from "@/lib/company";

export const metadata: Metadata = {
  title: "Hub Tiện Ích Thuế, Lương & Chữ Ký Số Doanh Nghiệp 2026 | Nacencomm CA2",
  description:
    "Bộ công cụ trực tuyến miễn phí dành cho kế toán, doanh nghiệp và người lao động: Tính lương Gross sang Net 2026, Lịch kê khai thuế & BHXH, Nhắc gia hạn chứng thư số CA2, Khảo sát giải pháp CKS.",
  alternates: {
    canonical: "/tien-ich",
  },
  openGraph: {
    title: "Hub Tiện Ích Doanh Nghiệp & Kế Toán 2026 | Nacencomm CA2",
    description:
      "Tính lương Gross - Net theo giảm trừ mới, lịch nộp thuế, nhắc hạn chứng thư số. 100% xử lý an toàn trên trình duyệt.",
    url: "/tien-ich",
  },
};

export default function UtilityHubPage() {
  if (!SHOW_TOOLS) {
    notFound();
  }
  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-4 w-4" />
            <span>Tiện Ích Trực Tuyến Miễn Phí 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            Hub Tiện Ích Kế Toán, Thuế & Chữ Ký Số
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Hệ sinh thái công cụ tính toán tự động chuẩn xác theo chính sách pháp luật mới nhất, hỗ trợ kế toán, chủ doanh nghiệp và người lao động quản lý công việc số thông minh và hiệu quả hơn.
          </p>

          <div className="pt-2 flex items-center justify-center gap-6 text-xs text-muted-foreground font-medium">
            <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
              <ShieldCheck className="h-4 w-4" /> Không lưu dữ liệu máy chủ
            </span>
            <span>•</span>
            <span>Cập nhật Luật thuế 2026</span>
            <span>•</span>
            <span>Xuất file lịch .ics</span>
          </div>
        </div>

        {/* Directory Grid with Filters */}
        <UtilityDirectory />
      </div>
    </div>
  );
}
