"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calculator,
  Calendar,
  BellRing,
  Sparkles,
  Search,
  Clock,
  ArrowRight,
  Lock,
  Filter,
} from "lucide-react";
import { UTILITIES } from "@/data/utilities";

const ICON_MAP: Record<string, React.ReactNode> = {
  calculator: <Calculator className="h-6 w-6 text-primary" />,
  calendar: <Calendar className="h-6 w-6 text-primary" />,
  bell: <BellRing className="h-6 w-6 text-primary" />,
  sparkles: <Sparkles className="h-6 w-6 text-primary" />,
  search: <Search className="h-6 w-6 text-primary" />,
  clock: <Clock className="h-6 w-6 text-amber-600" />,
};

const AUDIENCES = [
  "Tất cả",
  "Kế toán",
  "Người lao động",
  "Chủ doanh nghiệp",
  "Hộ kinh doanh",
];

export function UtilityDirectory() {
  const [selectedAudience, setSelectedAudience] = useState<string>("Tất cả");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filtered = UTILITIES.filter((tool) => {
    const matchesAudience =
      selectedAudience === "Tất cả" ||
      tool.targetAudience.some((aud) =>
        aud.toLowerCase().includes(selectedAudience.toLowerCase())
      );

    const matchesSearch =
      searchQuery.trim() === "" ||
      tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.tagline.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesAudience && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-5 bg-card border border-border rounded-2xl shadow-sm">
        {/* Audience Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
          <span className="text-muted-foreground mr-1 flex items-center gap-1">
            <Filter className="h-3.5 w-3.5" /> Đối tượng:
          </span>
          {AUDIENCES.map((aud) => (
            <button
              key={aud}
              type="button"
              onClick={() => setSelectedAudience(aud)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                selectedAudience === aud
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-muted hover:bg-muted/80 text-foreground"
              }`}
            >
              {aud}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[260px]">
          <Search className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm tiện ích..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-input bg-background text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {/* Utilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tien-ich/${tool.slug}`}
            className="group bg-card border border-border rounded-2xl p-6 shadow-sm hover:border-primary/60 hover:shadow-md transition-all flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary group-hover:text-white transition-colors">
                  {ICON_MAP[tool.icon] || <Calculator className="h-6 w-6 text-primary" />}
                </div>
                {tool.badge && (
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700 border border-amber-500/30">
                    {tool.badge}
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                  {tool.shortTitle}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {tool.tagline}
                </p>
              </div>

              {/* Target Audience Pills */}
              <div className="flex flex-wrap gap-1">
                {tool.targetAudience.slice(0, 3).map((aud, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-muted text-muted-foreground"
                  >
                    {aud}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-border flex items-center justify-between text-xs font-semibold text-primary">
              <span>Sử dụng tiện ích</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>

      {/* No results fallback */}
      {filtered.length === 0 && (
        <div className="text-center py-12 p-6 bg-card border border-border rounded-2xl text-muted-foreground space-y-2">
          <p className="font-semibold text-foreground">Không tìm thấy tiện ích phù hợp</p>
          <p className="text-xs">Vui lòng thử tìm kiếm với từ khóa khác hoặc chọn nhóm đối tượng khác.</p>
        </div>
      )}

      {/* Privacy Commitment Banner */}
      <div className="p-6 bg-slate-900 text-white rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl shrink-0 mt-0.5">
            <Lock className="h-6 w-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white">
              Cam kết Bảo mật & Quyền riêng tư 100% Client-Side
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              Mọi công cụ tính lương, mô phỏng thuế và lịch kê khai đều chạy trực tiếp trên trình duyệt web của bạn. Hệ thống máy chủ của Nacencomm nghiêm ngặt không lưu trữ bất kỳ số liệu tiền lương hay thông tin cá nhân nào bạn nhập vào các công cụ này.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
