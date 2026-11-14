"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Compass,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Calculator,
} from "lucide-react";
import recommendationData from "@/data/mock/recommendation-rules.json";

interface QuestionOption {
  value: string;
  label: string;
  subtext: string;
}

interface Question {
  id: string;
  question: string;
  description: string;
  options: QuestionOption[];
}

interface RecommendationRule {
  condition?: Record<string, string>;
  default?: boolean;
  resultProductSlug: string;
  productName: string;
  rationale: string;
  highlightFeatures: string[];
}

export function SolutionAdvisorWizard() {
  const { questions, rules } = recommendationData as {
    questions: Question[];
    rules: RecommendationRule[];
  };

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<RecommendationRule | null>(null);

  const totalSteps = questions.length;
  const isCompleted = currentStep >= totalSteps && result !== null;

  const handleSelectOption = (questionId: string, optionValue: string) => {
    const updatedAnswers = { ...answers, [questionId]: optionValue };
    setAnswers(updatedAnswers);

    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Evaluate rules
      let matchedRule: RecommendationRule | null = null;

      for (const rule of rules) {
        if (rule.default) continue;
        if (rule.condition) {
          const isMatch = Object.entries(rule.condition).every(
            ([key, val]) => updatedAnswers[key] === val
          );
          if (isMatch) {
            matchedRule = rule;
            break;
          }
        }
      }

      if (!matchedRule) {
        matchedRule = rules.find((r) => r.default) || rules[0];
      }

      setResult(matchedRule);
      setCurrentStep(totalSteps);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setResult(null);
  };

  const currentQuestion = questions[currentStep];

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress Bar & Header */}
      {!isCompleted && (
        <div className="mb-8 space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span className="flex items-center gap-1.5 text-primary">
              <Compass className="h-4 w-4" />
              <span>Khảo sát nhu cầu</span>
            </span>
            <span>Bước {currentStep + 1} / {totalSteps}</span>
          </div>

          <div
            className="h-2 w-full rounded-full bg-surface border border-border overflow-hidden"
            role="progressbar"
            aria-valuenow={currentStep + 1}
            aria-valuemin={1}
            aria-valuemax={totalSteps}
            aria-label="Tiến trình khảo sát giải pháp"
          >
            <div
              className="h-full bg-primary transition-all duration-300 rounded-full"
              style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Main Interactive Questionnaire Box */}
      {!isCompleted && currentQuestion && (
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-sm space-y-6 animate-in fade-in-50 duration-200">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight leading-snug">
              {currentQuestion.question}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {currentQuestion.description}
            </p>
          </div>

          {/* Options Grid */}
          <div className="space-y-3" role="radiogroup" aria-label={currentQuestion.question}>
            {currentQuestion.options.map((option) => {
              const isSelected = answers[currentQuestion.id] === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelectOption(currentQuestion.id, option.value)}
                  role="radio"
                  aria-checked={isSelected}
                  className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-150 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary ${
                    isSelected
                      ? "border-primary bg-primary-50/40 ring-1 ring-primary shadow-xs"
                      : "border-border bg-white hover:border-primary/40 hover:bg-surface"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="text-sm sm:text-base font-bold text-foreground">
                      {option.label}
                    </div>
                    <div className="text-xs text-muted-foreground leading-relaxed">
                      {option.subtext}
                    </div>
                  </div>

                  <div
                    className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-surface"
                    }`}
                  >
                    {isSelected && <div className="h-2 w-2 rounded-full bg-white" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="pt-4 border-t border-border flex items-center justify-between">
            {currentStep > 0 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-surface transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Quay lại câu trước</span>
              </button>
            ) : (
              <div />
            )}

            <div className="text-[11px] text-muted-foreground">
              Chọn một phương án để tự động tiếp tục
            </div>
          </div>
        </div>
      )}

      {/* Result Display Box */}
      {isCompleted && result && (
        <div
          role="region"
          aria-label="Kết quả đề xuất giải pháp"
          className="rounded-2xl border border-primary/40 bg-gradient-to-b from-primary-50/30 to-white p-6 sm:p-10 shadow-lg space-y-8 animate-in zoom-in-95 duration-200"
        >
          {/* Header Result */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold border border-primary/20">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>GỢI Ý GIẢI PHÁP TỐI ƯU CHO BẠN</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              {result.productName}
            </h2>

            <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed bg-white/80 p-4 rounded-xl border border-border/80">
              {result.rationale}
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Lợi thế công nghệ phù hợp với nhu cầu của bạn:
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {result.highlightFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium leading-relaxed">
                    {feat}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Compliance Box */}
          <div className="rounded-xl bg-surface p-4 border border-border flex items-start gap-3">
            <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div className="text-xs text-muted-foreground leading-relaxed">
              <strong className="text-foreground">Căn cứ pháp lý bảo đảm:</strong> Dịch vụ chứng thực chữ ký số công cộng CA2 được Bộ Thông tin và Truyền thông cấp Giấy phép số 414/GP‑BTTTT, đáp ứng đầy đủ điều kiện kỹ thuật theo Nghị định 130/2018/NĐ‑CP và Thông tư 16/2019/TT‑BTTTT.
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <Link
              href={`/quote?product=${result.resultProductSlug}`}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-white text-sm font-bold shadow-md hover:bg-primary-hover active:scale-[0.98] transition-all"
            >
              <Calculator className="h-4 w-4" />
              <span>Nhận báo giá chính thức</span>
            </Link>

            <Link
              href={`/product/${result.resultProductSlug}`}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white border border-border text-foreground text-sm font-semibold hover:bg-surface active:scale-[0.98] transition-all"
            >
              <span>Xem chi tiết sản phẩm</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Reset Action */}
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Thay đổi tiêu chí để khảo sát lại</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
