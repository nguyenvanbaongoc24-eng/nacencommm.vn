import Link from "next/link";
import Image from "next/image";
import { Smartphone, KeyRound, Server, Receipt, ArrowRight, Check, Network, Zap } from "lucide-react";

interface SolutionItem {
  id: string;
  title: string;
  desc: string;
  icon: string;
  highlights: string[];
  href: string;
}

interface SolutionGroupsData {
  title: string;
  subtitle: string;
  groups: SolutionItem[];
}

export function SolutionGroups({ data }: { data: SolutionGroupsData }) {
  const getIcon = (type: string) => {
    switch (type) {
      case "smartphone":
        return <Smartphone className="h-6 w-6 text-primary" />;
      case "key-round":
        return <KeyRound className="h-6 w-6 text-primary" />;
      case "server":
        return <Server className="h-6 w-6 text-primary" />;
      case "receipt":
        return <Receipt className="h-6 w-6 text-primary" />;
      default:
        return <Smartphone className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <section id="solutions" className="section py-16 sm:py-20 lg:py-24 bg-surface">
      <div className="wrap mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full" data-visual="solutions-grid">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold font-mono">
            NHÓM GIẢI PHÁP CHỮ KÝ SỐ & BẢO MẬT
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
            {data.title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">
            {data.subtitle}
          </p>
        </div>

        {/* Connected Ecosystem Visual Hub */}
        <div className="mb-12 overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* 3D Ecosystem Connected Render */}
            <div className="lg:col-span-6 relative group">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-800 shadow-md">
                <Image
                  src="/images/solutions/ecosystem-hub-3d.png"
                  alt="Sơ đồ hệ sinh thái kết nối giải pháp an ninh mật mã và ký số Nacencomm CA2"
                  width={720}
                  height={450}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] bg-blue-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-blue-800 text-blue-300">
                    <Network className="h-3.5 w-3.5 text-blue-400" />
                    <span>CA2 Digital Trust Hub</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 bg-black/60 px-2 py-0.5 rounded">
                    Sơ đồ kết nối 3D
                  </span>
                </div>
              </div>
            </div>

            {/* Ecosystem Architecture & Pillars */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold font-mono">
                <Zap className="h-3.5 w-3.5 text-primary" />
                <span>LIÊN THÔNG ĐỒNG BỘ TOÀN DOANH NGHIỆP</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                Một hạ tầng xác thực — Bốn trụ cột giao dịch số an toàn
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Hệ sinh thái Nacencomm CA2 vận hành trên lõi mật mã chuẩn quốc gia và quốc tế, kết nối liền mạch từ thiết bị cá nhân đến máy chủ trung tâm và cổng dịch vụ công thuế, hải quan, bảo hiểm xã hội.
              </p>

              {/* 4 Interactive Connected Pillars */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <Smartphone className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>Ký số Di động</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">Phê duyệt từ xa qua FaceID / PIN</p>
                </div>
                <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <KeyRound className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>USB Token PKI</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">Phần cứng chống sao chép khóa</p>
                </div>
                <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <Server className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>Máy chủ HSM</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">Xử lý hàng triệu chữ ký / ngày</p>
                </div>
                <div className="rounded-lg bg-surface p-3 border border-border/80 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <Receipt className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>Hóa đơn & Hợp đồng</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground">Chuẩn Thông tư 78 Tổng cục Thuế</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.groups.map((group) => {
            const categoryBadge =
              group.id === "remote-signing"
                ? "NỀN TẢNG CLOUD"
                : group.id === "usb-token"
                ? "PHẦN CỨNG PKI"
                : group.id === "hsm-enterprise"
                ? "HẠ TẦNG ENTERPRISE"
                : "NGHIỆP VỤ THUẾ";

            return (
              <div
                key={group.id}
                className="flex flex-col justify-between rounded-xl bg-card p-6 border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-200 group relative"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-12 w-12 rounded-xl bg-primary-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      {getIcon(group.icon)}
                    </div>
                    <span className="text-[10px] font-mono font-semibold tracking-wider px-2 py-0.5 rounded bg-surface border border-border text-muted-foreground uppercase">
                      {categoryBadge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {group.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {group.desc}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-border/70 text-xs text-foreground">
                    {group.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-4 border-t border-border/40">
                  <Link
                    href={group.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform"
                  >
                    <span>Khám phá {group.title.split("(")[0].trim()}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}