"use client";

import Link from "next/link";
import { BookOpen, FileCheck, ShieldCheck, Download, ArrowRight } from "lucide-react";

interface ProductGuideStepsProps {
  productName: string;
  productSlug?: string;
}

const GUIDE_STEPS = [
  {
    step: "01",
    title: "Chọn gói & Đăng ký",
    desc: "Lựa chọn thời hạn sử dụng phù hợp và gửi thông tin nhu cầu qua biểu mẫu báo giá trực tuyến.",
    icon: FileCheck,
  },
  {
    step: "02",
    title: "Hoàn thiện hồ sơ",
    desc: "Cung cấp hồ sơ pháp lý doanh nghiệp hoặc giấy đề nghị cấp chứng thư số theo mẫu BM-01 của Nacencomm.",
    icon: BookOpen,
  },
  {
    step: "03",
    title: "Cấp phát chứng thư số",
    desc: "Nacencomm tiến hành thẩm định và phát hành chứng thư số công cộng CA2 theo Giấy phép 414/GP‑BTTTT.",
    icon: ShieldCheck,
  },
  {
    step: "04",
    title: "Kích hoạt & Ký số",
    desc: "Cài đặt ứng dụng di động hoặc kết nối thiết bị với máy tính để bắt đầu thực hiện ký số văn bản.",
    icon: Download,
  },
];

export function ProductGuideSteps({ productName }: ProductGuideStepsProps) {
  return (
    <section id="huong-dan" aria-labelledby="guide-steps-heading" className="py-14 sm:py-18 bg-white border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            <BookOpen className="h-3.5 w-3.5" />
            <span>QUY TRÌNH TRIỂN KHAI</span>
          </div>
          <h2 id="guide-steps-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            Hướng dẫn đăng ký & sử dụng {productName}
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            4 bước nhanh gọn, đúng quy định pháp luật để đưa chữ ký số vào vận hành thực tế
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GUIDE_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative rounded-2xl border border-border bg-card p-6 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black text-primary/80" aria-label={`Bước ${item.step}`}>
                      {item.step}
                    </span>
                    <div className="h-10 w-10 rounded-xl bg-primary-50 border border-primary-100 flex items-center justify-center text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-border/60">
                  <span className="text-[11px] text-muted-foreground">
                    Bước {idx + 1} trên 4
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl bg-surface border border-border p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm sm:text-base font-bold text-foreground">
              Cần tài liệu hướng dẫn kỹ thuật chi tiết hoặc phần mềm điều khiển?
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Xem trung tâm hỗ trợ để tải driver, hướng dẫn kích hoạt và tra cứu trạng thái chứng thư số.
            </p>
          </div>
          <Link
            href="/support"
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-white text-xs sm:text-sm font-semibold hover:bg-primary-hover shadow-xs transition-colors"
          >
            <span>Đến Trung tâm Hỗ trợ</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
