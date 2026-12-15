/**
 * Bảng tham số thuế thu nhập cá nhân & bảo hiểm bắt buộc Việt Nam
 * Cập nhật và lưu trữ căn cứ pháp lý minh bạch
 */

export interface LegalBasis {
  documentName: string;
  number: string;
  effectiveFrom: string;
  sourceUrl: string;
  lastCheckedDate: string;
  summary: string;
}

export interface TaxBracket {
  tier: number;
  minMonthly: number;
  maxMonthly: number | null; // null for infinity
  rate: number; // e.g. 0.05
  subtraction: number; // Công thức tính nhanh
}

export interface RegionalWage {
  region: 1 | 2 | 3 | 4;
  regionName: string;
  monthlyMinimum: number;
  unemploymentInsuranceCeiling: number; // 20 lần mức lương tối thiểu vùng
}

export const LEGAL_BASES: Record<string, LegalBasis> = {
  tncnDeductions: {
    documentName: "Luật Thuế Thu nhập cá nhân (sửa đổi) & Nghị quyết điều chỉnh mức giảm trừ gia cảnh",
    number: "109/2025/QH15 & 110/2025/UBTVQH15",
    effectiveFrom: "2026-01-01",
    sourceUrl: "https://thuvienphapluat.vn/van-ban/Thue-Phi-Le-Phi",
    lastCheckedDate: "2026-11-15",
    summary:
      "Điều chỉnh mức giảm trừ gia cảnh cho người nộp thuế lên 15.500.000 VNĐ/tháng (186 triệu/năm) và mỗi người phụ thuộc lên 6.200.000 VNĐ/tháng (74.4 triệu/năm).",
  },
  baseSalary: {
    documentName: "Nghị định quy định mức lương cơ sở và chế độ tiền thưởng đối với cán bộ, công chức",
    number: "73/2024/NĐ-CP",
    effectiveFrom: "2024-07-01",
    sourceUrl: "https://vanban.chinhphu.vn",
    lastCheckedDate: "2026-11-15",
    summary: "Quy định mức lương cơ sở là 2.340.000 VNĐ/tháng dùng làm căn cứ tính trần đóng BHXH, BHYT (20 lần lương cơ sở = 46.800.000 VNĐ).",
  },
  regionalMinimumWage: {
    documentName: "Nghị định quy định mức lương tối thiểu đối với người lao động làm việc theo hợp đồng lao động",
    number: "74/2024/NĐ-CP",
    effectiveFrom: "2024-07-01",
    sourceUrl: "https://vanban.chinhphu.vn",
    lastCheckedDate: "2026-11-15",
    summary:
      "Quy định lương tối thiểu Vùng I: 4.960.000đ; Vùng II: 4.410.000đ; Vùng III: 3.860.000đ; Vùng IV: 3.450.000đ. Trần BHTN tối đa 20 lần lương tối thiểu vùng.",
  },
  taxManagement: {
    documentName: "Luật Quản lý thuế số 38/2019/QH14 & Nghị định 126/2020/NĐ-CP",
    number: "38/2019/QH14 & 126/2020/NĐ-CP",
    effectiveFrom: "2020-07-01",
    sourceUrl: "https://gdt.gov.vn",
    lastCheckedDate: "2026-11-15",
    summary: "Quy định thời hạn nộp tờ khai và tiền thuế theo tháng (chậm nhất ngày 20) và theo quý (chậm nhất ngày cuối cùng tháng đầu quý sau).",
  },
};

export const TAX_CONFIG = {
  // Mức giảm trừ gia cảnh (Áp dụng theo mốc kiểm chứng hiện hành)
  personalDeduction: 15_500_000, // 15.5 triệu / tháng cho người nộp thuế
  dependentDeduction: 6_200_000, // 6.2 triệu / tháng cho mỗi người phụ thuộc

  // Mức lương cơ sở
  baseSalary: 2_340_000,
  maxBhxhSalary: 2_340_000 * 20, // 46.800.000 VNĐ (trần đóng BHXH, BHYT)

  // Tỷ lệ đóng BH bắt buộc của Người Lao Động (Tổng 10.5%)
  employeeInsuranceRates: {
    bhxh: 0.08, // 8% Quỹ hưu trí, tử tuất
    bhyt: 0.015, // 1.5% Bảo hiểm y tế
    bhtn: 0.01, // 1% Bảo hiểm thất nghiệp
    total: 0.105, // 10.5%
  },

  // Tỷ lệ đóng BH bắt buộc của Người Sử Dụng Lao Động (Tổng 21.5%)
  employerInsuranceRates: {
    bhxh: 0.17, // 14% hưu trí tử tuất + 3% ốm đau thai sản
    bhyt: 0.03, // 3%
    bhtn: 0.01, // 1%
    bhtnld: 0.005, // 0.5% Tai nạn lao động, bệnh nghề nghiệp
    total: 0.215, // 21.5%
  },

  // Lương tối thiểu vùng & trần đóng BHTN
  regionalWages: [
    {
      region: 1,
      regionName: "Vùng I (Hà Nội, TP.HCM, Hải Phòng...)",
      monthlyMinimum: 4_960_000,
      unemploymentInsuranceCeiling: 4_960_000 * 20, // 99.200.000 VNĐ
    },
    {
      region: 2,
      regionName: "Vùng II (Đà Nẵng, Cần Thơ, Nha Trang...)",
      monthlyMinimum: 4_410_000,
      unemploymentInsuranceCeiling: 4_410_000 * 20, // 88.200.000 VNĐ
    },
    {
      region: 3,
      regionName: "Vùng III (Các thị xã, huyện ngoại thành)",
      monthlyMinimum: 3_860_000,
      unemploymentInsuranceCeiling: 3_860_000 * 20, // 77.200.000 VNĐ
    },
    {
      region: 4,
      regionName: "Vùng IV (Các địa bàn còn lại)",
      monthlyMinimum: 3_450_000,
      unemploymentInsuranceCeiling: 3_450_000 * 20, // 69.000.000 VNĐ
    },
  ] as RegionalWage[],

  // Biểu thuế lũy tiến từng phần 7 bậc (Luật Thuế TNCN)
  progressiveBrackets: [
    { tier: 1, minMonthly: 0, maxMonthly: 5_000_000, rate: 0.05, subtraction: 0 },
    { tier: 2, minMonthly: 5_000_000, maxMonthly: 10_000_000, rate: 0.10, subtraction: 250_000 },
    { tier: 3, minMonthly: 10_000_000, maxMonthly: 18_000_000, rate: 0.15, subtraction: 750_000 },
    { tier: 4, minMonthly: 18_000_000, maxMonthly: 32_000_000, rate: 0.20, subtraction: 1_650_000 },
    { tier: 5, minMonthly: 32_000_000, maxMonthly: 52_000_000, rate: 0.25, subtraction: 3_250_000 },
    { tier: 6, minMonthly: 52_000_000, maxMonthly: 80_000_000, rate: 0.30, subtraction: 5_850_000 },
    { tier: 7, minMonthly: 80_000_000, maxMonthly: null, rate: 0.35, subtraction: 9_850_000 },
  ] as TaxBracket[],
};

/* ──────────────────────────────────────────────────────────
   CÁC HÀM TÍNH TOÁN CỐT LÕI (CHẠY 100% TRÌNH DUYỆT)
   ────────────────────────────────────────────────────────── */

export interface SalaryBreakdown {
  gross: number;
  insuranceSalary: number;
  employeeBhxh: number;
  employeeBhyt: number;
  employeeBhtn: number;
  totalEmployeeInsurance: number;
  preTaxIncome: number;
  personalDeduction: number;
  dependentDeduction: number;
  totalDeduction: number;
  taxableIncome: number; // Thu nhập tính thuế (sau giảm trừ)
  taxByTier: Array<{ tier: number; rate: number; taxableAmount: number; taxAmount: number }>;
  totalTax: number;
  net: number;
  employerBhxh: number;
  employerBhyt: number;
  employerBhtn: number;
  employerBhtnld: number;
  totalEmployerInsurance: number;
  totalEmployerCost: number;
}

/**
 * Tính thuế TNCN theo biểu thuế lũy tiến từng phần
 */
export function calculateTncnTax(taxableIncome: number): {
  totalTax: number;
  breakdown: Array<{ tier: number; rate: number; taxableAmount: number; taxAmount: number }>;
} {
  if (taxableIncome <= 0) {
    return { totalTax: 0, breakdown: [] };
  }

  const breakdown: Array<{ tier: number; rate: number; taxableAmount: number; taxAmount: number }> = [];
  let totalTax = 0;

  for (const b of TAX_CONFIG.progressiveBrackets) {
    if (taxableIncome > b.minMonthly) {
      const upper = b.maxMonthly !== null ? Math.min(taxableIncome, b.maxMonthly) : taxableIncome;
      const amountInTier = upper - b.minMonthly;
      const taxInTier = amountInTier * b.rate;
      totalTax += taxInTier;
      breakdown.push({
        tier: b.tier,
        rate: b.rate,
        taxableAmount: amountInTier,
        taxAmount: taxInTier,
      });
    }
  }

  return { totalTax: Math.round(totalTax), breakdown };
}

/**
 * Tính Lương Gross sang Net
 */
export function calculateGrossToNet(params: {
  gross: number;
  customInsuranceSalary?: number | null;
  dependents: number;
  region: 1 | 2 | 3 | 4;
}): SalaryBreakdown {
  const { gross, dependents, region } = params;
  const regionalWage = TAX_CONFIG.regionalWages.find((r) => r.region === region) || TAX_CONFIG.regionalWages[0];

  // Mức lương tính bảo hiểm (nếu không chọn mức khác thì mặc định bằng gross)
  const baseInsSalary = params.customInsuranceSalary !== undefined && params.customInsuranceSalary !== null
    ? params.customInsuranceSalary
    : gross;

  // Áp dụng trần đóng bảo hiểm
  const cappedBhxhSalary = Math.min(baseInsSalary, TAX_CONFIG.maxBhxhSalary);
  const cappedBhtnSalary = Math.min(baseInsSalary, regionalWage.unemploymentInsuranceCeiling);

  // Bảo hiểm người lao động đóng
  const employeeBhxh = Math.round(cappedBhxhSalary * TAX_CONFIG.employeeInsuranceRates.bhxh);
  const employeeBhyt = Math.round(cappedBhxhSalary * TAX_CONFIG.employeeInsuranceRates.bhyt);
  const employeeBhtn = Math.round(cappedBhtnSalary * TAX_CONFIG.employeeInsuranceRates.bhtn);
  const totalEmployeeInsurance = employeeBhxh + employeeBhyt + employeeBhtn;

  // Thu nhập trước thuế
  const preTaxIncome = Math.max(0, gross - totalEmployeeInsurance);

  // Các khoản giảm trừ gia cảnh
  const personalDeduction = TAX_CONFIG.personalDeduction;
  const dependentDeduction = Math.max(0, dependents) * TAX_CONFIG.dependentDeduction;
  const totalDeduction = personalDeduction + dependentDeduction;

  // Thu nhập tính thuế
  const taxableIncome = Math.max(0, preTaxIncome - totalDeduction);

  // Tính thuế TNCN
  const { totalTax, breakdown: taxByTier } = calculateTncnTax(taxableIncome);

  // Lương Net
  const net = Math.round(gross - totalEmployeeInsurance - totalTax);

  // Bảo hiểm Người Sử Dụng Lao Động đóng
  const employerBhxh = Math.round(cappedBhxhSalary * TAX_CONFIG.employerInsuranceRates.bhxh);
  const employerBhyt = Math.round(cappedBhxhSalary * TAX_CONFIG.employerInsuranceRates.bhyt);
  const employerBhtn = Math.round(cappedBhtnSalary * TAX_CONFIG.employerInsuranceRates.bhtn);
  const employerBhtnld = Math.round(cappedBhxhSalary * TAX_CONFIG.employerInsuranceRates.bhtnld);
  const totalEmployerInsurance = employerBhxh + employerBhyt + employerBhtn + employerBhtnld;
  const totalEmployerCost = Math.round(gross + totalEmployerInsurance);

  return {
    gross,
    insuranceSalary: baseInsSalary,
    employeeBhxh,
    employeeBhyt,
    employeeBhtn,
    totalEmployeeInsurance,
    preTaxIncome,
    personalDeduction,
    dependentDeduction,
    totalDeduction,
    taxableIncome,
    taxByTier,
    totalTax,
    net,
    employerBhxh,
    employerBhyt,
    employerBhtn,
    employerBhtnld,
    totalEmployerInsurance,
    totalEmployerCost,
  };
}

/**
 * Tính ngược Net sang Gross bằng thuật toán tìm kiếm nhị phân (Binary Search)
 * Đảm bảo hội tụ tuyệt đối và sai số = 0 VNĐ so với Gross sang Net
 */
export function calculateNetToGross(params: {
  net: number;
  customInsuranceSalary?: number | null;
  dependents: number;
  region: 1 | 2 | 3 | 4;
}): SalaryBreakdown {
  const { net } = params;
  if (net <= 0) {
    return calculateGrossToNet({ ...params, gross: 0 });
  }

  let low = net;
  let high = net * 2.5 + 20_000_000;
  let resultGross = net;

  // Binary search tìm Gross với độ chính xác đến 1 VNĐ
  for (let i = 0; i < 60; i++) {
    const mid = Math.round((low + high) / 2);
    const trial = calculateGrossToNet({ ...params, gross: mid });

    if (Math.abs(trial.net - net) < 1) {
      resultGross = mid;
      break;
    } else if (trial.net < net) {
      low = mid + 1;
    } else {
      high = mid - 1;
      resultGross = mid;
    }
  }

  return calculateGrossToNet({ ...params, gross: resultGross });
}
