"use client";

import { useState } from "react";
import { Search, AlertCircle, Shield, FileCheck2, RefreshCw, AlertTriangle, ExternalLink } from "lucide-react";

interface MockCertificateResult {
  serial: string;
  subject: string;
  taxCode: string;
  representative: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  status: "demo";
  statusText: string;
}

export function CertificateLookup() {
  const [query, setQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [result, setResult] = useState<MockCertificateResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (searchCode?: string) => {
    const code = (searchCode ?? query).trim();
    if (!code) return;

    setIsLoading(true);
    setHasSearched(false);

    // Simulate lookup with explicitly fake demo data
    setTimeout(() => {
      setIsLoading(false);
      setHasSearched(true);
      setResult({
        serial: "00:00:00:00:00:00:00:00 (DEMO MẪU)",
        subject: `[MẪU THỬ GIAO DIỆN] DOANH NGHIỆP MINH HỌA - MST ${code}`,
        taxCode: code,
        representative: "NGUYỄN VĂN MẪU (DỮ LIỆU GIẢ ĐỊNH)",
        issuer: "Nacencomm Testbed CA (Môi trường giả lập)",
        validFrom: "01/01/2026 00:00:00",
        validTo: "01/01/2029 23:59:59",
        status: "demo",
        statusText: "Dữ liệu minh họa giao diện (Không có giá trị thật)",
      });
    }, 250);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm space-y-6">
      {/* Strict Demo Disclaimer Banner */}
      <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold uppercase tracking-wider text-amber-950">
            Bản Demo Giao diện — Không trả kết quả thật
          </div>
          <p className="leading-relaxed">
            Khung tra cứu dưới đây là nguyên mẫu giao diện người dùng (UI Prototype). Hệ thống chỉ hiển thị dữ liệu giả định và <strong>nghiêm ngặt không kết nối cơ sở dữ liệu chứng thư thật</strong>. Để tra cứu thông tin chứng thư số có giá trị pháp lý, Quý khách vui lòng chuyển sang cổng chính thức.
          </p>
          <div className="pt-1">
            <a
              href="https://www.ca2.vn/tra-cuu-chung-thu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline"
            >
              <span>Truy cập Cổng tra cứu chính thức của Nacencomm CA2 (ca2.vn)</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Shield className="h-4 w-4" />
          <span>Khung mô phỏng kiểm thử giao diện</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-foreground">
          Mô phỏng Giao diện Tra cứu Chứng thư số
        </h2>
        <p className="text-sm text-muted-foreground">
          Thử nghiệm luồng tìm kiếm theo Mã số thuế hoặc Serial (Dữ liệu trả về luôn là bản mẫu).
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Nhập Mã số thuế để thử nghiệm giao diện..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
          />
        </div>
        <button
          type="button"
          onClick={() => handleSearch()}
          disabled={isLoading || !query.trim()}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white font-medium text-sm hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        >
          {isLoading ? (
            <RefreshCw className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
          <span>Thử tra cứu (Demo)</span>
        </button>
      </div>

      {/* Suggested demo buttons */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
        <span>Mẫu thử:</span>
        <button
          type="button"
          onClick={() => {
            setQuery("0000000000");
            handleSearch("0000000000");
          }}
          className="px-2.5 py-1 rounded-md bg-muted hover:bg-muted/80 text-foreground font-mono transition-colors"
        >
          0000000000 (Mã số thuế mẫu)
        </button>
      </div>

      {/* Result Display */}
      {hasSearched && (
        <div className="pt-4 border-t border-border">
          {result ? (
            <div className="rounded-xl border border-amber-300 bg-amber-50/50 p-5 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <FileCheck2 className="h-5 w-5 text-amber-700 flex-shrink-0" />
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {result.subject}
                    </h3>
                    <p className="text-xs text-muted-foreground font-mono">
                      Mã số thuế thử nghiệm: {result.taxCode}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-amber-200 text-amber-950 flex-shrink-0 uppercase tracking-wide">
                  {result.statusText}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-amber-200">
                <div>
                  <span className="text-muted-foreground">Số Serial chứng thư:</span>
                  <div className="font-mono font-bold text-foreground mt-0.5 text-amber-900">
                    {result.serial}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Đơn vị cấp chứng thực:</span>
                  <div className="font-medium text-foreground mt-0.5">
                    {result.issuer}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Hiệu lực từ:</span>
                  <div className="font-medium text-foreground mt-0.5">
                    {result.validFrom}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Có giá trị đến:</span>
                  <div className="font-medium text-foreground mt-0.5">
                    {result.validTo}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-white/80 rounded-lg border border-amber-200 text-xs text-amber-900 flex items-center justify-between">
                <span>⚠️ Lưu ý: Kết quả trên là bản mẫu giả định được tạo tự động để thử nghiệm bố cục giao diện.</span>
                <a
                  href="https://nacencomm.vn/support"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-primary hover:underline shrink-0 ml-2"
                >
                  Tra cứu dữ liệu thật →
                </a>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-muted/40 p-6 text-center space-y-2">
              <AlertCircle className="h-6 w-6 text-muted-foreground mx-auto" />
              <p className="text-sm font-medium text-foreground">
                Vui lòng nhập mã số thuế để thử nghiệm giao diện
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
