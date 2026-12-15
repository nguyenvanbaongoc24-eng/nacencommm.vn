"use client";

import { useState, useId } from "react";
import Link from "next/link";
import {
  Calculator,
  ChevronDown,
  Building2,
  FileCheck2,
  Lock,
} from "lucide-react";
import {
  TAX_CONFIG,
  calculateGrossToNet,
  calculateNetToGross,
  SalaryBreakdown,
} from "@/lib/tax-config";

function formatVnd(amount: number): string {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function GrossNetCalculator() {
  const [calcMode, setCalcMode] = useState<"gross-to-net" | "net-to-gross">("gross-to-net");
  const [salaryInput, setSalaryInput] = useState<number>(20_000_000);
  const [dependents, setDependents] = useState<number>(0);
  const [region, setRegion] = useState<1 | 2 | 3 | 4>(1);
  const [useCustomInsurance, setUseCustomInsurance] = useState<boolean>(false);
  const [customInsuranceSalary, setCustomInsuranceSalary] = useState<number>(5_000_000);
  const [showEmployerCost, setShowEmployerCost] = useState<boolean>(false);
  const [showTaxBreakdown, setShowTaxBreakdown] = useState<boolean>(true);

  const salaryInputId = useId();
  const dependentsId = useId();
  const regionId = useId();
  const customInsId = useId();

  // Perform client-side calculation
  const breakdown: SalaryBreakdown =
    calcMode === "gross-to-net"
      ? calculateGrossToNet({
          gross: salaryInput,
          customInsuranceSalary: useCustomInsurance ? customInsuranceSalary : null,
          dependents,
          region,
        })
      : calculateNetToGross({
          net: salaryInput,
          customInsuranceSalary: useCustomInsurance ? customInsuranceSalary : null,
          dependents,
          region,
        });

  const selectedRegion = TAX_CONFIG.regionalWages.find((r) => r.region === region)!;

  return (
    <div className="space-y-8">
      {/* Privacy Badge */}
      <div className="flex items-center gap-2 p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-xs sm:text-sm">
        <Lock className="h-4 w-4 shrink-0 text-emerald-600" />
        <span>
          <strong>Bảo mật 100%:</strong> Dữ liệu bạn nhập chỉ xử lý trực tiếp trên trình duyệt của bạn (client-side), không lưu trữ hay gửi về bất kỳ máy chủ nào.
        </span>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Input Form (5 cols) */}
        <div className="lg:col-span-5 bg-card border border-border rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <Calculator className="h-5 w-5 text-primary" />
              <span>Thông tin tính toán</span>
            </h3>
            {/* Toggle Gross <-> Net */}
            <div className="inline-flex p-1 bg-muted rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setCalcMode("gross-to-net")}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  calcMode === "gross-to-net"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Gross → Net
              </button>
              <button
                type="button"
                onClick={() => setCalcMode("net-to-gross")}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  calcMode === "net-to-gross"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Net → Gross
              </button>
            </div>
          </div>

          {/* Salary Input */}
          <div className="space-y-2">
            <label htmlFor={salaryInputId} className="block text-sm font-semibold text-foreground">
              {calcMode === "gross-to-net" ? "Thu nhập Gross (VNĐ/tháng)" : "Thu nhập Net mong muốn (VNĐ/tháng)"}
            </label>
            <div className="relative">
              <input
                id={salaryInputId}
                type="number"
                min="0"
                step="500000"
                value={salaryInput || ""}
                onChange={(e) => setSalaryInput(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-4 py-2.5 rounded-xl border border-input bg-background text-foreground font-mono font-semibold text-base focus:outline-none focus:ring-2 focus:ring-primary pr-16"
                placeholder="20,000,000"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted-foreground">
                VNĐ
              </span>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[15_000_000, 20_000_000, 35_000_000, 50_000_000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSalaryInput(preset)}
                  className={`text-xs px-2.5 py-1 rounded-md border transition-colors ${
                    salaryInput === preset
                      ? "border-primary bg-primary/10 text-primary font-semibold"
                      : "border-border hover:border-primary/50 text-muted-foreground"
                  }`}
                >
                  {preset / 1_000_000} triệu
                </button>
              ))}
            </div>
          </div>

          {/* Dependents Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor={dependentsId} className="text-sm font-semibold text-foreground">
                Số người phụ thuộc (NPT)
              </label>
              <span className="text-xs text-muted-foreground">
                Giảm trừ {formatVnd(TAX_CONFIG.dependentDeduction)}/người/tháng
              </span>
            </div>
            <div className="flex items-center gap-3">
              <input
                id={dependentsId}
                type="number"
                min="0"
                max="20"
                value={dependents}
                onChange={(e) => setDependents(Math.max(0, parseInt(e.target.value, 10) || 0))}
                className="w-24 px-3 py-2 rounded-xl border border-input bg-background text-foreground font-mono font-semibold text-center focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <div className="flex gap-1">
                {[0, 1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setDependents(n)}
                    className={`w-9 h-9 rounded-lg border text-xs font-semibold transition-colors ${
                      dependents === n
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary/50 text-foreground"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Region Select */}
          <div className="space-y-2">
            <label htmlFor={regionId} className="block text-sm font-semibold text-foreground">
              Vùng áp dụng lương tối thiểu
            </label>
            <select
              id={regionId}
              value={region}
              onChange={(e) => setRegion(Number(e.target.value) as 1 | 2 | 3 | 4)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {TAX_CONFIG.regionalWages.map((r) => (
                <option key={r.region} value={r.region}>
                  {r.regionName} (Tối thiểu: {formatVnd(r.monthlyMinimum)})
                </option>
              ))}
            </select>
          </div>

          {/* Custom Insurance Salary Toggle */}
          <div className="pt-2 border-t border-border space-y-3">
            <div className="flex items-center justify-between">
              <label htmlFor="custom-ins-toggle" className="text-sm font-medium text-foreground cursor-pointer">
                Đóng bảo hiểm trên mức lương khác
              </label>
              <input
                id="custom-ins-toggle"
                type="checkbox"
                checked={useCustomInsurance}
                onChange={(e) => setUseCustomInsurance(e.target.checked)}
                className="h-4 w-4 rounded border-input text-primary focus:ring-primary cursor-pointer"
              />
            </div>

            {useCustomInsurance && (
              <div className="space-y-1.5 animate-fadeIn">
                <label htmlFor={customInsId} className="text-xs text-muted-foreground">
                  Mức lương đóng BH (tối đa {formatVnd(TAX_CONFIG.maxBhxhSalary)})
                </label>
                <div className="relative">
                  <input
                    id={customInsId}
                    type="number"
                    min={selectedRegion.monthlyMinimum}
                    max={TAX_CONFIG.maxBhxhSalary}
                    step="500000"
                    value={customInsuranceSalary}
                    onChange={(e) => setCustomInsuranceSalary(Number(e.target.value) || 0)}
                    className="w-full px-3 py-2 rounded-xl border border-input bg-background text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary pr-14"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
                    VNĐ
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Output Summary & Detail Breakdown (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Results Card */}
          <div className="bg-gradient-to-br from-primary/10 via-card to-background border-2 border-primary/20 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border/80">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {calcMode === "gross-to-net" ? "Lương Thực Nhận (Net)" : "Lương Thỏa Thuận (Gross)"}
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-foreground font-mono mt-1">
                  {formatVnd(calcMode === "gross-to-net" ? breakdown.net : breakdown.gross)}
                </div>
              </div>
              <div className="sm:text-right">
                <span className="text-xs font-semibold text-muted-foreground">
                  {calcMode === "gross-to-net" ? "Lương Gross ban đầu" : "Lương Net nhận về"}
                </span>
                <div className="text-lg font-bold text-foreground font-mono">
                  {formatVnd(calcMode === "gross-to-net" ? breakdown.gross : breakdown.net)}
                </div>
              </div>
            </div>

            {/* Metric Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5">
              <div className="p-3 bg-card/80 border border-border rounded-xl">
                <div className="text-[11px] text-muted-foreground font-medium">Bảo hiểm NLĐ (10.5%)</div>
                <div className="text-sm font-bold text-foreground font-mono mt-0.5">
                  {formatVnd(breakdown.totalEmployeeInsurance)}
                </div>
              </div>
              <div className="p-3 bg-card/80 border border-border rounded-xl">
                <div className="text-[11px] text-muted-foreground font-medium">Giảm trừ gia cảnh</div>
                <div className="text-sm font-bold text-foreground font-mono mt-0.5">
                  {formatVnd(breakdown.totalDeduction)}
                </div>
              </div>
              <div className="p-3 bg-card/80 border border-border rounded-xl">
                <div className="text-[11px] text-muted-foreground font-medium">Thu nhập tính thuế</div>
                <div className="text-sm font-bold text-foreground font-mono mt-0.5">
                  {formatVnd(breakdown.taxableIncome)}
                </div>
              </div>
              <div className="p-3 bg-card/80 border border-border rounded-xl">
                <div className="text-[11px] text-muted-foreground font-medium">Thuế TNCN nộp</div>
                <div className="text-sm font-bold text-rose-600 font-mono mt-0.5">
                  {formatVnd(breakdown.totalTax)}
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Breakdown Tabs / Accordions */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-5">
            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">
              Chi tiết các khoản khấu trừ (Người lao động)
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="py-2.5 font-semibold">Khoản mục</th>
                    <th className="py-2.5 font-semibold text-center">Tỷ lệ</th>
                    <th className="py-2.5 font-semibold text-right">Số tiền</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  <tr>
                    <td className="py-2.5 font-medium text-foreground">Lương Gross</td>
                    <td className="py-2.5 text-center text-muted-foreground">—</td>
                    <td className="py-2.5 text-right font-mono font-semibold">{formatVnd(breakdown.gross)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-foreground">Bảo hiểm xã hội (BHXH)</td>
                    <td className="py-2.5 text-center text-muted-foreground">8.0%</td>
                    <td className="py-2.5 text-right font-mono text-rose-600">-{formatVnd(breakdown.employeeBhxh)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-foreground">Bảo hiểm y tế (BHYT)</td>
                    <td className="py-2.5 text-center text-muted-foreground">1.5%</td>
                    <td className="py-2.5 text-right font-mono text-rose-600">-{formatVnd(breakdown.employeeBhyt)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-foreground">Bảo hiểm thất nghiệp (BHTN)</td>
                    <td className="py-2.5 text-center text-muted-foreground">1.0%</td>
                    <td className="py-2.5 text-right font-mono text-rose-600">-{formatVnd(breakdown.employeeBhtn)}</td>
                  </tr>
                  <tr className="bg-muted/30">
                    <td className="py-2.5 font-semibold text-foreground">Thu nhập trước thuế</td>
                    <td className="py-2.5 text-center text-muted-foreground">—</td>
                    <td className="py-2.5 text-right font-mono font-semibold">{formatVnd(breakdown.preTaxIncome)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-foreground">Giảm trừ bản thân người nộp thuế</td>
                    <td className="py-2.5 text-center text-muted-foreground">—</td>
                    <td className="py-2.5 text-right font-mono text-emerald-700">
                      -{formatVnd(breakdown.personalDeduction)}
                    </td>
                  </tr>
                  {breakdown.dependentDeduction > 0 && (
                    <tr>
                      <td className="py-2.5 text-foreground">Giảm trừ {dependents} người phụ thuộc</td>
                      <td className="py-2.5 text-center text-muted-foreground">—</td>
                      <td className="py-2.5 text-right font-mono text-emerald-700">
                        -{formatVnd(breakdown.dependentDeduction)}
                      </td>
                    </tr>
                  )}
                  <tr className="bg-muted/30">
                    <td className="py-2.5 font-semibold text-foreground">Thu nhập tính thuế TNCN</td>
                    <td className="py-2.5 text-center text-muted-foreground">—</td>
                    <td className="py-2.5 text-right font-mono font-semibold">{formatVnd(breakdown.taxableIncome)}</td>
                  </tr>
                  <tr className="bg-rose-50/50">
                    <td className="py-2.5 font-bold text-rose-800">Thuế thu nhập cá nhân (TNCN)</td>
                    <td className="py-2.5 text-center text-muted-foreground">Lũy tiến</td>
                    <td className="py-2.5 text-right font-mono font-bold text-rose-600">
                      -{formatVnd(breakdown.totalTax)}
                    </td>
                  </tr>
                  <tr className="bg-primary/5 font-bold text-primary">
                    <td className="py-3 text-base">LƯƠNG THỰC NHẬN (NET)</td>
                    <td className="py-3 text-center">—</td>
                    <td className="py-3 text-right font-mono text-lg">{formatVnd(breakdown.net)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 7-Tier Tax Breakdown Toggle */}
            <div className="pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => setShowTaxBreakdown(!showTaxBreakdown)}
                className="w-full flex items-center justify-between text-xs font-semibold text-muted-foreground hover:text-foreground py-1"
              >
                <span>Xem phân bổ chi tiết thuế TNCN theo từng bậc (Bậc 1 đến Bậc 7)</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showTaxBreakdown ? "rotate-180" : ""}`} />
              </button>

              {showTaxBreakdown && (
                <div className="mt-3 overflow-x-auto animate-fadeIn">
                  <table className="w-full text-xs text-left">
                    <thead>
                      <tr className="bg-muted text-muted-foreground">
                        <th className="p-2">Bậc</th>
                        <th className="p-2">Thu nhập chịu thuế</th>
                        <th className="p-2 text-center">Thuế suất</th>
                        <th className="p-2 text-right">Tiền thuế nộp</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {TAX_CONFIG.progressiveBrackets.map((b) => {
                        const tierResult = breakdown.taxByTier.find((t) => t.tier === b.tier);
                        const tierTax = tierResult ? tierResult.taxAmount : 0;
                        const tierAmount = tierResult ? tierResult.taxableAmount : 0;
                        return (
                          <tr key={b.tier} className={tierTax > 0 ? "bg-amber-50/40" : ""}>
                            <td className="p-2 font-medium">Bậc {b.tier}</td>
                            <td className="p-2 font-mono">
                              {tierAmount > 0
                                ? formatVnd(tierAmount)
                                : b.maxMonthly
                                ? `${formatVnd(b.minMonthly)} - ${formatVnd(b.maxMonthly)}`
                                : `Trên ${formatVnd(b.minMonthly)}`}
                            </td>
                            <td className="p-2 text-center font-semibold">{b.rate * 100}%</td>
                            <td className="p-2 text-right font-mono font-semibold">
                              {tierTax > 0 ? formatVnd(tierTax) : "0 ₫"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Employer Cost Toggle */}
            <div className="pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => setShowEmployerCost(!showEmployerCost)}
                className="w-full flex items-center justify-between text-xs font-semibold text-muted-foreground hover:text-foreground py-1"
              >
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-primary" />
                  <span>Xem chi phí Người sử dụng lao động (Doanh nghiệp) phải chi trả</span>
                </span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showEmployerCost ? "rotate-180" : ""}`} />
              </button>

              {showEmployerCost && (
                <div className="mt-3 p-4 bg-muted/40 rounded-xl space-y-3 animate-fadeIn text-xs sm:text-sm">
                  <div className="flex justify-between items-center pb-2 border-b border-border">
                    <span className="font-semibold text-foreground">Tổng ngân sách DN chi trả:</span>
                    <span className="font-mono font-bold text-primary text-base">
                      {formatVnd(breakdown.totalEmployerCost)}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-muted-foreground text-xs">
                    <div className="flex justify-between">
                      <span>Lương Gross chi trả:</span>
                      <span className="font-mono">{formatVnd(breakdown.gross)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>BHXH doanh nghiệp đóng (17%):</span>
                      <span className="font-mono">{formatVnd(breakdown.employerBhxh)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>BHYT doanh nghiệp đóng (3%):</span>
                      <span className="font-mono">{formatVnd(breakdown.employerBhyt)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>BHTN doanh nghiệp đóng (1%):</span>
                      <span className="font-mono">{formatVnd(breakdown.employerBhtn)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>BHTNLĐ-BNN đóng (0.5%):</span>
                      <span className="font-mono">{formatVnd(breakdown.employerBhtnld)}</span>
                    </div>
                    <div className="flex justify-between pt-1 font-semibold text-foreground border-t border-border/60">
                      <span>Tổng bảo hiểm DN đóng (21.5%):</span>
                      <span className="font-mono text-rose-700">+{formatVnd(breakdown.totalEmployerInsurance)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cross-Product Recommendation CTA */}
      <div className="p-6 bg-slate-900 text-white rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/20 text-sky-300 text-xs font-semibold">
            <FileCheck2 className="h-3.5 w-3.5" />
            <span>Tự động hóa kê khai bảo hiểm cho doanh nghiệp</span>
          </div>
          <h4 className="text-lg font-bold text-white">
            Nộp hồ sơ BHXH điện tử & Ký số tờ khai tức thì cùng Nacencomm
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Phần mềm CA2 eBHXH kết nối trực tiếp cổng Bảo hiểm Xã hội Việt Nam, tích hợp chữ ký số Token & Remote Signing giúp kế toán xử lý hồ sơ tăng giảm lao động chỉ trong 3 phút.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            href="/product/ke-khai-bao-hiem-xa-hoi"
            className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-semibold transition-colors text-center shadow-sm"
          >
            Khám phá CA2 eBHXH
          </Link>
          <Link
            href="/quote"
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors text-center border border-white/20"
          >
            Tư vấn báo giá
          </Link>
        </div>
      </div>
    </div>
  );
}
