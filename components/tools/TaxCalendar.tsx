"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Download,
  CheckCircle2,
  Clock,
  Filter,
  Shield,
} from "lucide-react";

interface TaxDeadlineEvent {
  id: string;
  title: string;
  scope: "month" | "quarter" | "annual" | "insurance";
  frequencyText: string;
  dueDayDescription: string;
  description: string;
  legalBasis: string;
  targetAudience: string;
  // Format for ICS recurrence
  icsSummary: string;
  icsDescription: string;
}

const TAX_DEADLINES: TaxDeadlineEvent[] = [
  {
    id: "gtgt-tncn-thang",
    title: "Nộp tờ khai thuế GTGT & TNCN theo tháng",
    scope: "month",
    frequencyText: "Hàng tháng",
    dueDayDescription: "Chậm nhất ngày 20 của tháng tiếp theo",
    description:
      "Áp dụng cho doanh nghiệp có tổng doanh thu bán hàng hóa và cung cấp dịch vụ năm trước liền kề trên 50 tỷ đồng, hoặc tự nguyện lựa chọn kê khai theo tháng.",
    legalBasis: "Điều 44 Luật Quản lý thuế số 38/2019/QH14 & Điều 8 Nghị định 126/2020/NĐ-CP",
    targetAudience: "Doanh nghiệp kê khai thuế theo tháng",
    icsSummary: "Hạn nộp tờ khai Thuế GTGT & TNCN tháng (Nacencomm Reminder)",
    icsDescription: "Hạn chót ngày 20 hàng tháng nộp tờ khai Thuế GTGT & TNCN tháng theo Luật Quản lý thuế 38/2019.",
  },
  {
    id: "bhxh-thang",
    title: "Trích nộp tiền đóng BHXH, BHYT, BHTN bắt buộc",
    scope: "insurance",
    frequencyText: "Hàng tháng",
    dueDayDescription: "Chậm nhất ngày cuối cùng của tháng (30 hoặc 31)",
    description:
      "Doanh nghiệp trích từ tiền lương của người lao động và đóng phần trách nhiệm của người sử dụng lao động vào tài khoản chuyên thu của cơ quan BHXH.",
    legalBasis: "Khoản 1 Điều 7 Quyết định 595/QĐ-BHXH & Luật BHXH 2014",
    targetAudience: "Tất cả doanh nghiệp có sử dụng lao động",
    icsSummary: "Hạn trích nộp tiền đóng BHXH, BHYT, BHTN (Nacencomm Reminder)",
    icsDescription: "Hạn cuối tháng nộp tiền đóng bảo hiểm bắt buộc cho cơ quan BHXH.",
  },
  {
    id: "gtgt-tncn-quy",
    title: "Nộp tờ khai thuế GTGT & TNCN theo quý",
    scope: "quarter",
    frequencyText: "Hàng quý",
    dueDayDescription: "Chậm nhất ngày cuối cùng của tháng đầu tiên quý tiếp theo (30/04, 31/07, 31/10, 31/01)",
    description:
      "Áp dụng cho doanh nghiệp có tổng doanh thu năm trước liền kề từ 50 tỷ đồng trở xuống hoặc mới bắt đầu hoạt động kinh doanh.",
    legalBasis: "Điều 44 Luật Quản lý thuế số 38/2019/QH14 & Điều 9 Nghị định 126/2020/NĐ-CP",
    targetAudience: "Doanh nghiệp kê khai thuế theo quý (phổ biến với SME)",
    icsSummary: "Hạn nộp tờ khai Thuế GTGT & TNCN Quý (Nacencomm Reminder)",
    icsDescription: "Hạn nộp tờ khai thuế GTGT và TNCN tạm tính theo quý (Q1: 30/4, Q2: 31/7, Q3: 31/10, Q4: 31/1).",
  },
  {
    id: "tndn-tam-tinh-quy",
    title: "Tạm nộp thuế Thu nhập doanh nghiệp (TNDN) theo quý",
    scope: "quarter",
    frequencyText: "Hàng quý",
    dueDayDescription: "Chậm nhất ngày 30 của tháng đầu quý tiếp theo (Tổng 4 quý >= 80% số thuế phải nộp)",
    description:
      "Doanh nghiệp tự tính và tạm nộp số tiền thuế TNDN của quý. Lưu ý tổng số thuế TNDN tạm nộp của 04 quý không được thấp hơn 80% số thuế TNDN phải nộp theo quyết toán năm.",
    legalBasis: "Nghị định 91/2022/NĐ-CP sửa đổi Nghị định 126/2020/NĐ-CP",
    targetAudience: "Tất cả doanh nghiệp có phát sinh thu nhập chịu thuế",
    icsSummary: "Hạn tạm nộp tiền thuế TNDN Quý (Nacencomm Reminder)",
    icsDescription: "Tạm nộp tiền thuế TNDN theo quý, lưu ý điều kiện 80% tổng thuế năm theo NĐ 91/2022.",
  },
  {
    id: "quyet-toan-nam-dn",
    title: "Hồ sơ Quyết toán thuế TNDN, TNCN & Báo cáo tài chính năm",
    scope: "annual",
    frequencyText: "Hàng năm",
    dueDayDescription: "Chậm nhất ngày cuối cùng của tháng thứ 3 kể từ ngày kết thúc năm tài chính (Thường là 31/03)",
    description:
      "Nộp hồ sơ khai quyết toán thuế TNDN, quyết toán thuế TNCN phần tổ chức chi trả thu nhập và bộ Báo cáo tài chính năm đã kiểm toán/lập theo chuẩn mực kế toán.",
    legalBasis: "Điểm a Khoản 2 Điều 44 Luật Quản lý thuế 38/2019/QH14",
    targetAudience: "Mọi doanh nghiệp và tổ chức chi trả thu nhập",
    icsSummary: "Hạn nộp Quyết toán thuế năm & Báo cáo tài chính (Nacencomm Reminder)",
    icsDescription: "Hạn chót ngày 31/03 nộp hồ sơ quyết toán thuế TNDN, TNCN và BCTC năm.",
  },
  {
    id: "quyet-toan-tncn-ca-nhan",
    title: "Cá nhân trực tiếp quyết toán thuế Thu nhập cá nhân",
    scope: "annual",
    frequencyText: "Hàng năm",
    dueDayDescription: "Chậm nhất ngày cuối cùng của tháng thứ 4 kể từ ngày kết thúc năm dương lịch (Thường là 30/04 hoặc 02/05)",
    description:
      "Dành cho cá nhân có số thuế nộp thừa yêu cầu hoàn hoặc có số thuế nộp thiếu trên 50.000 đồng không ủy quyền cho tổ chức chi trả.",
    legalBasis: "Điểm b Khoản 2 Điều 44 Luật Quản lý thuế 38/2019/QH14",
    targetAudience: "Cá nhân có thu nhập từ tiền lương, tiền công trực tiếp quyết toán",
    icsSummary: "Hạn Quyết toán thuế TNCN cá nhân trực tiếp (Nacencomm Reminder)",
    icsDescription: "Hạn chót cho cá nhân trực tiếp nộp hồ sơ quyết toán thuế TNCN tại cơ quan thuế.",
  },
];

export function TaxCalendar() {
  const [filterScope, setFilterScope] = useState<string>("all");
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  const filteredEvents =
    filterScope === "all"
      ? TAX_DEADLINES
      : TAX_DEADLINES.filter((e) => e.scope === filterScope);

  /**
   * Tạo chuỗi nội dung iCalendar (.ics) RFC 5545 và trigger tải xuống
   */
  const handleDownloadIcs = () => {
    const currentYear = new Date().getFullYear();

    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Nacencomm//Lich Ke Khai Thue & BHXH//VI",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-CALNAME:Lịch Kê Khai Thuế & BHXH - Nacencomm CA2",
      "X-WR-TIMEZONE:Asia/Ho_Chi_Minh",
    ];

    // Tạo các sự kiện quan trọng trong năm
    const events = [
      // 12 kỳ nộp thuế tháng (ngày 20 mỗi tháng)
      ...Array.from({ length: 12 }, (_, i) => {
        const month = String(i + 1).padStart(2, "0");
        return {
          uid: `tax-month-20-${currentYear}-${month}@nacencomm.vn`,
          title: `[Hạn Thuế] Nộp tờ khai thuế GTGT, TNCN tháng ${i === 0 ? 12 : i}`,
          date: `${currentYear}${month}20`,
          desc: "Hạn chót ngày 20 nộp tờ khai Thuế GTGT & TNCN tháng. Đảm bảo chữ ký số CA2 còn hạn sử dụng.",
        };
      }),
      // 4 kỳ quý
      {
        uid: `tax-q1-${currentYear}@nacencomm.vn`,
        title: `[Hạn Thuế Quý 1] Tờ khai GTGT, TNCN, Tạm nộp TNDN Q1/${currentYear}`,
        date: `${currentYear}0430`,
        desc: "Hạn cuối nộp tờ khai thuế quý 1 và tạm nộp thuế TNDN quý 1.",
      },
      {
        uid: `tax-q2-${currentYear}@nacencomm.vn`,
        title: `[Hạn Thuế Quý 2] Tờ khai GTGT, TNCN, Tạm nộp TNDN Q2/${currentYear}`,
        date: `${currentYear}0731`,
        desc: "Hạn cuối nộp tờ khai thuế quý 2 và tạm nộp thuế TNDN quý 2.",
      },
      {
        uid: `tax-q3-${currentYear}@nacencomm.vn`,
        title: `[Hạn Thuế Quý 3] Tờ khai GTGT, TNCN, Tạm nộp TNDN Q3/${currentYear}`,
        date: `${currentYear}1031`,
        desc: "Hạn cuối nộp tờ khai thuế quý 3 và tạm nộp thuế TNDN quý 3.",
      },
      {
        uid: `tax-q4-${currentYear}@nacencomm.vn`,
        title: `[Hạn Thuế Quý 4] Tờ khai GTGT, TNCN, Tạm nộp TNDN Q4/${currentYear}`,
        date: `${currentYear + 1}0131`,
        desc: "Hạn cuối nộp tờ khai thuế quý 4 và tạm nộp thuế TNDN quý 4.",
      },
      // Quyết toán năm
      {
        uid: `tax-annual-${currentYear}@nacencomm.vn`,
        title: `[Quyết Toán Năm] Hạn nộp Báo cáo tài chính & Quyết toán TNDN/TNCN năm ${currentYear - 1}`,
        date: `${currentYear}0331`,
        desc: "Hạn chót ngày 31/03 nộp hồ sơ quyết toán thuế TNDN, quyết toán TNCN và BCTC năm.",
      },
    ];

    for (const ev of events) {
      icsContent.push(
        "BEGIN:VEVENT",
        `UID:${ev.uid}`,
        `DTSTAMP:${currentYear}0101T000000Z`,
        `DTSTART;VALUE=DATE:${ev.date}`,
        `DTEND;VALUE=DATE:${ev.date}`,
        `SUMMARY:${ev.title}`,
        `DESCRIPTION:${ev.desc}`,
        "STATUS:CONFIRMED",
        "BEGIN:VALARM",
        "TRIGGER:-P1D",
        "ACTION:DISPLAY",
        `DESCRIPTION:Nhắc nhở hạn thuế: ${ev.title}`,
        "END:VALARM",
        "END:VEVENT"
      );
    }

    icsContent.push("END:VCALENDAR");

    const blob = new Blob([icsContent.join("\r\n")], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `lich-ke-khai-thue-bhxh-${currentYear}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 5000);
  };

  return (
    <div className="space-y-8">
      {/* Top Action Bar & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-card border border-border rounded-2xl shadow-sm">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
          <span className="text-muted-foreground mr-1 flex items-center gap-1">
            <Filter className="h-3.5 w-3.5" /> Lọc kỳ:
          </span>
          {[
            { id: "all", label: "Tất cả mốc hạn" },
            { id: "month", label: "Theo tháng" },
            { id: "quarter", label: "Theo quý" },
            { id: "annual", label: "Quyết toán năm" },
            { id: "insurance", label: "Bảo hiểm xã hội" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterScope(tab.id)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                filterScope === tab.id
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-muted hover:bg-muted/80 text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Download ICS Button */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm"
          >
            <Download className="h-4 w-4" />
            <span>Tải file .ics (Google / Outlook)</span>
          </button>
        </div>
      </div>

      {/* Download Alert Notice */}
      {downloadSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-3 text-sm animate-fadeIn">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <div>
            <strong>Đã tạo file lịch thành công!</strong> Mở file <code>.ics</code> vừa tải để thêm các mốc hạn nộp thuế & nhắc hẹn tự động vào Google Calendar, Apple Calendar hoặc Microsoft Outlook.
          </div>
        </div>
      )}

      {/* Deadlines List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredEvents.map((item) => (
          <div
            key={item.id}
            className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:border-primary/50 transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary/10 text-primary">
                  <Clock className="h-3 w-3" />
                  <span>{item.frequencyText}</span>
                </span>
                <span className="text-[11px] font-mono text-muted-foreground truncate max-w-[200px]">
                  {item.targetAudience}
                </span>
              </div>

              <h4 className="text-base font-bold text-foreground leading-snug">
                {item.title}
              </h4>

              {/* Highlight Due Date */}
              <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                  Thời hạn quy định:
                </div>
                <div className="text-sm font-bold text-foreground mt-0.5">
                  {item.dueDayDescription}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="pt-3 border-t border-border/80 flex items-center justify-between text-[11px] text-muted-foreground">
              <span className="truncate pr-2 italic">Căn cứ: {item.legalBasis}</span>
              <span className="text-primary font-semibold shrink-0">Hợp lệ 2026</span>
            </div>
          </div>
        ))}
      </div>

      {/* Cross-Sell Callout: CKS USB Token & Remote Signing */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl shadow-md flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
            <Shield className="h-3.5 w-3.5" />
            <span>Tránh phạt chậm nộp hồ sơ thuế</span>
          </div>
          <h4 className="text-lg font-bold text-white">
            Trang bị Chữ ký số CA2 để ký nộp tờ khai thuế 24/7 không lo quá hạn
          </h4>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Chữ ký số USB Token CA2 và CA2 Remote Signing tương thích 100% với Cổng thông tin Tổng cục Thuế (thuedientu.gdt.gov.vn), Cổng Hải quan điện tử và Cổng Dịch vụ công Quốc gia.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            href="/product/chu-ky-so-token"
            className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-semibold transition-colors text-center"
          >
            Xem USB Token CA2
          </Link>
          <Link
            href="/product/chu-ky-so-remote-signing"
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors text-center border border-white/20"
          >
            Ký số trên điện thoại
          </Link>
        </div>
      </div>
    </div>
  );
}
