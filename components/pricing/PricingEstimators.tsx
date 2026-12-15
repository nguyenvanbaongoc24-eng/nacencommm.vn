"use client";

import { useId, useState } from "react";
import { Calculator, ArrowRight } from "lucide-react";
import {
  EInvoiceLine,
  estimateCa2SpPlan,
  estimateEInvoicePlan,
  formatVnd,
} from "@/data/pricing";
import { trackEvent } from "@/lib/analytics";
import { CodeChip } from "@/components/ui/CodeChip";
import { AnimatedPrice } from "./AnimatedPrice";

interface ContractEstimatorProps {
  onSelectQuote: (productSlug: string, note: string) => void;
}

export function ContractEstimator({ onSelectQuote }: ContractEstimatorProps) {
  const uid = useId();
  const [volume, setVolume] = useState<number>(300);
  const result = estimateCa2SpPlan(volume);

  const handleVolumeChange = (next: number) => {
    const clamped = Math.max(1, Math.min(15_000, Math.floor(next || 1)));
    setVolume(clamped);
    trackEvent("pricing_estimator_use", {
      group_id: "e-contract",
      plan_id: estimateCa2SpPlan(clamped).plan.id,
      estimated_volume: clamped,
    });
  };

  return (
    <div
      className="rounded-2xl border border-navy/12 bg-card p-6 shadow-[0_1px_2px_rgba(10,27,61,0.05)]"
      data-testid="contract-estimator"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary-700">
            <Calculator className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            <span>Ước tính gói CA2 Sign Platform theo số lượng hợp đồng/năm</span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex-1">
              <label htmlFor={`${uid}-slider`} className="sr-only">
                Kéo chọn số lượng hợp đồng mỗi năm
              </label>
              <input
                id={`${uid}-slider`}
                type="range"
                min={10}
                max={12000}
                step={10}
                value={Math.min(12000, volume)}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-primary"
              />
              <div className="mt-2 flex justify-between text-xs text-muted-foreground tabular-nums">
                <span>10 HĐ</span>
                <span>1.000 HĐ</span>
                <span>5.000 HĐ</span>
                <span>10.000+ HĐ</span>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:w-44">
              <label htmlFor={`${uid}-input`} className="sr-only">
                Nhập số lượng hợp đồng mỗi năm
              </label>
              <input
                id={`${uid}-input`}
                type="number"
                min={1}
                max={100000}
                value={volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="min-h-[44px] w-full rounded-xl border border-input bg-background px-3 text-sm font-semibold text-foreground tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <span className="text-xs font-medium text-muted-foreground shrink-0">
                HĐ/năm
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-navy/12 bg-paper p-4 sm:min-w-[310px]">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-muted-foreground">Gói phù hợp</span>
            <div
              className="flex items-center gap-2"
              data-testid="contract-estimator-plan"
            >
              <CodeChip code={result.plan.name} />
              <span className="text-sm font-bold text-foreground tabular-nums">
                {result.plan.quantityLabel}
              </span>
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-3">
            <span className="text-xs font-medium text-muted-foreground">Chi phí niêm yết</span>
            {result.requiresContact || result.plan.totalPrice === null ? (
              <span className="text-lg font-extrabold text-primary-700">
                {result.plan.contactLabel || "Liên hệ tư vấn"}
              </span>
            ) : result.plan.totalPrice === 0 ? (
              <span className="text-lg font-extrabold text-primary-700">
                Miễn phí (vĩnh viễn)
              </span>
            ) : (
              <AnimatedPrice
                value={result.plan.totalPrice}
                className="text-xl font-extrabold text-foreground"
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-navy/10 pt-2 text-xs text-muted-foreground">
            <span className="tabular-nums">
              {result.requiresContact
                ? "Không chịu VAT · Liên hệ xác nhận"
                : result.plan.unitPrice === 0
                  ? "0đ/HĐ · Không chịu VAT"
                  : `${formatVnd(result.plan.unitPrice)}/HĐ · Không chịu VAT`}
            </span>
            <button
              type="button"
              onClick={() =>
                onSelectQuote(
                  "nen-tang-ky-so",
                  `Quan tâm gói Hợp đồng điện tử ${result.plan.name} (ước tính ${volume.toLocaleString("vi-VN")} HĐ/năm).`
                )
              }
              className="inline-flex min-h-[44px] items-center gap-1 rounded-xl px-2.5 text-xs font-semibold text-primary-700 hover:bg-primary/10 transition-colors shrink-0"
            >
              <span>Nhận báo giá</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InvoiceEstimatorProps {
  line: EInvoiceLine;
  onSelectQuote: (productSlug: string, note: string) => void;
}

const INVOICE_LINE_CONFIG: Record<
  EInvoiceLine,
  { label: string; min: number; max: number; step: number; ticks: string[] }
> = {
  einvoice: {
    label: "CA2-eInvoice",
    min: 100,
    max: 12000,
    step: 100,
    ticks: ["300", "1.000", "5.000", "10.000+"],
  },
  mtt: {
    label: "Hóa đơn máy tính tiền (MTT)",
    min: 1000,
    max: 55000,
    step: 1000,
    ticks: ["5.000", "10.000", "20.000", "50.000+"],
  },
  ivm: {
    label: "Quản lý HĐ đầu vào CA2-IVM",
    min: 100,
    max: 11000,
    step: 100,
    ticks: ["100", "1.000", "5.000", "10.000"],
  },
};

export function InvoiceEstimator({ line, onSelectQuote }: InvoiceEstimatorProps) {
  const uid = useId();
  const cfg = INVOICE_LINE_CONFIG[line];
  const [volumes, setVolumes] = useState<Record<EInvoiceLine, number>>({
    einvoice: 1000,
    mtt: 10000,
    ivm: 1000,
  });

  const volume = volumes[line];
  const result = estimateEInvoicePlan(line, volume);

  const handleVolumeChange = (next: number) => {
    const clamped = Math.max(1, Math.min(200_000, Math.floor(next || 1)));
    setVolumes((prev) => ({ ...prev, [line]: clamped }));
    trackEvent("pricing_estimator_use", {
      group_id: "e-invoice",
      tab_name: line,
      plan_id: estimateEInvoicePlan(line, clamped).plan.id,
      estimated_volume: clamped,
    });
  };

  return (
    <div
      className="rounded-2xl border border-navy/12 bg-card p-6 shadow-[0_1px_2px_rgba(10,27,61,0.05)]"
      data-testid="invoice-estimator"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary-700">
            <Calculator className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
            <span>Ước tính gói {cfg.label} theo số hóa đơn/năm</span>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex-1">
              <label htmlFor={`${uid}-inv-slider`} className="sr-only">
                Kéo chọn số lượng hóa đơn mỗi năm
              </label>
              <input
                id={`${uid}-inv-slider`}
                type="range"
                min={cfg.min}
                max={cfg.max}
                step={cfg.step}
                value={Math.min(cfg.max, volume)}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-primary"
              />
              <div className="mt-2 flex justify-between text-xs text-muted-foreground tabular-nums">
                {cfg.ticks.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:w-44">
              <label htmlFor={`${uid}-inv-input`} className="sr-only">
                Nhập số lượng hóa đơn mỗi năm
              </label>
              <input
                id={`${uid}-inv-input`}
                type="number"
                min={1}
                max={500000}
                value={volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="min-h-[44px] w-full rounded-xl border border-input bg-background px-3 text-sm font-semibold text-foreground tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <span className="text-xs font-medium text-muted-foreground shrink-0">
                tờ/năm
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-xl border border-navy/12 bg-paper p-4 sm:min-w-[310px]">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-muted-foreground">Gói đề xuất</span>
            <span data-testid="invoice-estimator-plan">
              <CodeChip code={result.plan.name} />
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-3">
            <span className="text-xs font-medium text-muted-foreground">
              {result.plan.setupFee > 0
                ? "Tổng thanh toán (gồm khởi tạo)"
                : "Chi phí theo năm"}
            </span>
            {result.requiresContact || result.plan.totalPayment === null ? (
              <span className="text-lg font-extrabold text-primary-700">
                {result.plan.contactLabel || "Liên hệ tư vấn"}
              </span>
            ) : (
              <AnimatedPrice
                value={result.plan.totalPayment}
                className="text-xl font-extrabold text-foreground"
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-navy/10 pt-2 text-xs text-muted-foreground">
            <span className="tabular-nums">
              {result.requiresContact
                ? "Không chịu VAT · Liên hệ xác nhận"
                : `${formatVnd(result.plan.unitPrice)}/tờ · Không chịu VAT`}
            </span>
            <button
              type="button"
              onClick={() =>
                onSelectQuote(
                  "hoa-don-dien-tu",
                  `Quan tâm gói ${result.plan.name} (${cfg.label}, ước tính ${volume.toLocaleString("vi-VN")} hóa đơn/năm).`
                )
              }
              className="inline-flex min-h-[44px] items-center gap-1 rounded-xl px-2.5 text-xs font-semibold text-primary-700 hover:bg-primary/10 transition-colors shrink-0"
            >
              <span>Nhận báo giá</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
