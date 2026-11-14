import Link from "next/link";
import { FileSignature, Receipt, Smartphone, ArrowRight, ShieldCheck } from "lucide-react";

interface ScenarioItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  workflow: string[];
  productLink: {
    label: string;
    href: string;
  };
  icon: "file-signature" | "receipt" | "smartphone";
}

const SCENARIOS: ScenarioItem[] = [
  {
    id: "ky-hop-dong-noi-bo",
    badge: "Hợp đồng & Văn bản",
    title: "Ký hợp đồng điện tử và văn bản nội bộ",
    description: "Doanh nghiệp luân chuyển và ký duyệt hợp đồng kinh tế, biên bản nghiệm thu, quyết định nội bộ giữa các phòng ban mà không cần in giấy.",
    workflow: [
      "Khởi tạo văn bản định dạng PDF trên phần mềm quản lý",
      "Ký số điện tử bằng USB Token hoặc xác thực di động",
      "Gửi trực tiếp đến đối tác với chứng thư số hợp lệ",
    ],
    productLink: {
      label: "Xem giải pháp Ký hợp đồng",
      href: "/product/chu-ky-so-tu-xa",
    },
    icon: "file-signature",
  },
  {
    id: "phat-hanh-hoa-don",
    badge: "Hóa đơn & Kê khai",
    title: "Phát hành hóa đơn điện tử và kê khai công",
    description: "Bộ phận kế toán ký số hóa đơn điện tử theo Thông tư 78/Nghị định 123, kê khai Thuế, Hải quan và Bảo hiểm xã hội điện tử định kỳ.",
    workflow: [
      "Lập hóa đơn trên phần mềm hóa đơn điện tử",
      "Ký số bảo mật bằng thiết bị USB Token CA2",
      "Truyền dữ liệu trực tiếp tới hệ thống cơ quan Thuế",
    ],
    productLink: {
      label: "Xem giải pháp Kế toán",
      href: "/product/chu-ky-so-usb-token",
    },
    icon: "receipt",
  },
  {
    id: "ky-tu-xa-lanh-dao",
    badge: "Điều hành & Phê duyệt",
    title: "Ký số từ xa cho lãnh đạo và quản lý",
    description: "Ban giám đốc phê duyệt chứng từ, văn bản thanh toán và hợp đồng khi đi công tác qua ứng dụng di động mà không cần gắn thiết bị USB Token.",
    workflow: [
      "Nhận thông báo văn bản cần phê duyệt trên điện thoại",
      "Kiểm tra nội dung tài liệu và xác thực danh tính",
      "Hoàn tất ký số an toàn và lưu trữ nhanh chóng",
    ],
    productLink: {
      label: "Xem giải pháp Remote Signing",
      href: "/product/chu-ky-so-tu-xa",
    },
    icon: "smartphone",
  },
];

export function ApplicationScenarios() {
  const renderIcon = (type: ScenarioItem["icon"]) => {
    switch (type) {
      case "file-signature":
        return <FileSignature className="h-6 w-6 text-primary" />;
      case "receipt":
        return <Receipt className="h-6 w-6 text-primary" />;
      case "smartphone":
        return <Smartphone className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <section id="application-scenarios" className="section py-16 sm:py-20 lg:py-24 bg-surface border-y border-border/80">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="application-scenarios-grid">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            <span>KỊCH BẢN VẬN HÀNH THỰC TẾ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-normal [text-wrap:pretty]">
            Kịch bản ứng dụng chữ ký số trong vận hành doanh nghiệp
          </h2>
          <p className="text-base text-muted-foreground [text-wrap:pretty]">
            Mô tả quy trình ký số thực tế theo từng nghiệp vụ quản trị, kế toán và phê duyệt điều hành
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {SCENARIOS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl bg-card p-6 sm:p-8 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center border border-primary/10 text-primary">
                    {renderIcon(item.icon)}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-surface text-primary border border-border">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug [text-wrap:pretty]">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed [text-wrap:pretty]">
                  {item.description}
                </p>

                <div className="pt-3 border-t border-border/70 space-y-2.5">
                  <div className="text-xs font-semibold text-foreground">Quy trình thực hiện:</div>
                  <ol className="space-y-2 text-xs text-muted-foreground">
                    {item.workflow.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="h-4 w-4 rounded-full bg-primary-50 text-primary font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5 border border-primary/20">
                          {idx + 1}
                        </span>
                        <span className="leading-snug text-foreground/90">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border/80">
                <Link
                  href={item.productLink.href}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover hover:underline transition-colors"
                >
                  <span>{item.productLink.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
