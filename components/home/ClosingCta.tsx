"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PhoneCall, ShieldCheck, Send, CheckCircle2, AlertCircle, Clock, Check, ChevronDown } from "lucide-react";
import { ALL_PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { COMPANY_INFO } from "@/lib/company";

interface ClosingCtaData {
  title?: string;
  description?: string;
  hotlineNote?: string;
}

export function ClosingCta({ data }: { data?: ClosingCtaData }) {
  const [formData, setFormData] = useState(() => {
    let initialSol = "chu-ky-so-tu-xa";
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const prodParam = params.get("product");
      if (prodParam && ALL_PRODUCTS.some((p) => p.slug === prodParam)) {
        initialSol = prodParam;
      }
    }
    return {
      fullName: "",
      company: "",
      phone: "",
      solution: initialSol,
    };
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync when custom event or popstate occurs
  useEffect(() => {
    const handleSelectProduct = (e: Event) => {
      const customEvent = e as CustomEvent<{ slug: string }>;
      if (customEvent.detail?.slug) {
        setFormData((prev) => ({ ...prev, solution: customEvent.detail.slug }));
      }
    };
    window.addEventListener("select-consult-product", handleSelectProduct);
    return () => window.removeEventListener("select-consult-product", handleSelectProduct);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // VN phone validation (10 digits starting with 0)
    const cleanPhone = formData.phone.replace(/[\s.-]/g, "");
    if (!formData.fullName.trim()) {
      setErrorMessage("Vui lòng nhập họ và tên người liên hệ.");
      return;
    }
    if (!cleanPhone || cleanPhone.length < 10 || !/^0[0-9]{9,10}$/.test(cleanPhone)) {
      setErrorMessage("Vui lòng nhập số điện thoại hợp lệ (10 số, bắt đầu bằng số 0).");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 500);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      company: "",
      phone: "",
      solution: "chu-ky-so-tu-xa",
    });
    setErrorMessage(null);
    setIsSuccess(false);
  };

  return (
    <section
      id="consult-form"
      className="snap-section section relative overflow-hidden bg-navy text-white py-18 sm:py-24 lg:py-28"
    >
      {/* Background Subtle Gradient Glow */}
      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-primary/20 blur-[130px] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-accent-cyan/10 blur-[110px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full relative z-10" data-visual="consult-form-grid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: CTA Messaging, Consultant & Hotline (5 cols) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-accent-cyan text-xs font-semibold backdrop-blur border border-white/15 shadow-xs">
              <ShieldCheck className="h-4 w-4 text-accent-cyan" />
              <span>Tư vấn an ninh số & chữ ký điện tử</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-extrabold tracking-tight text-white leading-[1.18]">
              {data?.title || "Sẵn sàng chuyển đổi số an toàn với Chữ ký số Nacencomm CA2?"}
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              {data?.description ||
                "Để lại thông tin doanh nghiệp, chuyên viên an ninh số của Nacencomm sẽ liên hệ hỗ trợ bạn chọn giải pháp ký số tối ưu nhất trong vòng 15 phút làm việc."}
            </p>

            {/* Consultant Showcase & Key Commitments */}
            <div className="pt-2 flex flex-col sm:flex-row items-center sm:items-end gap-5">
              <div className="relative shrink-0 flex items-end justify-center">
                <Image
                  src="/images/people/person-consultant-headset.webp"
                  alt="Chuyên viên tư vấn giải pháp chữ ký số Nacencomm CA2"
                  width={200}
                  height={250}
                  className="w-40 sm:w-48 h-auto object-contain object-bottom drop-shadow-2xl"
                  sizes="(max-width: 640px) 160px, 192px"
                />
                <div className="absolute top-4 -left-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 px-3 py-1.5 text-xs text-white shadow-lg">
                  <div className="flex items-center gap-1.5 text-accent-cyan font-bold text-[11px]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Tư vấn 1:1
                  </div>
                  <div className="text-[10px] text-white/80 mt-0.5">Phản hồi 15 phút</div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-slate-300 pb-2">
                <div className="flex items-center gap-2 text-white font-medium">
                  <Check className="h-4 w-4 text-accent-cyan shrink-0" />
                  <span>Phản hồi trực tiếp trong 15 phút</span>
                </div>
                <div className="flex items-center gap-2 text-white font-medium">
                  <Check className="h-4 w-4 text-accent-cyan shrink-0" />
                  <span>Khảo sát nhu cầu & tư vấn gói cước tối ưu</span>
                </div>
                <div className="flex items-center gap-2 text-white font-medium">
                  <Check className="h-4 w-4 text-accent-cyan shrink-0" />
                  <span>Hỗ trợ kỹ thuật và thủ tục cấp tốc 24/7</span>
                </div>
              </div>
            </div>

            {/* Hotline Callout */}
            <div className="pt-4 border-t border-white/15 flex items-center gap-3.5">
              <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center text-accent-cyan shrink-0 shadow-xs border border-white/10">
                <PhoneCall className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xs text-slate-300 font-medium">Tổng đài tư vấn & Hỗ trợ kỹ thuật 24/7</div>
                <a
                  href={COMPANY_INFO.hotline.href}
                  className="text-xl sm:text-2xl font-black text-accent-cyan hover:underline tracking-wide font-mono"
                >
                  {COMPANY_INFO.hotline.display}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Expanded, Spacious Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/20 bg-white/[0.07] p-7 sm:p-10 lg:p-12 backdrop-blur-xl shadow-2xl space-y-6 sm:space-y-8">
              {isSuccess ? (
                <div className="text-center py-10 sm:py-14 space-y-5 animate-tab-pane">
                  <div className="h-16 w-16 rounded-full bg-emerald-500/20 text-accent-green mx-auto flex items-center justify-center border border-emerald-500/40 shadow-lg">
                    <CheckCircle2 className="h-10 w-10 text-accent-green" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      Đã gửi yêu cầu tư vấn thành công!
                    </h3>
                    <p className="text-sm sm:text-base text-slate-300 max-w-md mx-auto leading-relaxed">
                      Chuyên viên an ninh số Nacencomm sẽ gọi lại trong vòng 15 phút tới số điện thoại{" "}
                      <span className="font-bold text-accent-cyan font-mono">{formData.phone}</span> để tư vấn giải pháp phù hợp nhất.
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors cursor-pointer text-sm"
                    >
                      Gửi yêu cầu tư vấn khác
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Form Header */}
                  <div className="space-y-1.5 pb-2 border-b border-white/10">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Đăng ký nhận tư vấn giải pháp
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300">
                      Hoàn thành biểu mẫu dưới đây để chuyên viên an ninh số liên hệ hỗ trợ bạn trong 15 phút
                    </p>
                  </div>

                  {/* Inline Error Alert */}
                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-xs sm:text-sm flex items-center gap-2.5 animate-tab-pane"
                    >
                      <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Input Fields: Spacious 2-column Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label htmlFor="fullName" className="block text-xs sm:text-sm font-semibold text-slate-200 mb-2">
                        Họ và tên người liên hệ <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        placeholder="Ví dụ: Nguyễn Văn A"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errorMessage) setErrorMessage(null);
                        }}
                        className="w-full h-12 sm:h-13 rounded-xl border border-white/20 bg-white/10 px-4 text-sm sm:text-base text-white placeholder-white/40 focus:border-accent-cyan focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-accent-cyan/40 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs sm:text-sm font-semibold text-slate-200 mb-2">
                        Số điện thoại liên hệ <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        placeholder="Ví dụ: 0912 345 678"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errorMessage) setErrorMessage(null);
                        }}
                        className="w-full h-12 sm:h-13 rounded-xl border border-white/20 bg-white/10 px-4 text-sm sm:text-base text-white placeholder-white/40 focus:border-accent-cyan focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-accent-cyan/40 transition-all font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label htmlFor="company" className="block text-xs sm:text-sm font-semibold text-slate-200 mb-2">
                        Tên doanh nghiệp / Đơn vị
                      </label>
                      <input
                        id="company"
                        type="text"
                        placeholder="Công ty CP Doanh nghiệp Mới"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full h-12 sm:h-13 rounded-xl border border-white/20 bg-white/10 px-4 text-sm sm:text-base text-white placeholder-white/40 focus:border-accent-cyan focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-accent-cyan/40 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="solution" className="block text-xs sm:text-sm font-semibold text-slate-200 mb-2">
                        Giải pháp quan tâm
                      </label>
                      <div className="relative">
                        <select
                          id="solution"
                          value={formData.solution}
                          onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                          className="w-full h-12 sm:h-13 appearance-none rounded-xl border border-white/20 bg-[#0A1B3D] px-4 pr-10 text-sm sm:text-base text-white focus:border-accent-cyan focus:outline-none focus:ring-2 focus:ring-accent-cyan/40 transition-all cursor-pointer"
                        >
                          {PRODUCT_CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                            <optgroup key={cat.id} label={cat.name} className="bg-[#0A1B3D] font-bold text-accent-cyan">
                              {ALL_PRODUCTS.filter((p) => p.category === cat.id).map((p) => (
                                <option key={p.slug} value={p.slug} className="text-white bg-[#061229]">
                                  {p.name}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Large Prominent Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-13 sm:h-14 bg-primary hover:bg-primary-hover text-white text-base font-extrabold rounded-xl shadow-xl shadow-primary/30 transition-all duration-200 inline-flex items-center justify-center gap-2.5 cursor-pointer hover:scale-[1.008] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <Clock className="h-5 w-5 animate-spin" />
                          <span>Đang xử lý yêu cầu...</span>
                        </span>
                      ) : (
                        <>
                          <span>Gửi yêu cầu nhận tư vấn</span>
                          <Send className="h-5 w-5" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Trust & Privacy Guarantee Note */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-300 pt-1">
                    <span className="flex items-center gap-1.5 text-center sm:text-left text-slate-300">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span>Cam kết bảo mật 100% theo Nghị định 13/2023/NĐ-CP</span>
                    </span>
                    <span className="text-slate-300">• Tư vấn miễn phí không ràng buộc</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
