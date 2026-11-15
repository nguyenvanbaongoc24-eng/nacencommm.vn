"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PhoneCall, ShieldCheck, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ALL_PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";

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

    // Simple robust phone validation (VN phone: 10 digits starting with 0)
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
    // Simulate instantaneous client-side mock submission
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
    <section id="consult-form" className="snap-section section relative overflow-hidden bg-navy text-white py-14 sm:py-18 lg:py-20 scroll-mt-20">
      {/* Background Subtle Gradient Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[280px] bg-primary/20 blur-[100px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full relative z-10" data-visual="consult-form-grid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: CTA Messaging & Hotline */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-accent-cyan text-xs font-semibold backdrop-blur border border-white/15">
              <ShieldCheck className="h-4 w-4 text-accent-cyan" />
              <span>Tư vấn giải pháp an ninh mật mã</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {data?.title || "Sẵn sàng chuyển đổi số an toàn với Chữ ký số Nacencomm CA2?"}
            </h2>

            <p className="text-base text-navy-muted leading-relaxed max-w-xl">
              {data?.description ||
                "Để lại thông tin doanh nghiệp, chuyên viên tư vấn an ninh số của Nacencomm sẽ liên hệ hỗ trợ bạn chọn giải pháp ký số tối ưu nhất trong vòng 15 phút làm việc."}
            </p>

            <div className="pt-2 space-y-3 border-t border-white/15">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center text-accent-cyan shrink-0">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs text-navy-muted">Tổng đài tư vấn & Hỗ trợ kỹ thuật 24/7</div>
                  <a
                    href="tel:1900545407"
                    className="text-lg sm:text-xl font-bold text-accent-cyan hover:underline tracking-wide font-mono"
                  >
                    1900 54 54 07
                  </a>
                </div>
              </div>
              <p className="text-xs text-navy-muted/80">
                {data?.hotlineNote || "Hỗ trợ kỹ thuật và nghiệp vụ 24/7 • Email: contact@nacencomm.vn"}
              </p>
            </div>
          </div>

          {/* Middle: Consultant Person */}
          <div className="hidden lg:flex lg:col-span-3 flex-col items-center justify-end relative self-end">
            <div className="relative w-full max-w-[240px] aspect-[4/5]">
              <Image
                src="/images/people/person-consultant-headset.webp"
                alt="Chuyên viên tư vấn giải pháp chữ ký số Nacencomm"
                fill
                className="object-contain object-bottom drop-shadow-2xl"
                sizes="240px"
              />
              <div className="absolute top-6 -right-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-2.5 text-xs text-white shadow-lg max-w-[130px]">
                <div className="flex items-center gap-1.5 text-accent-cyan font-bold text-[11px]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Tư vấn 1:1
                </div>
                <div className="text-[10px] text-white/75 mt-0.5">Phản hồi 15 phút</div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Consultation Request Form */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-white/20 bg-white/5 p-6 sm:p-8 backdrop-blur-md shadow-2xl">
              {isSuccess ? (
                <div className="text-center py-8 space-y-4 animate-tab-pane">
                  <div className="h-14 w-14 rounded-full bg-emerald-500/20 text-accent-green mx-auto flex items-center justify-center border border-emerald-500/30">
                    <CheckCircle2 className="h-8 w-8 text-accent-green" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Đã gửi yêu cầu tư vấn thành công!</h3>
                  <p className="text-sm text-navy-muted max-w-md mx-auto leading-relaxed">
                    Chuyên viên Nacencomm sẽ gọi lại trong giờ làm việc tới số điện thoại{" "}
                    <span className="font-semibold text-white font-mono">{formData.phone}</span> để tư vấn phương án triển khai phù hợp nhất.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className={buttonVariants({
                      variant: "outline",
                      className: "border-white/20 text-white hover:bg-white/10 mt-2",
                    })}
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">Đăng ký nhận tư vấn giải pháp</h3>
                    <p className="text-xs text-navy-muted mt-1">
                      Hoàn thành biểu mẫu dưới đây để chuyên viên an ninh số liên hệ hỗ trợ bạn
                    </p>
                  </div>

                  {/* Inline Error Alert */}
                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-red-500/20 border border-red-500/40 text-red-200 text-xs flex items-center gap-2 animate-tab-pane"
                    >
                      <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-medium text-navy-muted mb-1.5">
                        Họ và tên người liên hệ <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        placeholder="Nguyễn Văn A"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errorMessage) setErrorMessage(null);
                        }}
                        className="w-full rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-navy-muted mb-1.5">
                        Số điện thoại liên hệ <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        placeholder="0912 345 678"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errorMessage) setErrorMessage(null);
                        }}
                        className="w-full rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="block text-xs font-medium text-navy-muted mb-1.5">
                        Tên doanh nghiệp / Đơn vị
                      </label>
                      <input
                        id="company"
                        type="text"
                        placeholder="Công ty CP Doanh nghiệp Mới"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                      />
                    </div>

                    <div>
                      <label htmlFor="solution" className="block text-xs font-medium text-navy-muted mb-1.5">
                        Giải pháp quan tâm
                      </label>
                      <select
                        id="solution"
                        value={formData.solution}
                        onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                        className="w-full rounded-lg border border-white/20 bg-[#0A1B3D] px-3.5 py-2.5 text-sm text-white focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                      >
                        {PRODUCT_CATEGORIES.filter((c) => c.id !== "all").map((cat) => (
                          <optgroup key={cat.id} label={cat.name} className="bg-[#0A1B3D] font-semibold text-accent-cyan">
                            {ALL_PRODUCTS.filter((p) => p.category === cat.id).map((p) => (
                              <option key={p.slug} value={p.slug} className="text-white bg-[#061229]">
                                {p.name}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={buttonVariants({
                        size: "lg",
                        className:
                          "w-full bg-primary hover:bg-primary-hover text-white text-base font-bold py-3.5 rounded-lg shadow-lg hover:shadow-primary/40 transition-all inline-flex items-center justify-center gap-2 cursor-pointer",
                      })}
                    >
                      {isSubmitting ? (
                        <span>Đang xử lý yêu cầu...</span>
                      ) : (
                        <>
                          <span>Gửi yêu cầu tư vấn</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-navy-muted/70 text-center">
                    Cam kết bảo mật thông tin doanh nghiệp theo đúng quy định pháp luật.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
