"use client";

import { useState } from "react";
import Image from "next/image";
import { PhoneCall, ShieldCheck, Send, CheckCircle2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

interface ClosingCtaData {
  title: string;
  description: string;
  hotlineNote: string;
}

export function ClosingCta({ data }: { data: ClosingCtaData }) {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    phone: "",
    solution: "remote-signing",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    setIsSubmitting(true);
    // Simulate instantaneous client-side mock submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      company: "",
      phone: "",
      solution: "remote-signing",
    });
    setIsSuccess(false);
  };

  return (
    <section id="consult-form" className="section relative overflow-hidden bg-navy text-white py-16 sm:py-20 lg:py-24">
      {/* Background Subtle Gradient Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full relative z-10" data-visual="consult-form-grid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: CTA Messaging & Hotline */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-accent-cyan text-xs font-semibold backdrop-blur font-mono border border-white/15">
              <ShieldCheck className="h-4 w-4 text-accent-cyan" />
              <span>BẢO MẬT & PHÁP LÝ TOÀN DIỆN CHO DOANH NGHIỆP</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {data.title}
            </h2>

            <p className="text-base text-navy-muted leading-relaxed max-w-xl">
              {data.description}
            </p>

            {/* 3D Consultation Advisory Visual */}
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-white/5 p-2 shadow-lg group max-w-md">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-slate-950/60">
                <Image
                  src="/images/campaign/closing-cta-1440.webp"
                  alt="Minh họa trung tâm tư vấn và hỗ trợ kỹ thuật khách hàng 24/7"
                  width={600}
                  height={340}
                  unoptimized
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] bg-white/10 backdrop-blur-md px-2 py-0.5 rounded border border-white/15 text-accent-cyan">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan animate-pulse" />
                    <span>Hỗ trợ kỹ thuật chuyên sâu</span>
                  </div>
                  <span className="text-[9px] font-mono text-slate-300 bg-black/60 px-1.5 py-0.5 rounded">
                    Phản hồi &lt; 15 phút
                  </span>
                </div>
              </div>
            </div>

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
              <p className="text-xs text-navy-muted/80 font-mono">
                {data.hotlineNote}
              </p>
            </div>
          </div>

          {/* Right Column: Direct Consultation Request Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/20 bg-white/5 p-6 sm:p-8 backdrop-blur-md shadow-2xl">
              {isSuccess ? (
                <div className="text-center py-8 space-y-4 animate-success-card">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono uppercase tracking-wider">
                    <span>Mô phỏng thử nghiệm (Mock Demo)</span>
                  </div>
                  <div className="h-14 w-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Yêu cầu đã được tiếp nhận (Mô phỏng)!</h3>
                  <p className="text-sm text-navy-muted max-w-md mx-auto leading-relaxed">
                    Hệ thống frontend đã ghi nhận thông tin mô phỏng của bạn cho số điện thoại{" "}
                    <span className="font-semibold text-white font-mono">{formData.phone}</span>. Vì đây là bản thử nghiệm giao diện, dữ liệu chưa chuyển tới CRM thực tế. Để nhận tư vấn chính thức, xin vui lòng gọi hotline <strong>1900 54 54 07</strong>.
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
                      Hoàn thành biểu mẫu dưới đây để nhận báo giá ưu đãi và bản demo giải pháp
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-medium text-navy-muted mb-1.5">
                        Họ và tên người liên hệ <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        placeholder="Nguyễn Văn A"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder-white/40 focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-navy-muted mb-1.5">
                        Số điện thoại liên hệ <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        placeholder="0912 345 678"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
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
                        placeholder="Công ty CP Công nghệ ABC"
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
                        className="w-full rounded-lg border border-white/20 bg-[#0F244F] px-3.5 py-2.5 text-sm text-white focus:border-accent-cyan focus:outline-none focus:ring-1 focus:ring-accent-cyan"
                      >
                        <option value="remote-signing">Chữ ký số từ xa (Remote Signing)</option>
                        <option value="usb-token">Chữ ký số USB Token CA2</option>
                        <option value="hsm-server">Chữ ký số HSM Server</option>
                        <option value="einvoice">Hóa đơn điện tử & Dấu thời gian TSA</option>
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
                          "w-full bg-primary hover:bg-primary-hover text-white text-base font-bold py-3.5 rounded-lg shadow-lg hover:shadow-primary/50 transition-all inline-flex items-center justify-center gap-2 cursor-pointer",
                      })}
                    >
                      {isSubmitting ? (
                        <span>Đang xử lý yêu cầu...</span>
                      ) : (
                        <>
                          <span>Gửi yêu cầu tư vấn ngay</span>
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