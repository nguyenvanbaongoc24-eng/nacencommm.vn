"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Server,
  Smartphone,
  KeyRound,
} from "lucide-react";

interface QuestionStep {
  id: number;
  question: string;
  hint: string;
  options: Array<{
    text: string;
    description: string;
    score: {
      usb: number;
      remote: number;
      hsm: number;
    };
  }>;
}

const QUESTIONS: QuestionStep[] = [
  {
    id: 1,
    question: "Quy mô tổ chức hoặc nhu cầu thực tế của bạn là gì?",
    hint: "Chọn nhóm quy mô phản ánh đúng nhất cơ cấu tổ chức của bạn",
    options: [
      {
        text: "Cá nhân, Chuyên viên hoặc Hộ kinh doanh cá thể",
        description: "Nhu cầu ký hợp đồng lao động, tờ khai thuế hộ kinh doanh đơn giản",
        score: { usb: 2, remote: 3, hsm: 0 },
      },
      {
        text: "Doanh nghiệp vừa và nhỏ (SME, 1 - 50 nhân sự)",
        description: "1-2 kế toán chịu trách nhiệm nộp tờ khai thuế, xuất hóa đơn điện tử",
        score: { usb: 4, remote: 3, hsm: 0 },
      },
      {
        text: "Doanh nghiệp lớn, Tập đoàn, Bệnh viện, Trường học (> 50 nhân sự)",
        description: "Nhiều phòng ban, nhiều người ký duyệt, quy trình phê duyệt đa cấp",
        score: { usb: 1, remote: 3, hsm: 5 },
      },
    ],
  },
  {
    id: 2,
    question: "Lãnh đạo và nhân viên của bạn cần ký tài liệu ở đâu?",
    hint: "Phương thức ký và mức độ linh động mong muốn",
    options: [
      {
        text: "Chủ yếu tại phòng Kế toán trên máy tính cố định (PC / Laptop)",
        description: "Kế toán cắm thiết bị phần cứng để nộp thuế và bảo hiểm định kỳ",
        score: { usb: 4, remote: 1, hsm: 1 },
      },
      {
        text: "Ký linh hoạt mọi lúc mọi nơi trên Điện thoại thông minh & Máy tính bảng",
        description: "Giám đốc thường xuyên đi công tác, cần duyệt chi và ký hợp đồng tức thì",
        score: { usb: 0, remote: 5, hsm: 2 },
      },
      {
        text: "Ký tự động hàng loạt từ máy chủ (Server-side) không cần người bấm thủ công",
        description: "Hệ thống tự động phát hành và ký số số lượng lớn hóa đơn mỗi ngày",
        score: { usb: 0, remote: 2, hsm: 5 },
      },
    ],
  },
  {
    id: 3,
    question: "Số lượng chứng từ, hóa đơn hoặc hợp đồng cần ký mỗi tháng?",
    hint: "Ước tính khối lượng tài liệu phát sinh trung bình",
    options: [
      {
        text: "Dưới 100 tài liệu / tháng",
        description: "Nhu cầu cơ bản: vài hóa đơn và tờ khai thuế hàng tháng",
        score: { usb: 4, remote: 4, hsm: 0 },
      },
      {
        text: "Từ 100 đến 1.000 tài liệu / tháng",
        description: "Doanh nghiệp thương mại, dịch vụ, bán lẻ phát sinh giao dịch đều đặn",
        score: { usb: 3, remote: 4, hsm: 2 },
      },
      {
        text: "Trên 1.000 đến hàng chục nghìn hóa đơn / tài liệu mỗi tháng",
        description: "Khối lượng lớn: nhà máy sản xuất, sàn TMĐT, chuỗi bán lẻ, logistic",
        score: { usb: 0, remote: 2, hsm: 5 },
      },
    ],
  },
  {
    id: 4,
    question: "Yêu cầu tích hợp vào hệ thống phần mềm của doanh nghiệp?",
    hint: "Mức độ kết nối với phần mềm nội bộ sẵn có",
    options: [
      {
        text: "Chỉ cần cắm máy tính hoặc cài ứng dụng độc lập là ký được ngay",
        description: "Không đòi hỏi IT hay lập trình kết nối phức tạp",
        score: { usb: 4, remote: 3, hsm: 0 },
      },
      {
        text: "Cần tích hợp vào phần mềm Hóa đơn điện tử / Kế toán / Hợp đồng điện tử",
        description: "Ký trực tiếp trên phần mềm hóa đơn của Nacencomm hoặc đối tác",
        score: { usb: 3, remote: 4, hsm: 3 },
      },
      {
        text: "Tích hợp API chuyên sâu vào Core Banking, ERP (SAP, Oracle) nội bộ",
        description: "Yêu cầu tốc độ xử lý hàng trăm giao dịch/giây, chuẩn HSM quốc tế",
        score: { usb: 0, remote: 1, hsm: 5 },
      },
    ],
  },
];

export function SolutionAdvisor() {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<{
    productSlug: string;
    title: string;
    badge: string;
    icon: string;
    reason: string;
    suitablePoints: string[];
    suggestedAddon: string;
  } | null>(null);

  const handleSelectOption = (optionIndex: number) => {
    const nextAnswers = [...answers, optionIndex];
    setAnswers(nextAnswers);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate scores
      let totalUsb = 0;
      let totalRemote = 0;
      let totalHsm = 0;

      nextAnswers.forEach((ansIndex, qIndex) => {
        const option = QUESTIONS[qIndex].options[ansIndex];
        totalUsb += option.score.usb;
        totalRemote += option.score.remote;
        totalHsm += option.score.hsm;
      });

      if (totalHsm >= totalRemote && totalHsm >= totalUsb && totalHsm >= 9) {
        setResult({
          productSlug: "chu-ky-so-hsm",
          title: "Thiết bị Ký số Tập trung CA2 HSM Server",
          badge: "Phù hợp nhất với Hệ thống lớn & Ký tự động",
          icon: "hsm",
          reason:
            "Tổ chức của bạn có khối lượng ký lớn, đòi hỏi ký tự động từ máy chủ hoặc tích hợp API chuyên sâu vào phần mềm quản trị ERP / Core.",
          suitablePoints: [
            "Tốc độ ký siêu tốc từ 1.200 đến 10.000 chữ ký / giây",
            "Đạt chuẩn bảo mật phần cứng phần cứng bảo mật chuyên dụng HSM",
            "Hỗ trợ phân quyền ký đa người dùng, tích hợp API REST/SOAP mượt mà",
          ],
          suggestedAddon: "Dịch vụ Cấp dấu thời gian CA2 Timestamp (TSA) chứng thực thời điểm",
        });
      } else if (totalRemote >= totalUsb) {
        setResult({
          productSlug: "chu-ky-so-remote-signing",
          title: "Chữ ký số Từ xa CA2 Remote Signing",
          badge: "Lựa chọn tối ưu cho Lãnh đạo hiện đại & Ký di động",
          icon: "remote",
          reason:
            "Bạn ưu tiên tính linh hoạt, cho phép lãnh đạo duyệt chi và ký kết văn bản ngay trên smartphone mọi lúc mọi nơi mà không bị phụ thuộc vào USB vật lý.",
          suitablePoints: [
            "Ký số mọi nơi trên iOS & Android với xác thực Face ID / PIN eID",
            "Không cần cài đặt driver hay cắm thiết bị phần cứng vào máy tính",
            "Tích hợp mượt mà với Hóa đơn điện tử và Hợp đồng lao động số",
          ],
          suggestedAddon: "Phần mềm Hóa đơn điện tử CA2 eInvoice",
        });
      } else {
        setResult({
          productSlug: "chu-ky-so-token",
          title: "Chữ ký số USB Token CA2 (PKI Hardware)",
          badge: "Giải pháp Tiết kiệm & Chuẩn mực cho Kế toán SME",
          icon: "usb",
          reason:
            "Phù hợp hoàn hảo cho doanh nghiệp vừa và nhỏ nộp tờ khai thuế, bảo hiểm xã hội định kỳ trên máy tính cố định với chi phí đầu tư tối ưu nhất.",
          suitablePoints: [
            "Tương thích 100% với Cổng Thuế điện tử gdt.gov.vn, Hải quan, BHXH",
            "Khóa bảo mật mã hóa cứng chống sao chép và chống trích xuất private key",
            "Chi phí tiết kiệm, thủ tục cấp phát chỉ trong 2 giờ làm việc",
          ],
          suggestedAddon: "Phần mềm Kê khai Bảo hiểm Xã hội điện tử CA2 eBHXH",
        });
      }
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="space-y-8">
      {/* Quiz Container */}
      <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
        {!result ? (
          /* Step Question */
          <div className="space-y-6">
            {/* Progress Header */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                <span className="flex items-center gap-1.5 text-primary">
                  <Sparkles className="h-4 w-4" />
                  <span>Bước {currentStep + 1} / {QUESTIONS.length}</span>
                </span>
                <span>Khảo sát giải pháp trong 1 phút</span>
              </div>
              <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Text */}
            <div className="space-y-1.5">
              <h3 className="text-lg sm:text-xl font-bold text-foreground">
                {QUESTIONS[currentStep].question}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {QUESTIONS[currentStep].hint}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-3 pt-2">
              {QUESTIONS[currentStep].options.map((option, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  className="w-full text-left p-4 sm:p-5 rounded-xl border border-border hover:border-primary bg-background hover:bg-primary/5 transition-all flex items-start gap-4 group cursor-pointer"
                >
                  <div className="w-6 h-6 rounded-full border-2 border-border group-hover:border-primary flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold text-muted-foreground group-hover:text-primary">
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm sm:text-base font-semibold text-foreground group-hover:text-primary">
                      {option.text}
                    </div>
                    <div className="text-xs text-muted-foreground leading-relaxed">
                      {option.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Client Note */}
            <div className="pt-2 text-center text-xs text-muted-foreground">
              * Dữ liệu khảo sát không được lưu trữ trên máy chủ, chỉ dùng để gợi ý tại phiên làm việc này.
            </div>
          </div>
        ) : (
          /* Result Card */
          <div className="space-y-6 animate-fadeIn">
            <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-xs sm:text-sm flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span>Hoàn tất khảo sát gợi ý giải pháp</span>
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Làm lại khảo sát</span>
              </button>
            </div>

            <div className="p-6 sm:p-8 bg-gradient-to-br from-primary/10 via-card to-background border-2 border-primary/30 rounded-2xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary text-primary-foreground">
                    {result.badge}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground pt-1">
                    {result.title}
                  </h3>
                </div>
                <div className="p-4 bg-primary/10 text-primary rounded-2xl shrink-0 self-start sm:self-center">
                  {result.icon === "usb" && <KeyRound className="h-8 w-8" />}
                  {result.icon === "remote" && <Smartphone className="h-8 w-8" />}
                  {result.icon === "hsm" && <Server className="h-8 w-8" />}
                </div>
              </div>

              <p className="text-sm text-foreground leading-relaxed">
                {result.reason}
              </p>

              {/* Suitable Points */}
              <div className="space-y-2 pt-2">
                <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Lý do lựa chọn giải pháp này:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {result.suitablePoints.map((pt, i) => (
                    <div key={i} className="p-3 bg-card border border-border rounded-xl text-xs space-y-1">
                      <div className="font-semibold text-foreground flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span>Đặc điểm {i + 1}</span>
                      </div>
                      <p className="text-muted-foreground leading-normal">{pt}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Addon Recommendation */}
              <div className="p-4 bg-background border border-border rounded-xl text-xs flex items-center justify-between gap-4">
                <div>
                  <span className="font-bold text-foreground">Giải pháp gia tăng khuyến nghị kèm theo:</span>{" "}
                  <span className="text-muted-foreground">{result.suggestedAddon}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/quote?product=${result.productSlug}`}
                  className="px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-colors text-center inline-flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Nhận báo giá giải pháp này</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={`/product/${result.productSlug}`}
                  className="px-6 py-3 rounded-xl bg-card hover:bg-muted text-foreground border border-border text-sm font-semibold transition-colors text-center"
                >
                  Xem chi tiết tính năng & biểu phí
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
