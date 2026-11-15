"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Clock,
  Info,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import { mockSubmitLead } from "@/lib/mock-submission";

export function HouseholdBusinessTax() {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrPhone) return;

    setIsSubmitting(true);
    try {
      await mockSubmitLead({
        productSlug: "tppos",
        representativeName: "Hộ kinh doanh quan tâm công cụ tính thuế",
        companyName: "Hộ kinh doanh cá thể",
        taxId: "Chưa cung cấp",
        phoneNumber: emailOrPhone.includes("@") ? "0900000000" : emailOrPhone,
        email: emailOrPhone.includes("@") ? emailOrPhone : "contact@nacencomm.vn",
        city: "Toàn quốc",
        preferredContactChannel: emailOrPhone.includes("@") ? "email" : "phone",
        notes: "Đăng ký nhận thông báo ra mắt Công cụ Tính thuế Hộ KD 2026",
      });
      setSubscribed(true);
    } catch {
      alert("Có lỗi xảy ra, vui lòng thử lại sau.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Coming Soon Hero Banner */}
      <div className="p-8 sm:p-10 bg-gradient-to-br from-amber-500/10 via-card to-background border-2 border-amber-500/30 rounded-3xl space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-800 text-xs font-bold uppercase tracking-wider">
            <Clock className="h-4 w-4" />
            <span>Đang phát triển • Sắp ra mắt 2026</span>
          </div>
          <span className="text-xs font-mono text-muted-foreground">
            Theo dự thảo sửa đổi Luật Thuế GTGT & TNCN
          </span>
        </div>

        <div className="space-y-3 max-w-2xl">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Công cụ Tính thuế Hộ Kinh Doanh & Cá nhân Kinh Doanh theo Doanh thu
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Nhằm thích ứng với lộ trình chuyển đổi số toàn diện và các cải cách chính sách thuế áp dụng cho hàng triệu hộ kinh doanh cá thể trên toàn quốc, Nacencomm đang hoàn thiện bộ công cụ tự động tính thuế GTGT và thuế TNCN theo tỷ lệ % trên doanh thu.
          </p>
        </div>

        {/* Legal Context Notice */}
        <div className="p-4 bg-muted/60 rounded-2xl border border-border flex items-start gap-3 text-xs sm:text-sm">
          <Info className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1 text-muted-foreground">
            <span className="font-semibold text-foreground">Cơ sở chính sách đang theo dõi cập nhật:</span>
            <p>
              Hiện tại, hộ kinh doanh đang nộp thuế theo <strong>Thông tư 40/2021/TT-BTC</strong> (doanh thu trên 100 triệu đồng/năm mới phải nộp thuế). Quốc hội và Bộ Tài chính đang thảo luận nâng ngưỡng doanh thu không chịu thuế và điều chỉnh cơ chế quản lý hóa đơn điện tử khởi tạo từ máy tính tiền. Công cụ tương tác sẽ chính thức ra mắt ngay khi văn bản mới nhất có hiệu lực thi hành.
            </p>
          </div>
        </div>

        {/* Subscribe for Launch Alert */}
        <div className="pt-2">
          {subscribed ? (
            <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2 text-sm font-semibold">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span>Đã đăng ký nhận tin! Nacencomm sẽ thông báo ngay khi công cụ được phát hành chính thức.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-3 max-w-md">
              <label className="text-xs font-semibold text-foreground">
                Để lại Email hoặc Số điện thoại để nhận thông báo ngày ra mắt công cụ:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  placeholder="0912 345 678 hoặc email@domain.com"
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition-colors disabled:opacity-50 shrink-0"
                >
                  {isSubmitting ? "Đang gửi..." : "Đăng ký nhận tin"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Reference Table: Current Rates under TT 40/2021 */}
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <h4 className="text-base font-bold text-foreground">
            Tham khảo: Tỷ lệ thuế tính trên doanh thu theo Thông tư 40/2021/TT-BTC hiện hành
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left">
            <thead>
              <tr className="border-b border-border text-muted-foreground bg-muted/40">
                <th className="p-3 font-semibold">Nhóm ngành nghề kinh doanh</th>
                <th className="p-3 font-semibold text-center">Thuế GTGT</th>
                <th className="p-3 font-semibold text-center">Thuế TNCN</th>
                <th className="p-3 font-semibold text-right">Tổng tỷ lệ nộp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr>
                <td className="p-3 font-medium text-foreground">
                  Phân phối, cung cấp hàng hóa (bán buôn, bán lẻ, tạp hóa, đại lý)
                </td>
                <td className="p-3 text-center font-mono">1.0%</td>
                <td className="p-3 text-center font-mono">0.5%</td>
                <td className="p-3 text-right font-mono font-bold text-primary">1.5%</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-foreground">
                  Dịch vụ, xây dựng không bao thầu nguyên vật liệu (cắt tóc, spa, sửa chữa...)
                </td>
                <td className="p-3 text-center font-mono">5.0%</td>
                <td className="p-3 text-center font-mono">2.0%</td>
                <td className="p-3 text-right font-mono font-bold text-primary">7.0%</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-foreground">
                  Sản xuất, vận tải, dịch vụ có gắn với hàng hóa, xây dựng có bao thầu
                </td>
                <td className="p-3 text-center font-mono">3.0%</td>
                <td className="p-3 text-center font-mono">1.5%</td>
                <td className="p-3 text-right font-mono font-bold text-primary">4.5%</td>
              </tr>
              <tr>
                <td className="p-3 font-medium text-foreground">
                  Hoạt động kinh doanh khác không thuộc 3 nhóm trên
                </td>
                <td className="p-3 text-center font-mono">2.0%</td>
                <td className="p-3 text-center font-mono">1.0%</td>
                <td className="p-3 text-right font-mono font-bold text-primary">3.0%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Cross-Sell: TPPOS & Remote Signing for Retail */}
      <div className="p-6 bg-slate-900 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
        <div className="space-y-1.5 max-w-xl">
          <div className="text-xs font-bold text-sky-400 uppercase tracking-wider">
            Giải pháp số trọn gói cho Hộ kinh doanh
          </div>
          <h4 className="text-base font-bold text-white">
            Phần mềm Quản lý Bán hàng & Hóa đơn điện tử khởi tạo từ máy tính tiền CA2
          </h4>
          <p className="text-xs text-slate-300">
            Hỗ trợ hộ kinh doanh xuất hóa đơn trực tiếp cho khách lẻ từ máy POS hoặc điện thoại, truyền dữ liệu chuẩn xác lên cơ quan thuế không lo sai sót.
          </p>
        </div>
        <Link
          href="/product/tppos"
          className="shrink-0 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-semibold transition-colors"
        >
          Khám phá TPPOS
        </Link>
      </div>
    </div>
  );
}
