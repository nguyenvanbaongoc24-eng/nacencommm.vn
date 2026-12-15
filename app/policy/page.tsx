import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-url";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShieldCheck, FileText, Download, ExternalLink, Scale, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Chính sách, Pháp lý & Quy chế Hoạt động CA2 | Nacencomm",
  description:
    "Toàn văn các văn bản pháp lý, giấy phép hoạt động CKS 414/GP-BTTTT, quy chế chứng thực CP/CPS, quy chế ký số từ xa và chính sách bảo vệ dữ liệu khách hàng.",
  alternates: {
    canonical: "/policy",
  },
  openGraph: {
    title: "Chính sách, Pháp lý & Quy chế Hoạt động CA2 | Nacencomm",
    description: "Hồ sơ pháp lý, giấy phép và các quy chế vận hành chứng thực chữ ký số công cộng CA2 theo quy định pháp luật Việt Nam.",
    url: `${SITE_URL}/policy`,
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [{ url: "/brand/og-default.png", width: 1200, height: 630, alt: "Văn bản Pháp lý Nacencomm CA2" }],
  },
};

interface LegalDocument {
  id: string;
  title: string;
  category: "license" | "regulation" | "terms" | "privacy";
  categoryLabel: string;
  description: string;
  code: string;
  effectiveDate: string;
  fileUrl: string;
  fileSize?: string;
}

const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: "doc-license-414",
    title: "Giấy phép cung cấp dịch vụ chứng thực chữ ký số công cộng CA2",
    category: "license",
    categoryLabel: "Giấy phép Nhà nước",
    description: "Cấp bởi Bộ Thông tin và Truyền thông theo Giấy phép số 414/GP-BTTTT. Hiệu lực hoạt động 10 năm (2020 - 2030).",
    code: "414/GP-BTTTT",
    effectiveDate: "31/08/2020 - 31/08/2030",
    fileUrl: "https://strapi.nacencomm.vn/uploads/2_GIAY_PHEP_CUNG_CAP_DICH_VU_CKS_2020_6b4ddc3dca.pdf",
    fileSize: "PDF (Bản scan gốc)",
  },
  {
    id: "doc-cp-cps",
    title: "Quy chế chứng thực chữ ký số CA2 (CP/CPS v1.6)",
    category: "regulation",
    categoryLabel: "Quy chế Kỹ thuật & Nghiệp vụ",
    description: "Quy định chi tiết về chính sách chứng thư (CP) và quy chế vận hành dịch vụ chứng thực chữ ký số công cộng (CPS).",
    code: "CP/CPS CA2 v1.6",
    effectiveDate: "Áp dụng hiện hành",
    fileUrl: "https://strapi.nacencomm.vn/uploads/CP_CPS_CA_2_V1_5_47730273ce.pdf",
    fileSize: "PDF chính thức",
  },
  {
    id: "doc-remote-signing",
    title: "Quy chế vận hành Dịch vụ Chữ ký số từ xa CA2 Remote Signing",
    category: "regulation",
    categoryLabel: "Quy chế Kỹ thuật & Nghiệp vụ",
    description: "Quy chuẩn quản lý khóa ký tập trung trên hạ tầng HSM đám mây, tuân thủ Thông tư 16/2019/TT-BTTTT và tiêu chuẩn an toàn TT 16/2019/TT-BTTTT.",
    code: "QC-RS-CA2-2022",
    effectiveDate: "Áp dụng hiện hành",
    fileUrl: "https://strapi.nacencomm.vn/uploads/Quy_che_van_hanh_Dich_vu_CKS_tu_xa_CA_2_Remote_Signing_28c63db630.pdf",
    fileSize: "PDF chính thức",
  },
  {
    id: "doc-general-terms",
    title: "Điều kiện chung cung ứng dịch vụ chứng thực chữ ký số (v5)",
    category: "terms",
    categoryLabel: "Thỏa thuận Sử dụng Dịch vụ",
    description: "Quy định quyền lợi, nghĩa vụ của thuê bao và nhà cung cấp dịch vụ Nacencomm khi đăng ký và sử dụng chứng thư CA2.",
    code: "ĐKC-CA2 v5",
    effectiveDate: "Áp dụng hiện hành",
    fileUrl: "https://strapi.nacencomm.vn/uploads/DIEU_KIEN_CHUNG_V5_677b69030a.pdf",
    fileSize: "PDF chính thức",
  },
  {
    id: "doc-privacy-policy",
    title: "Chính sách Bảo vệ Dữ liệu Cá nhân & An toàn Thông tin Thuê bao",
    category: "privacy",
    categoryLabel: "Bảo vệ Dữ liệu",
    description: "Cam kết tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân trong quy trình thẩm định danh tính và quản lý tài khoản thuê bao.",
    code: "CS-BVDL-NCM",
    effectiveDate: "Áp dụng hiện hành",
    fileUrl: "https://strapi.nacencomm.vn/uploads/CHINH_SACH_BAO_VE_DU_LIEU_CA_NHAN_NCM_b6211d9700.pdf",
    fileSize: "PDF chính thức",
  },
];

export default function PolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header with single clean H1 */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <Scale className="h-3.5 w-3.5" />
              <span>Hành lang pháp lý & bảo mật</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
              Chính sách, Pháp lý & Quy chế Hoạt động
            </h1>
            <p className="text-base text-muted-foreground">
              Toàn bộ văn bản pháp lý, giấy phép của Bộ TT&TT và quy chế nghiệp vụ dịch vụ chứng thực chữ ký số công cộng CA2
            </p>
          </div>

          {/* Legal Compliance Highlights */}
          <div className="rounded-2xl border border-primary-200 bg-primary-50/50 p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-primary flex-shrink-0" />
              <h2 className="text-lg sm:text-xl font-bold text-foreground">
                Cam kết Giá trị Pháp lý & Tuân thủ Quy chuẩn Quốc gia
              </h2>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Mọi chứng thư số và giải pháp ký số do Công ty Cổ phần Công nghệ Thẻ Nacencomm (CA2) cung cấp đều có giá trị pháp lý tương đương chữ ký tay của cá nhân và con dấu của tổ chức/doanh nghiệp, căn cứ theo:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="rounded-xl bg-card p-4 border border-border flex items-start gap-3">
                <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div className="font-bold text-foreground">Luật Giao dịch Điện tử 2023</div>
                  <div className="text-muted-foreground">Quy định công nhận giá trị pháp lý chữ ký điện tử an toàn và chứng thư số công cộng.</div>
                </div>
              </div>
              <div className="rounded-xl bg-card p-4 border border-border flex items-start gap-3">
                <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div className="font-bold text-foreground">Nghị định 130/2018/NĐ-CP</div>
                  <div className="text-muted-foreground">Quy định chi tiết thi hành Luật GDĐT về chữ ký số và dịch vụ chứng thực chữ ký số.</div>
                </div>
              </div>
              <div className="rounded-xl bg-card p-4 border border-border flex items-start gap-3">
                <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <div className="font-bold text-foreground">Thông tư 16/2019/TT-BTTTT</div>
                  <div className="text-muted-foreground">Tiêu chuẩn kỹ thuật bắt buộc cho mô hình ký số từ xa (Remote Signing).</div>
                </div>
              </div>
            </div>
          </div>

          {/* Legal Documents List */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">
                Văn bản & Hồ sơ Công bố
              </h2>
              <span className="text-xs text-muted-foreground">
                Được cập nhật và lưu trữ chính thức trên hệ thống
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {LEGAL_DOCUMENTS.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-xl border border-border bg-card p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-primary/40 transition-colors"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary-50 text-primary-700">
                        {doc.categoryLabel}
                      </span>
                      <span className="text-xs font-mono font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded">
                        Mã hiệu: {doc.code}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Hiệu lực: {doc.effectiveDate}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-foreground">
                      {doc.title}
                    </h3>

                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {doc.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0 pt-2 md:pt-0">
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-600 transition-colors shadow-sm"
                    >
                      <Download className="h-4 w-4" />
                      <span>Tải văn bản ({doc.fileSize})</span>
                    </a>
                    <a
                      href={doc.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-border bg-background text-foreground text-xs font-semibold hover:bg-muted transition-colors"
                      title="Mở trong tab mới"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span className="sr-only">Xem tài liệu</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Verification Notice */}
          <div className="rounded-xl bg-surface border border-border p-6 text-center text-xs text-muted-foreground max-w-2xl mx-auto space-y-2">
            <FileText className="h-5 w-5 mx-auto text-primary" />
            <p className="font-semibold text-foreground">
              Tra cứu thông tin cấp phép trên Cổng thông tin Quốc gia
            </p>
            <p>
              Khách hàng có thể tra cứu thông tin cấp phép của Nacencomm CA2 trên Cổng thông tin điện tử của Trung tâm Chứng thực điện tử quốc gia (NEAC) - Bộ Thông tin và Truyền thông.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
