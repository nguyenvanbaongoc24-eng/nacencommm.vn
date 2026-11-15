"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BellRing,
  CheckCircle2,
  Mail,
  Phone,
  Building,
  Clock,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { mockSubmitLead } from "@/lib/mock-submission";

export function CertRenewalReminder() {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [taxCode, setTaxCode] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [certType, setCertType] = useState("USB Token CA2");
  const [expiryDate, setExpiryDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionId, setSubmissionId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !expiryDate || !fullName) {
      alert("Vui lòng điền đủ họ tên, số điện thoại và ngày hết hạn chứng thư số.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await mockSubmitLead({
        productSlug: "chu-ky-so-token",
        representativeName: fullName,
        companyName: companyName || "Chưa cung cấp",
        taxId: taxCode || "Chưa cung cấp",
        phoneNumber: phone,
        email: email || "info@nacencomm.vn",
        city: "Toàn quốc",
        preferredContactChannel: "phone",
        notes: `Đăng ký lịch tự động nhắc gia hạn CKS: ${certType} (Hết hạn: ${expiryDate})`,
      });

      if (res.success) {
        setSubmitted(true);
        setSubmissionId(res.leadId);
      }
    } catch {
      alert("Có lỗi xảy ra khi thiết lập nhắc hẹn. Vui lòng thử lại!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Introduction Card */}
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
            <BellRing className="h-3.5 w-3.5" />
            <span>Tiện ích tự động hoàn toàn miễn phí</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground">
            Đăng ký nhắc hạn Chữ ký số – Không lo gián đoạn xuất hóa đơn & kê khai thuế
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Chứng thư số hết hạn đột xuất sẽ khiến doanh nghiệp không thể phát hành hóa đơn điện tử, chậm nộp tờ khai thuế và bị phạt chậm nộp. Hệ thống Nacencomm sẽ tự động gửi thông báo qua Email & Zalo/SMS trước <strong>30 ngày, 15 ngày và 7 ngày</strong> kèm chính sách ưu đãi gia hạn tốt nhất.
          </p>
        </div>

        {submitted ? (
          /* Success Screen */
          <div className="mt-8 p-6 sm:p-8 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-6 text-center animate-fadeIn">
            <div className="inline-flex p-3 bg-emerald-100 text-emerald-700 rounded-full">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <div className="space-y-2 max-w-lg mx-auto">
              <h4 className="text-xl font-bold text-emerald-950">
                Thiết lập nhắc hạn thành công!
              </h4>
              <p className="text-sm text-emerald-800">
                Hệ thống đã lên lịch tự động thông báo trước ngày <strong>{expiryDate}</strong> đến số điện thoại <strong>{phone}</strong>{email ? ` và email ${email}` : ""}.
              </p>
              <div className="text-xs font-mono text-emerald-700 pt-1">
                Mã theo dõi: {submissionId}
              </div>
            </div>

            {/* Reminder Schedule Timeline */}
            <div className="max-w-xl mx-auto grid grid-cols-3 gap-3 pt-4 text-xs font-semibold">
              <div className="p-3 bg-white rounded-xl border border-emerald-200 text-slate-800">
                <Clock className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
                <div>Trước 30 ngày</div>
                <div className="text-[10px] text-muted-foreground font-normal mt-0.5">Email & Thông báo chính sách</div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-emerald-200 text-slate-800">
                <Clock className="h-4 w-4 text-emerald-600 mx-auto mb-1" />
                <div>Trước 15 ngày</div>
                <div className="text-[10px] text-muted-foreground font-normal mt-0.5">Zalo / SMS nhắc nhở kế toán</div>
              </div>
              <div className="p-3 bg-white rounded-xl border border-emerald-200 text-slate-800">
                <Clock className="h-4 w-4 text-rose-600 mx-auto mb-1" />
                <div>Trước 7 ngày</div>
                <div className="text-[10px] text-rose-700 font-normal mt-0.5">Cảnh báo khẩn cấp trước hạn</div>
              </div>
            </div>

            <div className="pt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-xs font-semibold text-emerald-800 hover:underline"
              >
                Đăng ký thêm chứng thư số khác
              </button>
            </div>
          </div>
        ) : (
          /* Form Input */
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Họ tên */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Họ và tên người phụ trách <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn A"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Số điện thoại */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Số điện thoại nhận tin (Zalo / SMS) <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Phone className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912 345 678"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Email nhận thông báo chi tiết
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ketoan@doanhnghiep.vn"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Tên công ty */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Tên Doanh nghiệp / Tổ chức
                </label>
                <div className="relative">
                  <Building className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Công ty CP Công nghệ ABC"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Mã số thuế */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Mã số thuế doanh nghiệp
                </label>
                <input
                  type="text"
                  value={taxCode}
                  onChange={(e) => setTaxCode(e.target.value)}
                  placeholder="0101234567"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                />
              </div>

              {/* Loại chữ ký số */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Loại Chữ ký số đang sử dụng
                </label>
                <select
                  value={certType}
                  onChange={(e) => setCertType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="USB Token CA2">USB Token CA2 (Nacencomm)</option>
                  <option value="Remote Signing CA2">Chữ ký số từ xa CA2 Remote Signing</option>
                  <option value="HSM Server CA2">Thiết bị ký số tập trung CA2 HSM Server</option>
                  <option value="Khác muốn đổi sang CA2">Chữ ký số nhà mạng khác (Muốn nhận ưu đãi chuyển sang CA2)</option>
                </select>
              </div>

              {/* Ngày hết hạn */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Ngày hết hạn của chứng thư số <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Note & Action */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-muted-foreground">
                * Cam kết không gửi thư rác. Thông tin bảo mật theo Nghị định 13/2023/NĐ-CP.
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2 shadow-sm"
              >
                <BellRing className="h-4 w-4" />
                <span>{isSubmitting ? "Đang xử lý..." : "Lên lịch nhắc hạn miễn phí"}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Preferential Renewal Offer Banner */}
      <div className="p-6 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-600" />
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
              Chính sách khách hàng thân thiết
            </span>
          </div>
          <h4 className="text-base font-bold text-foreground">
            Gia hạn sớm – Cộng dồn thời hạn còn lại & tặng thêm đến 6 tháng sử dụng
          </h4>
          <p className="text-xs text-muted-foreground">
            Khi gia hạn chữ ký số CA2 trước thời điểm hết hạn, toàn bộ số ngày còn lại trong token cũ sẽ được cộng dồn nguyên vẹn vào chứng thư số mới.
          </p>
        </div>
        <Link
          href="/quote"
          className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors shadow-xs"
        >
          <span>Nhận báo giá gia hạn</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
