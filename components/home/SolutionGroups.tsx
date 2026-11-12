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
                  src="/images/solutions/ecosystem-hub-1440.webp"
                  alt="Sơ đồ minh họa hệ sinh thái kết nối các giải pháp giao dịch số"
                  width={720}
                  height={450}
                  unoptimized
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] bg-blue-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-blue-800 text-blue-300">
                    <Network className="h-3.5 w-3.5 text-blue-400" />
                    <span>Digital Trust Hub</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-300 bg-black/60 px-2 py-0.5 rounded">
                    Mô phỏng 3D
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

            const cardImages: Record<string, { src: string; alt: string }> = {
              "remote-signing": {
                src: "/images/products/remote-signing-1440.webp",
                alt: "Minh họa giải pháp ký số từ xa qua ứng dụng di động",
              },
              "usb-token": {
                src: "/images/products/usb-token-1440.webp",
                alt: "Minh họa thiết bị phần cứng ký số bảo mật PKI",
              },
              "hsm-enterprise": {
                src: "/images/products/hsm-server-1440.webp",
                alt: "Minh họa máy chủ ký số doanh nghiệp tốc độ cao",
              },
              "einvoice-tsa": {
                src: "/images/products/einvoice-1440.webp",
                alt: "Minh họa quy trình phát hành hóa đơn điện tử và dấu thời gian",
              },
            };

            const cardImg = cardImages[group.id];

            return (
              <div
                key={group.id}
                className="flex flex-col justify-between rounded-xl bg-card p-6 border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-200 group relative"
              >
                <div className="space-y-4">
                  {cardImg && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface border border-border/60">
                      <Image
                        src={cardImg.src}
                        alt={cardImg.alt}
                        width={360}
                        height={225}
                        unoptimized
                        loading="lazy"
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-xl bg-primary-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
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

        {/* Extended Solutions Ecosystem: eContract, TPPOS, Bitdefender */}
        <div className="mt-12 pt-10 border-t border-border/80">
          <div className="text-center mb-8 space-y-2">
            <span className="text-xs font-mono font-bold text-primary uppercase tracking-wider bg-primary-50 px-3 py-1 rounded-full">
              GIẢI PHÁP MỞ RỘNG & ĐỐI TÁC TIN CẬY
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground">
              Tích hợp đa nền tảng trong hệ sinh thái số
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* eContract */}
            <div className="rounded-xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-md transition-all group flex flex-col justify-between">
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface border border-border/60">
                  <Image
                    src="/images/products/econtract-1440.webp"
                    alt="Minh họa phần mềm hợp đồng điện tử eContract"
                    width={400}
                    height={250}
                    unoptimized
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-semibold text-primary uppercase">GIAO KẾT ĐA BÊN</span>
                  <h4 className="text-base font-bold text-foreground">Hợp đồng điện tử (eContract)</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Quy trình ký hợp đồng kinh tế và lao động không giấy tờ, pháp lý vững chắc theo Luật Giao dịch điện tử.
                  </p>
                </div>
              </div>
              <div className="pt-4 mt-3 border-t border-border/40">
                <Link href="/solution" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform">
                  <span>Xem giải pháp hợp đồng</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* TPPOS */}
            <div className="rounded-xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-md transition-all group flex flex-col justify-between">
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface border border-border/60">
                  <Image
                    src="/images/products/tppos-pos-1440.webp"
                    alt="Minh họa giải pháp quản lý bán hàng TPPOS"
                    width={400}
                    height={250}
                    unoptimized
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-amber-800 uppercase">BÁN LẺ & F&B</span>
                  <h4 className="text-base font-bold text-foreground">Quản lý bán hàng TPPOS</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Phần mềm quản trị điểm bán, xuất hóa đơn điện tử khởi tạo từ máy tính tiền trực tiếp theo Thông tư 78.
                  </p>
                </div>
              </div>
              <div className="pt-4 mt-3 border-t border-border/40">
                <Link href="/solution" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform">
                  <span>Khám phá điểm bán TPPOS</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Bitdefender */}
            <div className="rounded-xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-md transition-all group flex flex-col justify-between">
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-surface border border-border/60">
                  <Image
                    src="/images/security/bitdefender-cyber-1440.webp"
                    alt="Minh họa an ninh mạng và bảo vệ điểm cuối doanh nghiệp"
                    width={400}
                    height={250}
                    unoptimized
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase">AN NINH DOANH NGHIỆP</span>
                  <h4 className="text-base font-bold text-foreground">Bảo mật điểm cuối Bitdefender</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Bảo vệ toàn diện hệ thống máy trạm, máy chủ và chống mã độc tống tiền (ransomware) cho doanh nghiệp.
                  </p>
                </div>
              </div>
              <div className="pt-4 mt-3 border-t border-border/40">
                <Link href="/solution" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform">
                  <span>Giải pháp bảo mật mạng</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}