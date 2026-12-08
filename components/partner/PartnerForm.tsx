"use client";

import { useState } from "react";
import { Send, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLeadSubmit } from "@/lib/leads/useLeadSubmit";
import { LeadConsentField } from "@/components/forms/LeadConsentField";

export function PartnerForm() {
  const { isSubmitting, errorMessage, submitLead } = useLeadSubmit();
  const [formData, setFormData] = useState({
    partnerName: "",
    companyName: "",
    phone: "",
    email: "",
    city: "Hà Nội",
    businessField: "Đại lý Phần mềm / Kế toán",
    notes: "",
    consentAccepted: false,
    website: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.partnerName.trim()) errs.partnerName = "Vui lòng nhập họ và tên";
    if (!formData.companyName.trim()) errs.companyName = "Vui lòng nhập tên công ty hoặc tổ chức";
    const cleanPhone = formData.phone.replace(/[\s.-]/g, "");
    if (!cleanPhone || !/^(0|\+84|84)[0-9]{9,10}$/.test(cleanPhone)) {
      errs.phone = "Số điện thoại không đúng định dạng (10 chữ số)";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Email không hợp lệ";
    }
    if (!formData.consentAccepted) {
      errs.consent = "Quý khách vui lòng tích đồng ý để Nacencomm xử lý thông tin liên hệ.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    await submitLead({
      name: formData.partnerName,
      phone: formData.phone,
      email: formData.email,
      company: formData.companyName,
      product: "hop-tac-dai-ly",
      message: `Khu vực: ${formData.city} | Lĩnh vực: ${formData.businessField}${formData.notes ? ` | Ghi chú: ${formData.notes}` : ""}`,
      consentAccepted: formData.consentAccepted,
      formType: "partner",
      website: formData.website,
      redirectToThankYou: true,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm space-y-4"
    >
      <h2 className="text-lg font-bold text-foreground pb-2 border-b border-border">
        Đăng ký Nhận Chính sách Đại lý
      </h2>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="partner-website">Website</label>
        <input
          id="partner-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      {errorMessage && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-medium text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="partner-name" className="text-xs font-semibold text-foreground mb-1 block">
            Họ tên người đại diện <span className="text-destructive">*</span>
          </label>
          <input
            id="partner-name"
            type="text"
            required
            value={formData.partnerName}
            onChange={(e) => setFormData({ ...formData, partnerName: e.target.value })}
            placeholder="VD: Lê Hoàng Nam"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {errors.partnerName && <p className="text-xs text-destructive mt-1">{errors.partnerName}</p>}
        </div>

        <div>
          <label htmlFor="partner-company" className="text-xs font-semibold text-foreground mb-1 block">
            Tên công ty / Đơn vị <span className="text-destructive">*</span>
          </label>
          <input
            id="partner-company"
            type="text"
            required
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            placeholder="VD: Công ty TNHH Giải pháp Số Thành Đạt"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {errors.companyName && <p className="text-xs text-destructive mt-1">{errors.companyName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="partner-phone" className="text-xs font-semibold text-foreground mb-1 block">
            Số điện thoại liên hệ <span className="text-destructive">*</span>
          </label>
          <input
            id="partner-phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="VD: 0987654321"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="partner-email" className="text-xs font-semibold text-foreground mb-1 block">
            Email nhận chính sách <span className="text-destructive">*</span>
          </label>
          <input
            id="partner-email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="VD: contact@thanhdat.vn"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="partner-city" className="text-xs font-semibold text-foreground mb-1 block">
            Khu vực hoạt động
          </label>
          <select
            id="partner-city"
            aria-label="Khu vực hoạt động"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="Hà Nội">Hà Nội &amp; Miền Bắc</option>
            <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh &amp; Miền Nam</option>
            <option value="Đà Nẵng">Đà Nẵng &amp; Miền Trung</option>
            <option value="Toàn quốc">Phân phối Toàn quốc</option>
          </select>
        </div>

        <div>
          <label htmlFor="partner-business-field" className="text-xs font-semibold text-foreground mb-1 block">
            Lĩnh vực kinh doanh chính
          </label>
          <select
            id="partner-business-field"
            aria-label="Lĩnh vực kinh doanh chính"
            value={formData.businessField}
            onChange={(e) => setFormData({ ...formData, businessField: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="Đại lý Phần mềm / Kế toán">Đại lý Phần mềm / Kế toán</option>
            <option value="Dịch vụ Thành lập Doanh nghiệp">Dịch vụ Thành lập Doanh nghiệp</option>
            <option value="Cửa hàng máy tính & IT">Cửa hàng máy tính &amp; Thiết bị IT</option>
            <option value="Cộng tác viên Cá nhân">Cộng tác viên Cá nhân</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="partner-notes" className="text-xs font-semibold text-foreground mb-1 block">
          Nội dung trao đổi / Quy mô khách hàng hiện tại
        </label>
        <textarea
          id="partner-notes"
          rows={3}
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Mô tả số lượng khách hàng tiềm năng hoặc yêu cầu chính sách đặc thù..."
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <LeadConsentField
        id="partner-consent"
        checked={formData.consentAccepted}
        onChange={(checked) => {
          setFormData({ ...formData, consentAccepted: checked });
          if (checked) setErrors((prev) => ({ ...prev, consent: "" }));
        }}
        error={errors.consent}
        theme="light"
      />

      <div className="pt-2">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-2.5 rounded-lg inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Đang gửi yêu cầu...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Gửi thông tin đăng ký đại lý</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
