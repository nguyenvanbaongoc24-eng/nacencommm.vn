"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: "faq-legal",
    question: "Chữ ký số CA2 có giá trị pháp lý tương đương chữ ký tay và con dấu doanh nghiệp không?",
    answer:
      "Có. Theo Luật Giao dịch điện tử số 20/2023/QH15 và Nghị định 130/2018/NĐ-CP của Chính phủ, chữ ký số được cấp bởi Tổ chức chứng thực chữ ký số công cộng được Bộ Thông tin & Truyền thông cấp phép như Nacencomm CA2 có giá trị pháp lý hoàn toàn tương đương với chữ ký tay của cá nhân và con dấu của tổ chức trong mọi giao dịch hành chính, kinh tế, ngân hàng và tố tụng.",
  },
  {
    id: "faq-difference",
    question: "Sự khác biệt giữa Chữ ký số USB Token và Chữ ký số từ xa (Remote Signing) là gì?",
    answer:
      "USB Token là thiết bị phần cứng vật lý cần cắm trực tiếp vào máy tính để kích hoạt ký số, phù hợp nhất cho kế toán viên làm việc cố định tại văn phòng. Trong khi đó, Remote Signing lưu trữ khóa an toàn trong hạ tầng Cloud HSM đạt chuẩn TT 16/2019/TT-BTTTT, cho phép ký số linh hoạt ngay trên điện thoại di động hoặc máy tính bảng qua xác thực sinh trắc học Face ID/PIN mà không cần mang theo thiết bị.",
  },
  {
    id: "faq-documents",
    question: "Doanh nghiệp cần chuẩn bị những hồ sơ gì để đăng ký cấp mới hoặc gia hạn chữ ký số CA2?",
    answer:
      "Hồ sơ đăng ký tiêu chuẩn gồm: (1) Bản scan hoặc ảnh chụp Giấy chứng nhận Đăng ký kinh doanh (hoặc Quyết định thành lập); (2) Bản scan CCCD/Hộ chiếu của người đại diện theo pháp luật; (3) Giấy ủy quyền (nếu người ký nộp hồ sơ không phải đại diện pháp luật); (4) Phiếu đăng ký cấp chứng thư số theo mẫu chính thức của Nacencomm CA2.",
  },
  {
    id: "faq-integration",
    question: "Chữ ký số CA2 có thể dùng chung cho Thuế, Hải quan, BHXH và Hóa đơn điện tử không?",
    answer:
      "Có. Một chứng thư số doanh nghiệp CA2 có thể tích hợp và sử dụng đồng thời trên tất cả các cổng dịch vụ công trực tuyến quốc gia: Thuế điện tử (eTax), Hải quan điện tử (VNACCS), Cổng Bảo hiểm xã hội Việt Nam, Cổng Dịch vụ công Quốc gia, cũng như mọi phần mềm kế toán, ERP và hệ thống phát hành hóa đơn điện tử chuẩn Thông tư 78.",
  },
  {
    id: "faq-lost-device",
    question: "Khi làm mất USB Token hoặc đổi điện thoại cài Remote Signing thì cần xử lý thế nào?",
    answer:
      "Nếu mất USB Token, bạn cần liên hệ ngay hotline 1900 54 54 07 hoặc gửi yêu cầu tạm khóa/thu hồi chứng thư số cũ để phòng ngừa rủi ro bị lạm dụng, sau đó làm thủ tục cấp bù thiết bị mới. Đối với Remote Signing, khi đổi thiết bị bạn chỉ cần cài đặt lại ứng dụng CA2 Remote Signing trên điện thoại mới và thực hiện quy trình định danh eKYC để liên kết lại tài khoản một cách an toàn.",
  },
  {
    id: "faq-tsa",
    question: "Dịch vụ Dấu thời gian (TSA RFC 3161) là gì và khi nào doanh nghiệp cần sử dụng?",
    answer:
      "Dấu thời gian (Time-Stamping Authority - TSA) là dịch vụ gắn mốc thời gian độc lập, chính xác theo chuẩn RFC 3161 được ký số bởi tổ chức CA vào văn bản điện tử. Dịch vụ này đặc biệt quan trọng với hóa đơn điện tử, hợp đồng kinh tế và hồ sơ đấu thầu nhằm chống chối bỏ thời điểm xác lập giao dịch và bảo toàn hiệu lực văn bản ngay cả sau khi chứng thư số của người ký hết hạn.",
  },
  {
    id: "faq-duration",
    question: "Thời gian thẩm định và kích hoạt chữ ký số mất bao lâu?",
    answer:
      "Với hình thức Ký số từ xa (Remote Signing), sau khi nhận đủ hồ sơ điện tử hợp lệ, quá trình thẩm định và cấp chứng thư chỉ mất từ 15 đến 30 phút. Với hình thức USB Token, thiết bị đã cài sẵn chứng thư số sẽ được bàn giao tận nơi cho doanh nghiệp trong ngày tại các thành phố lớn hoặc gửi chuyển phát nhanh hỏa tốc trên toàn quốc.",
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("faq-legal");

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq-section" className="section py-16 sm:py-20 lg:py-24 bg-white border-b border-border">
      <div className="wrap mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 w-full" data-visual="faq-accordion">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            <HelpCircle className="h-3.5 w-3.5 text-primary" />
            <span>Giải đáp thắc mắc</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
            Câu hỏi thường gặp về chữ ký số CA2
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Tổng hợp các câu hỏi phổ biến nhất về quy định pháp lý, tính năng kỹ thuật và thủ tục cấp phát chứng thư số.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl border border-border bg-card overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset hover:bg-slate-50/70"
                >
                  <span className="text-sm sm:text-base font-bold text-foreground leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-primary shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-primary" : "text-muted-foreground"
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${faq.id}`}
                    role="region"
                    className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/60 pt-3.5 bg-surface/30 animate-tab-pane"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
