"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Send, CheckCircle2, ShieldCheck } from "lucide-react";

export function CampaignConsultForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    company: "",
    solution: "all-in-one",
    consentPrivacy: false,
  });

  const [consentError, setConsentError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [leadCode, setLeadCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    if (!formData.consentPrivacy) {
      setConsentError("Quý khách vui lòng đồng ý với chính sách xử lý dữ liệu cá nhân để tiếp tục.");
      return;
    }

    setConsentError("");
    setIsSubmitting(true);

    // Mock client-side processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setLeadCode(`KM-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 500);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      phone: "",
      company: "",
      solution: "all-in-one",
      consentPrivacy: false,
    });
    setConsentError("");
    setIsSuccess(false);
    setLeadCode("");
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
      <div className="text-center max-w-xl mx-auto mb-6 space-y-1.5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-50 text-primary text-xs font-semibold">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>TIẾP NHẬN THÔNG TIN TƯ VẤN</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-foreground">
          Đăng ký tham gia chương trình ưu đãi
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Chuyên viên Nacencomm sẽ liên hệ hỗ trợ tư vấn giải pháp tối ưu cho doanh nghiệp
        </p>
      </div>

      {isSuccess ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-6 text-center space-y-3"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h4 className="text-lg font-bold text-emerald-950">
            Đăng ký tư vấn thành công!
          </h4>
          <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
            Hệ thống đã ghi nhận thông tin đăng ký của quý khách. Chuyên viên Nacencomm sẽ liên hệ qua số điện thoại đã cung cấp.
          </p>
          <div className="inline-block rounded-md bg-white px-3 py-1.5 border border-emerald-300 font-mono text-xs text-emerald-900 font-semibold shadow-2xs">
            Mã yêu cầu (Demo): {leadCode}
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-semibold text-emerald-900 underline hover:text-emerald-700"
            >
              Gửi một yêu cầu khác
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="camp-fullname" className="block text-xs font-semibold text-foreground mb-1.5">
                Họ và tên <span className="text-destructive">*</span>
              </label>
              <input
                id="camp-fullname"
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Nguyễn Văn A"
                className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="camp-phone" className="block text-xs font-semibold text-foreground mb-1.5">
                Số điện thoại liên hệ <span className="text-destructive">*</span>
              </label>
              <input
                id="camp-phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="0912 345 678"
                className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="camp-company" className="block text-xs font-semibold text-foreground mb-1.5">
                Tên công ty / Tổ chức
              </label>
              <input
                id="camp-company"
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Công ty TNHH Mẫu"
                className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
            <div>
              <label htmlFor="camp-solution" className="block text-xs font-semibold text-foreground mb-1.5">
                Nhu cầu giải pháp
              </label>
              <select
                id="camp-solution"
                value={formData.solution}
                onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              >
                <option value="all-in-one">Trọn gói Ký số & HĐĐT</option>
                <option value="remote-signing">Ký số từ xa (Remote Signing)</option>
                <option value="usb-token">Chữ ký số USB Token</option>
                <option value="hsm-server">Hệ thống ký số tập trung HSM</option>
              </select>
            </div>
          </div>

          {/* Privacy Consent Checkbox (Strictly unchecked by default, links to /policy) */}
          <div className="pt-2">
            <div className="flex items-start gap-2.5">
              <input
                id="camp-privacy-consent"
                type="checkbox"
                checked={formData.consentPrivacy}
                onChange={(e) => {
                  setFormData({ ...formData, consentPrivacy: e.target.checked });
                  if (e.target.checked) setConsentError("");
                }}
                className="mt-0.5 h-4 w-4 rounded border-input text-primary focus:ring-primary shrink-0"
              />
              <label htmlFor="camp-privacy-consent" className="text-xs text-muted-foreground leading-normal select-none">
                Tôi đồng ý với{" "}
                <Link
                  href="/policy"
                  target="_blank"
                  className="text-primary hover:underline font-medium"
                >
                  Chính sách bảo vệ dữ liệu cá nhân
                </Link>{" "}
                của Nacencomm theo Nghị định 13/2023/NĐ&#8209;CP.
              </label>
            </div>
            {consentError && (
              <p className="mt-1.5 text-xs text-destructive font-medium" role="alert">
                {consentError}
              </p>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-primary hover:bg-primary-hover text-white text-sm font-semibold py-3 px-6 shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{isSubmitting ? "Đang xử lý..." : "Gửi yêu cầu nhận tư vấn"}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
