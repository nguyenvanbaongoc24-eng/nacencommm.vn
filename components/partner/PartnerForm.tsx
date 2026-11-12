"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PartnerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    partnerName: "",
    companyName: "",
    phone: "",
    email: "",
    city: "Hà Nội",
    businessField: "Đại lý Phần mềm / Kế toán",
    notes: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!formData.partnerName.trim()) errs.partnerName = "Vui lòng nhập họ và tên";
    if (!formData.companyName.trim()) errs.companyName = "Vui lòng nhập tên công ty hoặc tổ chức";
    const cleanPhone = formData.phone.replace(/[\s.-]/g, "");
    if (!cleanPhone || !/^(0[3|5|7|8|9])[0-9]{8}$/.test(cleanPhone)) {
      errs.phone = "Số điện thoại không đúng định dạng (10 chữ số)";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = "Email không hợp lệ";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    // Simulate mock submission delay
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 shadow-sm text-center space-y-4">
        <div className="h-14 w-14 rounded-full bg-emerald-100 text-success mx-auto flex items-center justify-center">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h2 className="text-xl font-bold text-foreground">Tiếp nhận Thông tin Đại lý Thành công!</h2>
        <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          Cảm ơn Quý đối tác đã quan tâm đến chương trình phân phối dịch vụ chứng thực chữ ký số CA2. Phòng Phát triển Kênh sẽ liên hệ gửi bảng chính sách trong vòng 24 giờ làm việc.
        </p>
        <div className="pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmitted(false)}
            className="border-input hover:bg-surface text-xs"
          >
            Gửi yêu cầu hợp tác khác
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm space-y-4">
      <h2 className="text-lg font-bold text-foreground pb-2 border-b border-border">
        Đăng ký Nhận Chính sách Đại lý
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-foreground mb-1 block">
            Họ tên người đại diện <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={formData.partnerName}
            onChange={(e) => setFormData({ ...formData, partnerName: e.target.value })}
            placeholder="VD: Lê Hoàng Nam"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {errors.partnerName && <p className="text-xs text-destructive mt-1">{errors.partnerName}</p>}
        </div>

        <div>
          <label className="text-xs font-semibold text-foreground mb-1 block">
            Tên Công ty / Cửa hàng / Đại lý <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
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
          <label className="text-xs font-semibold text-foreground mb-1 block">
            Số điện thoại di động <span className="text-destructive">*</span>
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="VD: 0987654321"
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
          {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="text-xs font-semibold text-foreground mb-1 block">
            Email nhận chính sách <span className="text-destructive">*</span>
          </label>
          <input
            type="email"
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
          <label className="text-xs font-semibold text-foreground mb-1 block">
            Khu vực hoạt động
          </label>
          <select
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="Hà Nội">Hà Nội & Miền Bắc</option>
            <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh & Miền Nam</option>
            <option value="Đà Nẵng">Đà Nẵng & Miền Trung</option>
            <option value="Toàn quốc">Phân phối Toàn quốc</option>
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-foreground mb-1 block">
            Lĩnh vực kinh doanh chính
          </label>
          <select
            value={formData.businessField}
            onChange={(e) => setFormData({ ...formData, businessField: e.target.value })}
            className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="Đại lý Phần mềm / Kế toán">Đại lý Phần mềm / Kế toán</option>
            <option value="Dịch vụ Thành lập Doanh nghiệp">Dịch vụ Thành lập Doanh nghiệp</option>
            <option value="Cửa hàng máy tính & IT">Cửa hàng máy tính & Thiết bị IT</option>
            <option value="Cộng tác viên Cá nhân">Cộng tác viên Cá nhân</option>
          </select>
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-foreground mb-1 block">
          Nội dung trao đổi / Quy mô khách hàng hiện tại
        </label>
        <textarea
          rows={3}
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="Mô tả số lượng khách hàng tiềm năng hoặc yêu cầu chính sách đặc thù..."
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          disabled={loading}
          className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-2.5 rounded-lg inline-flex items-center justify-center gap-2"
        >
          {loading ? (
            <span>Đang xử lý...</span>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Gửi thông tin đăng ký đại lý</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
