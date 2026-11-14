import Link from "next/link";
import { Calculator, Briefcase, Building, Store, ArrowRight } from "lucide-react";

interface AudienceItem {
  id: string;
  title: string;
  audience: string;
  desc: string;
  productTag: string;
  href: string;
  icon: "calculator" | "briefcase" | "building" | "store";
  imageSrc: string;
  imageAlt: string;
}

const AUDIENCE_CARDS: AudienceItem[] = [
  {
    id: "ke-toan",
    title: "Kế toán & Tài chính",
    audience: "Kế toán viên, Kế toán trưởng",
    desc: "Kê khai Thuế, Hải quan, BHXH và phát hành HĐĐT an toàn, cắm USB Token là ký ngay.",
    productTag: "USB Token CA2",
    href: "/solution/ke-toan-tai-chinh",
    icon: "calculator",
    imageSrc: "/images/audience/audience-ke-toan-1440.webp",
    imageAlt: "Kế toán viên sử dụng laptop và chữ ký số phát hành hóa đơn",
  },
  {
    id: "lanh-dao",
    title: "Lãnh đạo & Quản trị",
    audience: "Giám đốc, Quản lý phê duyệt",
    desc: "Ký duyệt hợp đồng và văn bản mọi lúc trên điện thoại, không cần USB Token vật lý.",
    productTag: "Remote Signing",
    href: "/solution?audience=lanh-dao",
    icon: "briefcase",
    imageSrc: "/images/audience/audience-lanh-dao-1440.webp",
    imageAlt: "Lãnh đạo doanh nghiệp sử dụng máy tính bảng phê duyệt văn bản từ xa",
  },
  {
    id: "he-thong-lon",
    title: "Hệ thống lớn & Tập đoàn",
    audience: "Ngân hàng, Viễn thông, ERP",
    desc: "Ký số tự động khối lượng lớn qua máy chủ HSM chuyên dụng, bảo vệ toàn vẹn dữ liệu.",
    productTag: "Ký số HSM Server",
    href: "/solution/tap-doan-tai-chinh",
    icon: "building",
    imageSrc: "/images/audience/audience-he-thong-1440.webp",
    imageAlt: "Phòng máy chủ trung tâm dữ liệu ký số tự động tập trung",
  },
  {
    id: "sme",
    title: "Doanh nghiệp vừa và nhỏ",
    audience: "SME, Startup, Hộ kinh doanh",
    desc: "Gói giải pháp trọn gói tối ưu chi phí, thủ tục kích hoạt nhanh, hỗ trợ kỹ thuật 24/7.",
    productTag: "Combo Doanh nghiệp",
    href: "/solution/doanh-nghiep-sme",
    icon: "store",
    imageSrc: "/images/audience/audience-sme-1440.webp",
    imageAlt: "Nhóm nhân sự quản lý doanh nghiệp vừa và nhỏ thảo luận công việc",
  },
];

export function AudienceQuickSelect() {
  const renderIcon = (type: AudienceItem["icon"]) => {
    switch (type) {
      case "calculator":
        return <Calculator className="h-6 w-6 text-primary" />;
      case "briefcase":
        return <Briefcase className="h-6 w-6 text-primary" />;
      case "building":
        return <Building className="h-6 w-6 text-primary" />;
      case "store":
        return <Store className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <section id="audience-select" className="section py-14 sm:py-18 lg:py-20 bg-surface border-b border-border/80">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            <span>ĐỊNH HƯỚNG THEO NHU CẦU NGHIỆP VỤ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            Chọn nhanh giải pháp theo vai trò &amp; nhu cầu
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Mỗi vị trí công việc có đặc thù vận hành riêng — Nacencomm thiết kế gói giải pháp chuyên biệt tương ứng
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AUDIENCE_CARDS.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group flex flex-col justify-between h-full rounded-2xl bg-card p-5 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-200"
            >
              <div className="flex-1 flex flex-col space-y-3.5">
                {/* Thumbnail Image with aspect-video & rounded-xl */}
                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-muted border border-border/60">
                  <picture>
                    <source
                      media="(max-width: 639px)"
                      srcSet={card.imageSrc.replace("-1440.webp", "-390.webp")}
                      type="image/webp"
                    />
                    <source
                      media="(max-width: 1023px)"
                      srcSet={card.imageSrc.replace("-1440.webp", "-768.webp")}
                      type="image/webp"
                    />
                    <img
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      loading="lazy"
                      width={800}
                      height={450}
                      className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                    />
                  </picture>
                  <div className="absolute top-2.5 right-2.5">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/95 backdrop-blur-xs text-primary border border-border/80 shadow-xs">
                      {card.productTag}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-lg bg-primary-50 flex items-center justify-center shrink-0 border border-primary/10 group-hover:bg-primary group-hover:text-white transition-colors duration-200">
                    <span className="group-hover:text-white transition-colors">
                      {renderIcon(card.icon)}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs text-primary font-semibold mt-0.5">
                      {card.audience}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                  {card.desc}
                </p>
              </div>

              <div className="pt-3.5 mt-3.5 border-t border-border/80 flex items-center justify-between text-xs font-semibold text-primary group-hover:translate-x-0.5 transition-transform">
                <span>Xem giải pháp</span>
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
