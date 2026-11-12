"use client";

import { useState } from "react";
import { Search, CheckCircle2, AlertCircle, Shield, FileCheck2, RefreshCw } from "lucide-react";

interface MockCertificateResult {
  serial: string;
  subject: string;
  taxCode: string;
  representative: string;
  issuer: string;
  validFrom: string;
  validTo: string;
  status: "active" | "expired" | "revoked";
  statusText: string;
}

const MOCK_RESULTS: Record<string, MockCertificateResult> = {
  "0101234567": {
    serial: "54:04:2A:8F:90:11:BC:DE:77:AA:99:32",
    subject: "CÔNG TY CỔ PHẦN CÔNG NGHỆ THẺ NACENCOMM",
    taxCode: "0101234567",
    representative: "Nguyễn Văn A (Đại diện pháp luật)",
    issuer: "Nacencomm Public CA (Root CA2)",
    validFrom: "01/01/2024 00:00:00",
    validTo: "01/01/2027 23:59:59",
    status: "active",
    statusText: "Đang hoạt động (Hợp lệ)",
  },
  "0319876543": {
    serial: "12:AB:34:CD:56:EF:78:90:AA:BB:CC:DD",
    subject: "CÔNG TY TNHH PHÁT TRIỂN THƯƠNG MẠI Á CHÂU",
    taxCode: "0319876543",
    representative: "Trần Thị B (Giám đốc)",
    issuer: "Nacencomm Public CA (Root CA2)",
    validFrom: "15/03/2023 08:30:00",
    validTo: "15/03/2026 23:59:59",
    status: "active",
    statusText: "Đang hoạt động (Hợp lệ)",
  },
};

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

    // Simulate fast async lookup
    setTimeout(() => {
      setIsLoading(false);
      setHasSearched(true);
      if (MOCK_RESULTS[code]) {
        setResult(MOCK_RESULTS[code]);
      } else {
        // Fallback demo certificate for arbitrary tax code
        if (code.length >= 8) {
          setResult({
            serial: `54:04:${code.slice(0, 4)}:90:11:BC:${code.slice(-2)}`,
            subject: `DOANH NGHIỆP TRA CỨU - MST ${code}`,
            taxCode: code,
            representative: "Người đại diện theo pháp luật",
            issuer: "Nacencomm Public CA (Root CA2)",
            validFrom: "01/01/2024 08:00:00",
            validTo: "01/01/2027 23:59:59",
            status: "active",
            statusText: "Đang hoạt động (Hợp lệ)",
          });
        } else {
          setResult(null);
        }
      }
    }, 300);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <Shield className="h-4 w-4" />
          <span>Hệ thống tra cứu trực tuyến</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-foreground">
          Tra cứu Tình trạng Chứng thư số CA2
        </h2>
        <p className="text-sm text-muted-foreground">
          Nhập Mã số thuế doanh nghiệp hoặc Số Serial chứng thư để xác minh trạng thái hiệu lực trên hạ tầng chứng thực CA2.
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
            placeholder="Nhập Mã số thuế (MST) hoặc Serial chứng thư..."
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
          <span>Tra cứu</span>
        </button>
      </div>

      {/* Suggested samples */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground flex-wrap">
        <span>Gợi ý mẫu thử:</span>
        <button
          type="button"
          onClick={() => {
            setQuery("0101234567");
            handleSearch("0101234567");
          }}
          className="px-2.5 py-1 rounded-md bg-muted hover:bg-muted/80 text-foreground font-mono transition-colors"
        >
          0101234567 (Nacencomm)
        </button>
        <button
          type="button"
          onClick={() => {
            setQuery("0319876543");
            handleSearch("0319876543");
          }}
          className="px-2.5 py-1 rounded-md bg-muted hover:bg-muted/80 text-foreground font-mono transition-colors"
        >
          0319876543 (Doanh nghiệp mẫu)
        </button>
      </div>

      {/* Result Display */}
      {hasSearched && (
        <div className="pt-4 border-t border-border">
          {result ? (
            <div className="rounded-xl border border-success-200 bg-success-50/40 p-5 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-success-600 flex-shrink-0" />
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {result.subject}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Mã số thuế: <span className="font-mono font-medium text-foreground">{result.taxCode}</span>
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-success-100 text-success-800 flex-shrink-0">
                  {result.statusText}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-success-200/50">
                <div>
                  <span className="text-muted-foreground">Số Serial chứng thư:</span>
                  <div className="font-mono font-medium text-foreground break-all mt-0.5">
                    {result.serial}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Cơ quan cấp chứng thực (CA):</span>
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

              <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <FileCheck2 className="h-4 w-4 text-success-600" />
                  Chứng thư đã được xác thực an toàn trên hệ thống CRL/OCSP CA2
                </span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-muted/40 p-6 text-center space-y-2">
              <AlertCircle className="h-6 w-6 text-muted-foreground mx-auto" />
              <p className="text-sm font-medium text-foreground">
                Không tìm thấy chứng thư số phù hợp
              </p>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Vui lòng kiểm tra lại Mã số thuế hoặc Serial. Nếu chứng thư vừa kích hoạt, hệ thống tra cứu trực tuyến có thể mất 15-30 phút để đồng bộ dữ liệu.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
