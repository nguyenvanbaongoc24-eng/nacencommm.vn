"use client";

import { useState, useMemo } from "react";
import { DocumentItem } from "@/types/content";
import {
  FileText,
  Download,
  Search,
  Check,
  Copy,
  AlertCircle,
  FileCheck2,
  BookOpen,
  Scale,
  Cpu,
  Info,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

interface DocumentLibraryProps {
  documents: DocumentItem[];
}

type CategoryFilter = "all" | "bieu-mau" | "quy-che" | "van-ban-phap-ly" | "huong-dan-ky-thuat";

const CATEGORIES: { id: CategoryFilter; label: string; icon: typeof FileText }[] = [
  { id: "all", label: "Tất cả tài liệu", icon: FileText },
  { id: "bieu-mau", label: "Biểu mẫu", icon: FileCheck2 },
  { id: "quy-che", label: "Quy chế & Chính sách", icon: BookOpen },
  { id: "van-ban-phap-ly", label: "Văn bản pháp lý", icon: Scale },
  { id: "huong-dan-ky-thuat", label: "Hướng dẫn kỹ thuật", icon: Cpu },
];

export function DocumentLibrary({ documents }: DocumentLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeNoticeDoc, setActiveNoticeDoc] = useState<DocumentItem | null>(null);

  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      const matchCategory = selectedCategory === "all" || doc.type === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.version.toLowerCase().includes(q) ||
        (doc.description && doc.description.toLowerCase().includes(q)) ||
        doc.checksum.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [documents, selectedCategory, searchQuery]);

  const handleCopyChecksum = async (docId: string, checksum: string) => {
    try {
      await navigator.clipboard.writeText(checksum);
      setCopiedId(docId);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      // Fallback
      setCopiedId(null);
    }
  };

  const handleDownloadClick = (doc: DocumentItem) => {
    setActiveNoticeDoc(doc);
  };

  return (
    <div className="space-y-8">
      {/* Notice Dialog / Modal for Sample Document */}
      {activeNoticeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs motion-reduce:transition-none"
        >
          <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-full bg-primary-50 text-primary shrink-0">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 id="dialog-title" className="text-lg font-bold text-foreground">
                  Thông báo tải tài liệu
                </h3>
                <p className="text-xs text-muted-foreground">
                  {activeNoticeDoc.isSample ? "[MẪU DEMO GIAO DIỆN]" : "TÀI LIỆU CHÍNH THỨC"}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-border/70 bg-surface/50 p-4 space-y-2 text-xs text-foreground">
              <div className="font-semibold text-sm">{activeNoticeDoc.title}</div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <span>Phiên bản: <strong>{activeNoticeDoc.version}</strong></span>
                <span>Ngày hiệu lực: <strong>{activeNoticeDoc.effectiveDate}</strong></span>
                <span>Dung lượng: <strong>{activeNoticeDoc.fileSize}</strong></span>
              </div>
              {activeNoticeDoc.checksum && (
                <div className="pt-2">
                  <div className="text-muted-foreground font-mono text-[11px] mb-1">Mã băm toàn vẹn SHA-256:</div>
                  <code className="block p-2 rounded bg-surface border border-border font-mono text-[11px] text-foreground break-all select-all">
                    {activeNoticeDoc.checksum}
                  </code>
                </div>
              )}
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              {activeNoticeDoc.isSample
                ? "Tài liệu này là dữ liệu mẫu giả định dùng để kiểm thử bố cục giao diện và tính toàn vẹn mã băm (checksum). Quý khách cần nhận bản cứng có dấu đỏ hoặc bản ký số chính thức vui lòng liên hệ tổng đài hỗ trợ."
                : "Văn bản pháp lý được niêm yết công khai theo quy chuẩn của Nacencomm CA2 và Bộ TT&TT."}
            </p>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2 border-t border-border">
              <button
                type="button"
                onClick={() => setActiveNoticeDoc(null)}
                className="w-full sm:w-auto px-4 py-2 rounded-lg border border-border text-foreground hover:bg-surface font-medium text-xs transition-colors"
              >
                Đóng
              </button>
              <a
                href={SITE_CONFIG.hotlineTel}
                className="w-full sm:w-auto px-4 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white font-semibold text-xs text-center transition-colors"
              >
                Gọi hỗ trợ ({SITE_CONFIG.hotline})
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Control Bar: Category Tabs & Search */}
      <div className="space-y-4">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Phân loại tài liệu"
          className="flex flex-wrap gap-2 border-b border-border/80 pb-4"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-150 motion-reduce:transition-none focus:outline-none focus:ring-2 focus:ring-primary ${
                  isSelected
                    ? "bg-primary text-white shadow-xs"
                    : "bg-surface text-muted-foreground hover:text-foreground hover:bg-border/60"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{cat.label}</span>
                {cat.id === "all" ? (
                  <span className="ml-1 text-[11px] px-1.5 py-0.5 rounded-full bg-white/20">
                    {documents.length}
                  </span>
                ) : (
                  <span className="ml-1 text-[11px] px-1.5 py-0.5 rounded-full bg-black/10 dark:bg-white/20">
                    {documents.filter((d) => d.type === cat.id).length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên văn bản, mã phiên bản, SHA-256..."
            className="w-full pl-9 pr-4 py-2.5 text-xs sm:text-sm rounded-lg border border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Tìm kiếm tài liệu"
          />
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
        <span>Hiển thị <strong>{filteredDocs.length}</strong> tài liệu</span>
        <span className="flex items-center gap-1">
          <Info className="h-3.5 w-3.5 text-primary" />
          Mọi tài liệu đều kèm mã băm SHA-256 để kiểm chứng toàn vẹn
        </span>
      </div>

      {/* Document Items: Responsive Cards + Desktop Table */}
      {filteredDocs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center space-y-3 bg-surface/30">
          <FileText className="h-10 w-10 text-muted-foreground mx-auto" />
          <h3 className="text-base font-bold text-foreground">Không tìm thấy tài liệu phù hợp</h3>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Không có tài liệu nào khớp với từ khóa tìm kiếm & phân loại đã chọn. Vui lòng thử tìm từ khóa khác hoặc liên hệ bộ phận hỗ trợ.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Desktop Table View (>= 768px) */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-border bg-card shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface/70 text-muted-foreground font-semibold border-b border-border/80">
                <tr>
                  <th className="py-3.5 px-4 w-[40%]">Tên tài liệu & Mô tả</th>
                  <th className="py-3.5 px-3">Phân loại</th>
                  <th className="py-3.5 px-3">Phiên bản</th>
                  <th className="py-3.5 px-3">Hiệu lực</th>
                  <th className="py-3.5 px-3">Dung lượng</th>
                  <th className="py-3.5 px-3">Mã SHA-256</th>
                  <th className="py-3.5 px-4 text-right">Tải về</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-surface/50 transition-colors">
                    <td className="py-4 px-4 align-top">
                      <div className="font-bold text-sm text-foreground flex items-center gap-2">
                        {doc.title}
                        {doc.isSample && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold border border-amber-300">
                            MẪU
                          </span>
                        )}
                      </div>
                      {doc.description && (
                        <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
                          {doc.description}
                        </p>
                      )}
                    </td>
                    <td className="py-4 px-3 align-top whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-surface border border-border text-[11px] font-medium text-foreground">
                        {doc.typeLabel}
                      </span>
                    </td>
                    <td className="py-4 px-3 align-top whitespace-nowrap font-mono font-medium text-foreground">
                      {doc.version}
                    </td>
                    <td className="py-4 px-3 align-top whitespace-nowrap text-muted-foreground">
                      {doc.effectiveDate}
                    </td>
                    <td className="py-4 px-3 align-top whitespace-nowrap text-muted-foreground">
                      {doc.fileSize}
                    </td>
                    <td className="py-4 px-3 align-top">
                      <div className="flex items-center gap-1.5">
                        <code className="text-[11px] font-mono text-muted-foreground bg-surface px-1.5 py-0.5 rounded border border-border/80 max-w-[120px] truncate" title={doc.checksum}>
                          {doc.checksum.slice(0, 10)}...{doc.checksum.slice(-6)}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopyChecksum(doc.id, doc.checksum)}
                          className="p-1 rounded hover:bg-border text-muted-foreground hover:text-foreground transition-colors"
                          title="Sao chép toàn bộ mã băm SHA-256"
                          aria-label={`Sao chép mã SHA-256 cho ${doc.title}`}
                        >
                          {copiedId === doc.id ? (
                            <Check className="h-3.5 w-3.5 text-success" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-4 align-top text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleDownloadClick(doc)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-primary hover:text-white border border-border text-foreground text-xs font-semibold transition-all duration-150 motion-reduce:transition-none"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Tải tệp</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View (< 768px) */}
          <div className="grid grid-cols-1 gap-3.5 md:hidden">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                className="rounded-xl border border-border bg-card p-4 space-y-3 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-bold text-sm text-foreground">
                    {doc.title}
                  </div>
                  {doc.isSample && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold border border-amber-300 shrink-0">
                      MẪU
                    </span>
                  )}
                </div>

                {doc.description && (
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {doc.description}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-border/60">
                  <div>
                    <span className="text-muted-foreground">Phân loại:</span>{" "}
                    <strong className="text-foreground">{doc.typeLabel}</strong>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Phiên bản:</span>{" "}
                    <strong className="text-foreground font-mono">{doc.version}</strong>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Hiệu lực:</span>{" "}
                    <span className="text-foreground">{doc.effectiveDate}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Dung lượng:</span>{" "}
                    <span className="text-foreground">{doc.fileSize}</span>
                  </div>
                </div>

                <div className="rounded-md bg-surface p-2 border border-border/80 space-y-1">
                  <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>Mã SHA-256:</span>
                    <button
                      type="button"
                      onClick={() => handleCopyChecksum(doc.id, doc.checksum)}
                      className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                    >
                      {copiedId === doc.id ? (
                        <>
                          <Check className="h-3 w-3 text-success" />
                          <span>Đã sao chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>
                  </div>
                  <code className="block font-mono text-[10px] text-foreground truncate select-all">
                    {doc.checksum}
                  </code>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownloadClick(doc)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Tải văn bản ({doc.fileSize})</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
