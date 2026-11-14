import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DocumentLibrary } from "@/components/support/DocumentLibrary";
import { ChevronRight, FileText, ShieldAlert } from "lucide-react";
import documentsData from "@/data/mock/documents.json";
import { DocumentItem } from "@/types/content";

const documents: DocumentItem[] = documentsData as DocumentItem[];

export const metadata: Metadata = {
  title: "Thư viện Tài liệu & Biểu mẫu Chữ ký số",
  description:
    "Tra cứu và tải các biểu mẫu đăng ký, quy chế chứng thực CP/CPS, văn bản pháp lý và cẩm nang hướng dẫn kỹ thuật của Nacencomm CA2.",
  alternates: {
    canonical: "https://nacencomm.vn/support/documents",
  },
  openGraph: {
    title: "Thư viện Tài liệu & Biểu mẫu Chữ ký số | Nacencomm CA2",
    description:
      "Toàn bộ biểu mẫu cấp mới, quy chế vận hành Remote Signing và hướng dẫn kỹ thuật chữ ký số Nacencomm CA2.",
    url: "https://nacencomm.vn/support/documents",
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
  },
};

export default function DocumentsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb Navigation */}
        <div className="border-b border-border/80 bg-surface/40 py-3">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-primary transition-colors">
                Trang chủ
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <Link href="/support" className="hover:text-primary transition-colors">
                Hỗ trợ khách hàng
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60" />
              <span className="font-semibold text-foreground">
                Thư viện tài liệu & Biểu mẫu
              </span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-white to-surface/60 py-10 sm:py-14 border-b border-border">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <FileText className="h-4 w-4" />
              <span>HỒ SƠ PHÁP LÝ & TÀI LIỆU KỸ THUẬT</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
              Thư viện Tài liệu & Biểu mẫu Chữ ký số
            </h1>

            <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
              Tổng hợp đầy đủ các văn bản pháp lý, quy chế chứng thực CP/CPS, giấy tờ biểu mẫu đăng ký dịch vụ và cẩm nang kỹ thuật vận hành hệ thống chứng thực điện tử Nacencomm CA2.
            </p>

            <div className="rounded-xl border border-amber-300/80 bg-amber-50/70 p-3.5 text-xs text-amber-900 flex items-start gap-2.5 max-w-3xl">
              <ShieldAlert className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>Lưu ý về tính toàn vẹn:</strong> Mọi văn bản kỹ thuật và biểu mẫu đều được công bố kèm mã băm SHA-256 để quý khách hàng đối chiếu tính toàn vẹn sau khi tải về máy tính.
              </span>
            </div>
          </div>
        </section>

        {/* Document Library Body */}
        <section className="py-10 sm:py-14 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <DocumentLibrary documents={documents} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
