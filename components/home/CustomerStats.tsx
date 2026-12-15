import { MapPin, Calendar, Layers, Headphones } from "lucide-react";

interface StatItem {
  value: string;
  label: string;
  sub: string;
}

interface CustomerStatsData {
  title?: string;
  stats?: StatItem[];
}

export function CustomerStats({ data }: { data?: CustomerStatsData }) {
  const verifiedStats: StatItem[] = (data?.stats && data.stats.length > 0) ? data.stats : [
    {
      value: "63",
      label: "Tỉnh thành phố toàn quốc",
      sub: "Mạng lưới dịch vụ và đại lý ủy quyền trên cả nước",
    },
    {
      value: "25+ Năm",
      label: "Lịch sử xây dựng & phát triển",
      sub: "Tiền thân từ 1996 thuộc Bộ Khoa học và Công nghệ",
    },
    {
      value: "20+",
      label: "Sản phẩm & Giải pháp số",
      sub: "Hệ sinh thái chữ ký số và bảo mật dữ liệu toàn diện",
    },
    {
      value: "24/7",
      label: "Vận hành & Hỗ trợ kỹ thuật",
      sub: "Đội ngũ kỹ sư an ninh số chuyên trách luôn sẵn sàng",
    },
  ];

  const getStatIcon = (index: number) => {
    switch (index) {
      case 0:
        return <MapPin className="h-5 w-5 text-primary" />;
      case 1:
        return <Calendar className="h-5 w-5 text-primary" />;
      case 2:
        return <Layers className="h-5 w-5 text-primary" />;
      default:
        return <Headphones className="h-5 w-5 text-primary" />;
    }
  };

  return (
    <section className="section py-16 sm:py-20 lg:py-24 bg-white border-y border-border">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="customer-stats-and-logos">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold">
            Năng lực & Quy mô chứng thực
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
            Tổ chức chứng thực chữ ký số công cộng uy tín
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Hơn hai thập kỷ bảo vệ tính toàn vẹn và giá trị pháp lý cho số lượng lớn giao dịch điện tử của doanh nghiệp Việt Nam.
          </p>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {verifiedStats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-surface/70 border border-border/80 hover:border-primary/40 hover:bg-white hover:shadow-md transition-all duration-200"
            >
              <div className="h-11 w-11 rounded-xl bg-primary-50 flex items-center justify-center mb-4 border border-primary/10">
                {getStatIcon(index)}
              </div>
              <div className="font-heading text-3xl font-black text-primary tracking-tight">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-bold text-foreground">
                {stat.label}
              </div>
              <div className="mt-1 text-xs text-muted-foreground leading-relaxed">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
