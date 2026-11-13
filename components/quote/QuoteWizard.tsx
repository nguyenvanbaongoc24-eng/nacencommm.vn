"use client";

import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowLeft, Send, Building2, User, Phone, Mail, CheckCircle2, AlertTriangle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Lead } from "@/types/content";
import { mockSubmitLead } from "@/lib/mock-submission";
import productsData from "@/data/mock/products.json";

export function QuoteWizard() {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") || "chu-ky-so-tu-xa";
  const initialPlan = searchParams.get("plan") || "";

  // Step state: 1, 2, 3 or 4 (Success)
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionResult, setSubmissionResult] = useState<{ leadId: string; message: string } | null>(null);

  // Form State
  const [formData, setFormData] = useState<Lead>({
    productSlug: initialProduct,
    pricingPlanId: initialPlan,
    subscriptionYears: 1,
    quantity: 1,
    companyName: "",
    taxId: "",
    representativeName: "",
    jobTitle: "",
    city: "Hà Nội",
    phoneNumber: "",
    email: "",
    preferredContactChannel: "phone",
    notes: "",
  });
  const [consentPrivacy, setConsentPrivacy] = useState(false);

  // Client-side Validation Error State
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const selectedProduct = productsData.find((p) => p.slug === formData.productSlug) || productsData[0];

  // Validation rules per step
  const validateStep = (step: number): boolean => {
    const errs: { [key: string]: string } = {};

    if (step === 1) {
      if (!formData.productSlug) {
        errs.productSlug = "Vui lòng chọn một giải pháp hoặc sản phẩm";
      }
    } else if (step === 2) {
      if (!formData.companyName.trim()) {
        errs.companyName = "Vui lòng nhập tên công ty hoặc tổ chức";
      }
      const cleanTaxId = formData.taxId.trim();
      if (!cleanTaxId) {
        errs.taxId = "Vui lòng nhập mã số thuế";
      } else if (!/^[0-9]{10}(-[0-9]{3})?$/.test(cleanTaxId)) {
        errs.taxId = "Mã số thuế không hợp lệ (10 chữ số hoặc 13 chữ số có gạch nối)";
      }
      if (!formData.representativeName.trim()) {
        errs.representativeName = "Vui lòng nhập họ tên người liên hệ";
      }
      if (!formData.city.trim()) {
        errs.city = "Vui lòng chọn hoặc nhập tỉnh / thành phố";
      }
    } else if (step === 3) {
      const cleanPhone = formData.phoneNumber.replace(/[\s.-]/g, "");
      if (!cleanPhone) {
        errs.phoneNumber = "Vui lòng nhập số điện thoại liên hệ";
      } else if (!/^(0[3|5|7|8|9])[0-9]{8}$/.test(cleanPhone)) {
        errs.phoneNumber = "Số điện thoại di động không đúng định dạng Việt Nam (10 chữ số)";
      }
      const cleanEmail = formData.email.trim();
      if (!cleanEmail) {
        errs.email = "Vui lòng nhập địa chỉ email nhận báo giá";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        errs.email = "Địa chỉ email không hợp lệ";
      }

      if (!consentPrivacy) {
        errs.consentPrivacy = "Quý khách vui lòng đồng ý với chính sách bảo vệ dữ liệu cá nhân để tiếp tục";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
      const isReducedMotion = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: isReducedMotion ? "auto" : "smooth" });
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    try {
      const res = await mockSubmitLead(formData);
      setSubmissionResult({
        leadId: res.leadId,
        message: res.message,
      });
      setCurrentStep(4);
    } catch {
      setErrors({ form: "Có lỗi xảy ra khi gửi yêu cầu. Vui lòng thử lại!" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-xl shadow-primary/5">
      {/* 3-Step Stepper Progress Bar */}
      {currentStep <= 3 && (
        <div className="mb-10">
          <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold">
            <div className={`flex flex-col items-center gap-1.5 ${currentStep >= 1 ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs ${currentStep >= 1 ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                1
              </div>
              <span>Chọn sản phẩm</span>
            </div>
            <div className={`flex flex-col items-center gap-1.5 ${currentStep >= 2 ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs ${currentStep >= 2 ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                2
              </div>
              <span>Thông tin doanh nghiệp</span>
            </div>
            <div className={`flex flex-col items-center gap-1.5 ${currentStep >= 3 ? "text-primary" : "text-muted-foreground"}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs ${currentStep >= 3 ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`}>
                3
              </div>
              <span>Kênh nhận báo giá</span>
            </div>
          </div>
          <div className="relative mt-4 h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Step 1: Chọn sản phẩm & Gói */}
      {currentStep === 1 && (
        <div className="space-y-6 animate-wizard-step">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Bước 1: Chọn giải pháp & Gói dịch vụ
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Lựa chọn sản phẩm chữ ký số hoặc hóa đơn điện tử Quý khách cần báo giá
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
              Sản phẩm quan tâm
            </span>
            <div role="radiogroup" aria-label="Sản phẩm quan tâm" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {productsData.map((prod) => (
                <button
                  type="button"
                  key={prod.id}
                  role="radio"
                  aria-checked={formData.productSlug === prod.slug}
                  onClick={() => setFormData({ ...formData, productSlug: prod.slug, pricingPlanId: "" })}
                  className={`flex flex-col text-left p-4 rounded-xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    formData.productSlug === prod.slug
                      ? "border-primary bg-primary-50/50 ring-2 ring-primary"
                      : "border-border bg-surface hover:border-primary/40"
                  }`}
                >
                  <span className="font-bold text-sm text-foreground">{prod.name}</span>
                  <span className="text-xs text-muted-foreground mt-1 line-clamp-2">{prod.tagline}</span>
                </button>
              ))}
            </div>
            {errors.productSlug && <p className="text-xs text-destructive">{errors.productSlug}</p>}
          </div>

          {/* Pricing plan options for selected product */}
          {selectedProduct.pricingPlans && selectedProduct.pricingPlans.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-border">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
                Thời hạn gói dịch vụ
              </span>
              <div role="radiogroup" aria-label="Thời hạn gói dịch vụ" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedProduct.pricingPlans.map((plan) => (
                  <button
                    type="button"
                    key={plan.id}
                    role="radio"
                    aria-checked={formData.pricingPlanId === plan.id}
                    onClick={() => setFormData({ ...formData, pricingPlanId: plan.id, subscriptionYears: plan.durationMonths / 12 })}
                    className={`p-3 rounded-lg border text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      formData.pricingPlanId === plan.id
                        ? "border-primary bg-primary text-white font-bold"
                        : "border-border bg-surface text-foreground font-medium hover:border-primary/40"
                    }`}
                  >
                    <div className="text-xs">{plan.name}</div>
                    <div className="text-[11px] opacity-80 mt-0.5">{plan.durationMonths} Tháng</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="pt-6 flex justify-end">
            <Button
              type="button"
              onClick={handleNext}
              className="bg-primary hover:bg-primary-hover text-white font-semibold px-6 py-2.5 rounded-lg inline-flex items-center gap-2"
            >
              <span>Tiếp tục: Nhập thông tin doanh nghiệp</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Thông tin Doanh nghiệp */}
      {currentStep === 2 && (
        <div className="space-y-6 animate-wizard-step">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Bước 2: Thông tin tổ chức / Doanh nghiệp
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Cung cấp mã số thuế để Nacencomm kiểm tra cơ sở dữ liệu và áp dụng chính sách ưu đãi đúng đối tượng
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="quote-company-name" className="text-xs font-semibold text-foreground flex items-center gap-1 mb-1.5">
                <Building2 className="h-3.5 w-3.5 text-primary" />
                <span>Tên Công ty / Tổ chức <span className="text-destructive">*</span></span>
              </label>
              <input
                id="quote-company-name"
                type="text"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                placeholder="VD: Công ty TNHH Giải pháp Số An Bình"
                aria-invalid={!!errors.companyName}
                aria-describedby={errors.companyName ? "quote-company-name-error" : undefined}
                className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              {errors.companyName && <p id="quote-company-name-error" role="alert" className="text-xs text-destructive mt-1">{errors.companyName}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="quote-tax-id" className="text-xs font-semibold text-foreground mb-1.5 block">
                  Mã số thuế (MST) <span className="text-destructive">*</span>
                </label>
                <input
                  id="quote-tax-id"
                  type="text"
                  value={formData.taxId}
                  onChange={(e) => setFormData({ ...formData, taxId: e.target.value.trim() })}
                  placeholder="VD: 0101234567"
                  aria-invalid={!!errors.taxId}
                  aria-describedby={errors.taxId ? "quote-tax-id-error" : undefined}
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm font-mono text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {errors.taxId && <p id="quote-tax-id-error" role="alert" className="text-xs text-destructive mt-1">{errors.taxId}</p>}
              </div>

              <div>
                <label htmlFor="quote-city" className="text-xs font-semibold text-foreground mb-1.5 block">
                  Tỉnh / Thành phố <span className="text-destructive">*</span>
                </label>
                <select
                  id="quote-city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  aria-invalid={!!errors.city}
                  aria-describedby={errors.city ? "quote-city-error" : undefined}
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Hà Nội">Hà Nội</option>
                  <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                  <option value="Đà Nẵng">Đà Nẵng</option>
                  <option value="Hải Phòng">Hải Phòng</option>
                  <option value="Cần Thơ">Cần Thơ</option>
                  <option value="Khác">Tỉnh / Thành khác</option>
                </select>
                {errors.city && <p id="quote-city-error" role="alert" className="text-xs text-destructive mt-1">{errors.city}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="quote-rep-name" className="text-xs font-semibold text-foreground flex items-center gap-1 mb-1.5">
                  <User className="h-3.5 w-3.5 text-primary" />
                  <span>Người liên hệ <span className="text-destructive">*</span></span>
                </label>
                <input
                  id="quote-rep-name"
                  type="text"
                  value={formData.representativeName}
                  onChange={(e) => setFormData({ ...formData, representativeName: e.target.value })}
                  placeholder="VD: Nguyễn Văn A"
                  aria-invalid={!!errors.representativeName}
                  aria-describedby={errors.representativeName ? "quote-rep-name-error" : undefined}
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {errors.representativeName && <p id="quote-rep-name-error" role="alert" className="text-xs text-destructive mt-1">{errors.representativeName}</p>}
              </div>

              <div>
                <label htmlFor="quote-job-title" className="text-xs font-semibold text-foreground mb-1.5 block">
                  Chức vụ
                </label>
                <input
                  id="quote-job-title"
                  type="text"
                  value={formData.jobTitle || ""}
                  onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                  placeholder="VD: Kế toán trưởng, Giám đốc..."
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 flex justify-between items-center">
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              className="border-input hover:bg-surface text-foreground font-medium px-4 py-2.5 inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại</span>
            </Button>
            <Button
              type="button"
              onClick={handleNext}
              className="bg-primary hover:bg-primary-hover text-white font-semibold px-6 py-2.5 rounded-lg inline-flex items-center gap-2"
            >
              <span>Tiếp tục: Kênh nhận báo giá</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Kênh liên hệ & Gửi */}
      {currentStep === 3 && (
        <form onSubmit={handleSubmit} className="space-y-6 animate-wizard-step">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">
              Bước 3: Kênh tiếp nhận báo giá & Tư vấn
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Chuyên viên Nacencomm sẽ gửi bảng báo giá chi tiết và hướng dẫn hồ sơ qua kênh thuận tiện nhất cho Quý khách
            </p>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="quote-phone" className="text-xs font-semibold text-foreground flex items-center gap-1 mb-1.5">
                  <Phone className="h-3.5 w-3.5 text-primary" />
                  <span>Số điện thoại di động <span className="text-destructive">*</span></span>
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder="VD: 0912345678"
                  aria-invalid={!!errors.phoneNumber}
                  aria-describedby={errors.phoneNumber ? "quote-phone-error" : undefined}
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {errors.phoneNumber && <p id="quote-phone-error" role="alert" className="text-xs text-destructive mt-1">{errors.phoneNumber}</p>}
              </div>

              <div>
                <label htmlFor="quote-email" className="text-xs font-semibold text-foreground flex items-center gap-1 mb-1.5">
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  <span>Email nhận báo giá <span className="text-destructive">*</span></span>
                </label>
                <input
                  id="quote-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value.trim() })}
                  placeholder="VD: ketoan@anbinh.vn"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "quote-email-error" : undefined}
                  className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
                {errors.email && <p id="quote-email-error" role="alert" className="text-xs text-destructive mt-1">{errors.email}</p>}
              </div>
            </div>

            <div>
              <span className="text-xs font-semibold text-foreground mb-1.5 block">
                Hình thức tư vấn ưu tiên
              </span>
              <div role="radiogroup" aria-label="Hình thức tư vấn ưu tiên" className="grid grid-cols-3 gap-3">
                {[
                  { id: "phone", label: "Gọi điện thoại" },
                  { id: "zalo", label: "Nhắn qua Zalo" },
                  { id: "email", label: "Gửi qua Email" },
                ].map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    role="radio"
                    aria-checked={formData.preferredContactChannel === item.id}
                    onClick={() => setFormData({ ...formData, preferredContactChannel: item.id as "phone" | "zalo" | "email" })}
                    className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      formData.preferredContactChannel === item.id
                        ? "border-primary bg-primary text-white font-semibold"
                        : "border-border bg-surface text-foreground hover:border-primary/40"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="quote-notes" className="text-xs font-semibold text-foreground mb-1.5 block">
                Ghi chú thêm về yêu cầu (nếu có)
              </label>
              <textarea
                id="quote-notes"
                rows={3}
                value={formData.notes || ""}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="VD: Cần trang bị gấp trong tuần, tư vấn tích hợp phần mềm kế toán..."
                className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Privacy Policy Consent Checkbox (P0.3) */}
            <div className="space-y-1 pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-muted-foreground leading-relaxed">
                <input
                  type="checkbox"
                  id="quote-consent-privacy"
                  checked={consentPrivacy}
                  onChange={(e) => setConsentPrivacy(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-input bg-background text-primary focus:ring-primary cursor-pointer"
                />
                <span>
                  Tôi đã đọc và đồng ý với{" "}
                  <a
                    href="/policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary underline hover:text-primary-hover"
                  >
                    Chính sách bảo vệ dữ liệu cá nhân
                  </a>{" "}
                  của Nacencomm theo Nghị định 13/2023/NĐ‑CP. <span className="text-destructive">*</span>
                </span>
              </label>
              {errors.consentPrivacy && (
                <p role="alert" className="text-xs text-destructive font-medium pl-6">
                  {errors.consentPrivacy}
                </p>
              )}
            </div>
          </div>

          <div className="pt-6 flex justify-between items-center">
            <Button
              type="button"
              variant="outline"
              onClick={handleBack}
              disabled={isSubmitting}
              className="border-input hover:bg-surface text-foreground font-medium px-4 py-2.5 inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại</span>
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary hover:bg-primary-hover text-white font-bold px-7 py-2.5 rounded-lg inline-flex items-center gap-2 shadow"
            >
              {isSubmitting ? (
                <span>Đang xử lý gửi...</span>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Gửi yêu cầu nhận báo giá</span>
                </>
              )}
            </Button>
          </div>
        </form>
      )}

      {/* Step 4: Gửi thành công (Success State - Giả lập Mock Lead) */}
      {currentStep === 4 && submissionResult && (
        <div className="py-8 text-center space-y-5 animate-wizard-step">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs font-semibold uppercase tracking-wider font-mono">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
            <span>Môi trường thử nghiệm giao diện (Mock Mode)</span>
          </div>

          <div className="mx-auto h-16 w-16 rounded-full bg-emerald-100 flex items-center justify-center text-success">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="text-2xl font-extrabold text-foreground">
              Tiếp nhận Yêu cầu Thành công!
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {submissionResult.message}
            </p>
          </div>

          <div className="inline-block rounded-xl bg-surface border border-border p-4 text-xs font-mono text-foreground">
            Mã yêu cầu tra cứu: <span className="font-bold text-primary">{submissionResult.leadId}</span> <span className="text-muted-foreground text-[10px]">(Giả lập)</span>
          </div>

          {/* Minh bạch thông tin thử nghiệm để không gây hiểu nhầm với khách hàng */}
          <div className="max-w-md mx-auto rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-900 leading-relaxed text-left space-y-1.5">
            <div className="font-bold flex items-center gap-1 text-amber-950">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
              <span>Lưu ý về xử lý dữ liệu:</span>
            </div>
            <p>
              Hệ thống hiện đang chạy ở <strong>chế độ kiểm thử giao diện (Mock Mode)</strong>. Yêu cầu này chưa được ghi trực tiếp vào cơ sở dữ liệu CRM thực tế của Nacencomm.
            </p>
            <p>
              Để nhận báo giá và hợp đồng chữ ký số chính thức ngay lập tức, Quý khách vui lòng liên hệ hotline tổng đài <strong>1900 54 54 07</strong> (Hỗ trợ 24/7) hoặc gửi email tới <strong>contact@nacencomm.vn</strong>.
            </p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              type="button"
              onClick={() => {
                setCurrentStep(1);
                setSubmissionResult(null);
              }}
              variant="outline"
              className="border-input hover:bg-surface"
            >
              Gửi yêu cầu cho sản phẩm khác
            </Button>
            <Link
              href="/"
              className={buttonVariants({
                className: "bg-primary hover:bg-primary-hover text-white font-semibold",
              })}
            >
              Trở về trang chủ
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
