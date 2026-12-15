"use client";

import { useState, useId, useSyncExternalStore } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { ALL_PRODUCTS } from "@/data/products";
import { VALID_PRODUCT_SLUGS } from "@/lib/leads/schema";
import { useLeadSubmit } from "@/lib/leads/useLeadSubmit";
import { LeadConsentField } from "./LeadConsentField";
import { LeadErrorFallback } from "./LeadErrorFallback";
import { COMPANY_INFO } from "@/lib/company";

export interface LeadFormProps {
  formType?: "consult" | "quote" | "partner" | "product";
  defaultProduct?: string;
  externalProduct?: string;
  externalMessage?: string;
  theme?: "light" | "dark";
  showEmail?: boolean;
  showMessage?: boolean;
  submitLabel?: string;
  heading?: string;
  subheading?: string;
  redirectToThankYou?: boolean;
}

const subscribeNoop = () => () => {};

function getQueryProductClient(): string {
  if (typeof window === "undefined") return "";
  const raw = new URLSearchParams(window.location.search).get("product")?.trim() || "";
  return VALID_PRODUCT_SLUGS.has(raw) ? raw : "";
}

function getQueryProductServer(): string {
  return "";
}

export function LeadForm({
  formType = "consult",
  defaultProduct = "chu-ky-so-tu-xa",
  externalProduct,
  externalMessage,
  theme = "dark",
  showEmail = false,
  showMessage = false,
  submitLabel = "Gửi yêu cầu tư vấn ngay",
  heading = "Đăng ký nhận tư vấn giải pháp",
  subheading = "Hoàn thành biểu mẫu dưới đây để chuyên viên Nacencomm liên hệ hỗ trợ chi tiết.",
  redirectToThankYou = true,
}: LeadFormProps) {
  const uid = useId();
  const { isSubmitting, isSuccess, errorMessage, leadId, submitLead, resetState } = useLeadSubmit();

  const queryProduct = useSyncExternalStore(
    subscribeNoop,
    getQueryProductClient,
    getQueryProductServer
  );
  const initialProduct = queryProduct || (VALID_PRODUCT_SLUGS.has(defaultProduct) ? defaultProduct : "chu-ky-so-tu-xa");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [userProduct, setUserProduct] = useState<string | null>(null);
  const [prevExternalProduct, setPrevExternalProduct] = useState(externalProduct);
  if (externalProduct !== prevExternalProduct) {
    setPrevExternalProduct(externalProduct);
    if (externalProduct && VALID_PRODUCT_SLUGS.has(externalProduct)) {
      setUserProduct(externalProduct);
    }
  }
  const product = userProduct ?? initialProduct;
  const setProduct = (val: string) => setUserProduct(val);
  const [message, setMessage] = useState("");
  const [prevExternalMessage, setPrevExternalMessage] = useState(externalMessage);
  if (externalMessage !== prevExternalMessage) {
    setPrevExternalMessage(externalMessage);
    if (externalMessage) {
      setMessage(externalMessage);
    }
  }
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [website, setWebsite] = useState(""); // Honeypot
  const [localError, setLocalError] = useState("");

  const isDark = theme === "dark";
  const labelCls = isDark
    ? "block text-xs font-medium text-blue-100/90 mb-1.5"
    : "block text-xs font-semibold text-foreground mb-1.5";
  const inputCls = isDark
    ? "w-full h-12 rounded-xl border border-white/20 bg-white/10 px-4 text-sm text-white placeholder-white/45 focus:border-accent-cyan focus:outline-none focus:ring-2 focus:ring-accent-cyan/40"
    : "w-full h-11 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";
  const selectCls = isDark
    ? "w-full h-12 rounded-xl border border-white/20 bg-[#0F244F] px-4 text-sm text-white focus:border-accent-cyan focus:outline-none focus:ring-2 focus:ring-accent-cyan/40"
    : "w-full h-11 rounded-lg border border-input bg-background px-3.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");

    if (!name.trim()) {
      setLocalError("Vui lòng nhập họ và tên người liên hệ.");
      return;
    }
    const cleanPhone = phone.replace(/[\s.\-()]/g, "");
    if (!/^(0|\+84|84)\d{9,10}$/.test(cleanPhone)) {
      setLocalError("Vui lòng nhập số điện thoại hợp lệ (10 số, bắt đầu bằng số 0).");
      return;
    }
    if (!consentAccepted) {
      setLocalError("Quý khách vui lòng tích đồng ý để Nacencomm xử lý thông tin liên hệ.");
      return;
    }

    await submitLead({
      name,
      phone,
      email,
      company,
      product,
      message,
      consentAccepted,
      formType,
      website,
      redirectToThankYou,
    });
  };

  if (isSuccess && !redirectToThankYou) {
    return (
      <div className="py-8 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/15 text-emerald-500">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-foreground"}`}>
          Đã tiếp nhận yêu cầu tư vấn
        </h3>
        {leadId && (
          <p className={`text-xs font-mono ${isDark ? "text-blue-200" : "text-muted-foreground"}`}>
            Mã tham chiếu: {leadId}
          </p>
        )}
        <p className={`mx-auto max-w-md text-sm leading-relaxed ${isDark ? "text-blue-100/90" : "text-muted-foreground"}`}>
          Chuyên viên Nacencomm sẽ liên hệ tới số <strong>{phone}</strong> trong giờ làm việc. Cần hỗ trợ gấp, vui lòng gọi{" "}
          <strong>{COMPANY_INFO.hotline.display}</strong>.
        </p>
        <button
          type="button"
          onClick={() => {
            resetState();
            setName("");
            setPhone("");
            setEmail("");
            setCompany("");
            setMessage("");
            setConsentAccepted(false);
          }}
          className={`mt-2 cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
            isDark
              ? "border-white/25 text-white hover:bg-white/10"
              : "border-border text-foreground hover:bg-muted"
          }`}
        >
          Gửi yêu cầu khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <h3 className={`text-lg font-bold ${isDark ? "text-white" : "text-foreground"}`}>{heading}</h3>
        <p className={`mt-1 text-xs ${isDark ? "text-blue-100/80" : "text-muted-foreground"}`}>{subheading}</p>
      </div>

      {/* Honeypot chống bot — ẩn khỏi người dùng thực */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMessage ? (
        <LeadErrorFallback message={errorMessage} theme={theme} />
      ) : (
        localError && (
          <div
            role="alert"
            className={`flex items-start gap-2 rounded-xl border p-3 text-xs font-medium ${
              isDark
                ? "border-rose-400/40 bg-rose-500/15 text-rose-100"
                : "border-destructive/30 bg-destructive/10 text-destructive"
            }`}
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{localError}</span>
          </div>
        )
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={formType === "consult" ? "fullName" : `${uid}-name`} className={labelCls}>
            Họ và tên người liên hệ <span className="text-destructive">*</span>
          </label>
          <input
            id={formType === "consult" ? "fullName" : `${uid}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Ví dụ: Nguyễn Văn A"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor={formType === "consult" ? "phone" : `${uid}-phone`} className={labelCls}>
            Số điện thoại liên hệ <span className="text-destructive">*</span>
          </label>
          <input
            id={formType === "consult" ? "phone" : `${uid}-phone`}
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            placeholder="Ví dụ: 0912 345 678"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={`${inputCls} font-mono`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={formType === "consult" ? "company" : `${uid}-company`} className={labelCls}>
            Tên doanh nghiệp / Đơn vị
          </label>
          <input
            id={formType === "consult" ? "company" : `${uid}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Công ty CP Doanh nghiệp Mới"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor={formType === "consult" ? "solution" : `${uid}-product`} className={labelCls}>
            Sản phẩm / Giải pháp quan tâm
          </label>
          <select
            id={formType === "consult" ? "solution" : `${uid}-product`}
            name="product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className={selectCls}
          >
            {ALL_PRODUCTS.map((p) => (
              <option key={p.slug} value={p.slug} className={isDark ? "bg-[#0F244F] text-white" : ""}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {showEmail && (
        <div>
          <label htmlFor={`${uid}-email`} className={labelCls}>
            Email liên hệ (tùy chọn)
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="ketoan@doanhnghiep.vn"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputCls}
          />
        </div>
      )}

      {showMessage && (
        <div>
          <label htmlFor={`${uid}-message`} className={labelCls}>
            Ghi chú nhu cầu (tùy chọn)
          </label>
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={3}
            placeholder="Số lượng chữ ký số, phần mềm kế toán đang dùng..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={`w-full rounded-xl border p-3 text-sm focus:outline-none focus:ring-2 ${
              isDark
                ? "border-white/20 bg-white/10 text-white placeholder-white/45 focus:border-accent-cyan focus:ring-accent-cyan/40"
                : "border-input bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/30"
            }`}
          />
        </div>
      )}

      <LeadConsentField
        id={`${uid}-consent`}
        checked={consentAccepted}
        onChange={(checked) => {
          setConsentAccepted(checked);
          if (checked && localError.includes("đồng ý")) setLocalError("");
        }}
        theme={theme}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-12 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm sm:text-base font-bold shadow-md transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Đang gửi yêu cầu...</span>
          </>
        ) : (
          <>
            <span>{submitLabel}</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
