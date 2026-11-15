import { MapPin, Calendar, Layers, Headphones, Building, Landmark, ShoppingBag, Truck, Laptop } from "lucide-react";

interface StatItem {
  value: string;
  label: string;
  sub: string;
}

interface CustomerStatsData {
  title?: string;
  stats?: StatItem[];
}

const PARTNER_PLACEHOLDERS = [
  { name: "Tập đoàn Ngân hàng & Tài chính", type: "Khối Tài chính", icon: <Landmark className="h-5 w-5 text-primary" /> },
  { name: "Tập đoàn Sản xuất & Công nghiệp", type: "Khối Sản xuất", icon: <Building className="h-5 w-5 text-primary" /> },
  { name: "Chuỗi Bán lẻ & Siêu thị Toàn quốc", type: "Khối Bán lẻ", icon: <ShoppingBag className="h-5 w-5 text-primary" /> },
  { name: "Tổng công ty Vận tải & Logistics", type: "Khối Logistics", icon: <Truck className="h-5 w-5 text-primary" /> },
  { name: "Doanh nghiệp Viễn thông & CNTT", type: "Khối Công nghệ", icon: <Laptop className="h-5 w-5 text-primary" /> },
];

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
            Hơn hai thập kỷ bảo vệ tính toàn vẹn và giá trị pháp lý cho hàng triệu giao dịch điện tử của doanh nghiệp Việt Nam.
          </p>
        </div>

        {/* 4 Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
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

        {/* Customer / Partner Logos Strip (Placeholder with Explicit Confirmation Note) */}
        <div className="pt-10 border-t border-border/80">
          <div className="text-center mb-6">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest font-mono">
              Đồng hành cùng các tổ chức & doanh nghiệp hàng đầu
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {PARTNER_PLACEHOLDERS.map((partner, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center p-4 rounded-xl border border-dashed border-border bg-surface/40 text-center hover:bg-white hover:border-solid hover:border-primary/30 transition-all"
              >
                <div className="h-9 w-9 rounded-lg bg-white border border-border/70 flex items-center justify-center mb-2 shadow-xs">
                  {partner.icon}
                </div>
                <div className="text-xs font-bold text-foreground leading-tight">
                  {partner.name}
                </div>
                <div className="text-[10px] text-muted-foreground font-mono mt-1">
                  {partner.type}
                </div>
              </div>
            ))}
          </div>

          {/* Business Confirmation Tag */}
          <div className="text-center mt-5">
            <span className="inline-block px-3 py-1 rounded bg-slate-100 text-slate-600 text-[11px] font-mono border border-slate-200">
              [Ghi chú: Dải logo đối tác mẫu — Cần doanh nghiệp xác nhận và cung cấp logo thương mại theo hợp đồng chính thức]
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
