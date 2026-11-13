"use client";

import Link from "next/link";
import { FileText, ArrowRight, DownloadCloud } from "lucide-react";
import documentsData from "@/data/mock/documents.json";

interface ProductDocumentListProps {
  productSlug: string;
  productName: string;
}

export function ProductDocumentList({ productSlug, productName }: ProductDocumentListProps) {
  // Filter relevant documents for this product
  const relevantDocs = documentsData.filter((doc) => {
    if (doc.type === "van-ban-phap-ly" || doc.id === "doc-bm01-cap-moi") {
      return true;
    }
    if (productSlug.includes("tu-xa") && (doc.id.includes("remote") || doc.id.includes("chinh-sach"))) {
      return true;
    }
    if (productSlug.includes("token") && (doc.id.includes("token") || doc.id.includes("dieu-kien"))) {
      return true;
    }
    if (productSlug.includes("hsm") && (doc.id.includes("remote-api") || doc.id.includes("cp-cps"))) {
      return true;
    }
    return false;
  }).slice(0, 4);

  return (
    <section id="tai-lieu" aria-labelledby="documents-heading" className="py-14 sm:py-18 bg-surface/50 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
              <FileText className="h-3.5 w-3.5" />
              <span>HỒ SƠ & TÀI LIỆU</span>
            </div>
            <h2 id="documents-heading" className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
              Tài liệu & Biểu mẫu liên quan đến {productName}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Các văn bản quy chế, biểu mẫu hồ sơ đề nghị cấp chứng thư số và tài liệu kỹ thuật chính thức
            </p>
          </div>

          <Link
            href="/support/documents"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:text-primary-hover hover:underline underline-offset-4"
          >
            <span>Xem toàn bộ Thư viện tài liệu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {relevantDocs.map((doc) => (
            <div
              key={doc.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-5 shadow-xs hover:border-primary/40 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-primary bg-primary-50 px-2 py-0.5 rounded border border-primary/20">
                    {doc.typeLabel}
                  </span>
                  {doc.isSample && (
                    <span className="text-[10px] font-semibold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                      MẪU
                    </span>
                  )}
                  <span className="text-[11px] text-muted-foreground">
                    Phiên bản: {doc.version}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-foreground leading-snug">
                  {doc.title}
                </h3>

                <p className="text-xs text-muted-foreground line-clamp-2">
                  {doc.description}
                </p>

                <div className="flex items-center gap-3 text-[11px] text-muted-foreground pt-1">
                  <span>Dung lượng: {doc.fileSize}</span>
                  <span>•</span>
                  <span>Hiệu lực: {doc.effectiveDate}</span>
                </div>
              </div>

              <Link
                href="/support/documents"
                className="shrink-0 p-2.5 rounded-lg bg-surface border border-border text-primary hover:bg-primary-50 transition-colors"
                aria-label={`Xem tài liệu ${doc.title}`}
              >
                <DownloadCloud className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
