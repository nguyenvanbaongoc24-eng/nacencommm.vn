"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Inbox,
  PenSquare,
  Image as ImageIcon,
  FileSpreadsheet,
  Shield,
  Search,
  LogOut,
  Lock,
  ArrowUpRight,
  TrendingUp,
  Eye,
  Plus,
  ExternalLink,
  AlertTriangle,
} from "lucide-react";
import initialLeads from "@/data/mock/studio-leads.json";
import initialBanners from "@/data/mock/studio-banners.json";
import postsData from "@/data/mock/posts.json";
import { Post } from "@/types/content";

export type Role = "admin" | "editor" | "sales" | "viewer";
type NavItem = "overview" | "leads" | "posts" | "banners" | "quotes";

interface LeadItem {
  id: string;
  createdAt: string;
  productSlug: string;
  subscriptionYears: number;
  quantity: number;
  companyName: string;
  taxId: string;
  representativeName: string;
  jobTitle: string;
  city: string;
  phoneNumber: string;
  email: string;
  preferredContactChannel: string;
  notes: string;
  status: "new" | "contacted" | "qualified" | "quoted" | "closed";
  assignedRepId: string;
}

export function StudioApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [currentRole, setCurrentRole] = useState<Role>("admin");
  const [activeNav, setActiveNav] = useState<NavItem>("overview");

  // Leads state
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads as LeadItem[]);
  const [leadFilterStatus, setLeadFilterStatus] = useState<string>("all");
  const [leadSearchQuery, setLeadSearchQuery] = useState("");
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);

  // Banners state
  const [banners, setBanners] = useState(initialBanners);

  // Post Editor state
  const [posts, setPosts] = useState<Post[]>(postsData as Post[]);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostCategory, setNewPostCategory] = useState<Post["category"]>("Bảo mật số");
  const [newPostExcerpt, setNewPostExcerpt] = useState("");
  const [showNewPostModal, setShowNewPostModal] = useState(false);

  // Filter navigation by role
  const canAccessNav = (nav: NavItem): boolean => {
    switch (currentRole) {
      case "admin":
        return true;
      case "editor":
        return ["overview", "posts", "banners"].includes(nav);
      case "sales":
        return ["overview", "leads", "quotes"].includes(nav);
      case "viewer":
        return ["overview"].includes(nav);
    }
  };

  const filteredLeads = leads.filter((item) => {
    const matchesStatus =
      leadFilterStatus === "all" ? true : item.status === leadFilterStatus;
    const matchesSearch =
      item.companyName.toLowerCase().includes(leadSearchQuery.toLowerCase()) ||
      item.representativeName.toLowerCase().includes(leadSearchQuery.toLowerCase()) ||
      item.taxId.includes(leadSearchQuery) ||
      item.phoneNumber.includes(leadSearchQuery);
    return matchesStatus && matchesSearch;
  });

  const updateLeadStatus = (id: string, newStatus: LeadItem["status"]) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l))
    );
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  const toggleBannerStatus = (id: string) => {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b))
    );
  };

  const handleAddPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim()) return;

    const newPost = {
      id: `post-${Date.now()}`,
      slug: newPostTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: newPostTitle,
      category: newPostCategory,
      summary: newPostExcerpt || "Tóm tắt bài viết mới cập nhật...",
      publishedDate: new Date().toLocaleDateString("vi-VN"),
      readTime: "4 phút đọc",
      author: `Ban Biên tập Studio (${currentRole.toUpperCase()})`,
      tags: ["Chữ ký số", "CA2"],
    };

    setPosts([newPost, ...posts]);
    setNewPostTitle("");
    setNewPostExcerpt("");
    setShowNewPostModal(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="sm:mx-auto sm:w-full sm:max-w-md text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono font-medium border border-blue-500/20">
            <Lock className="h-3.5 w-3.5" />
            <span>NACENCOMM INTERNAL WORKSPACE</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Nacencomm Studio
          </h2>
          <p className="text-xs text-slate-400">
            Cổng điều hành và quản trị nội dung & lead kinh doanh CA2
          </p>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-slate-900 border border-slate-800 py-8 px-6 shadow-xl rounded-xl sm:px-10 space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsLoggedIn(true);
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Email nhân sự (@nacencomm.vn)
                </label>
                <input
                  type="email"
                  defaultValue="admin@nacencomm.vn"
                  required
                  className="mt-1 block w-full px-3 py-2 text-xs rounded-md bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">
                  Mật khẩu bảo mật
                </label>
                <input
                  type="password"
                  defaultValue="••••••••••••"
                  required
                  className="mt-1 block w-full px-3 py-2 text-xs rounded-md bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Chọn quyền hạn trải nghiệm (Demo RBAC)
                </label>
                <select
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value as Role)}
                  className="w-full px-3 py-2 text-xs rounded-md bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="admin">Quản trị viên (Admin - Full quyền)</option>
                  <option value="editor">Biên tập viên (Editor - Bài viết & Banner)</option>
                  <option value="sales">Chuyên viên Kinh doanh (Sales - Lead & Báo giá)</option>
                  <option value="viewer">Quan sát viên (Viewer - Chỉ xem)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 focus:outline-none transition-colors shadow-sm"
              >
                Đăng nhập vào Studio
              </button>
            </form>

            <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
              <Link href="/" className="hover:text-white flex items-center gap-1">
                <span>← Trở về Trang chủ Nacencomm</span>
              </Link>
              <span className="font-mono text-[11px] text-slate-400">v2.4.0-preview</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans text-xs">
      {/* Sidebar - Compact High-Density */}
      <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between shrink-0">
        <div>
          {/* Brand header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="h-7 w-7 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-xs shadow-sm">
                N
              </div>
              <div>
                <div className="font-bold text-slate-100 leading-tight">Nacencomm Studio</div>
                <div className="text-[10px] text-slate-400 font-mono">Workspace Admin</div>
              </div>
            </div>
            <Link
              href="/"
              target="_blank"
              title="Mở website công khai"
              className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Role Switcher Toolbar (Crucial for testing RBAC) */}
          <div className="p-3 bg-slate-950/50 border-b border-slate-800/80 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="font-medium flex items-center gap-1">
                <Shield className="h-3 w-3 text-blue-400" />
                Vai trò kiểm thử:
              </span>
              <span className="font-mono uppercase font-bold text-blue-400 text-[10px] px-1.5 py-0.5 rounded bg-blue-950 border border-blue-800">
                {currentRole}
              </span>
            </div>
            <select
              aria-label="Chuyển đổi vai trò người dùng (Demo)"
              value={currentRole}
              onChange={(e) => {
                const newRole = e.target.value as Role;
                setCurrentRole(newRole);
                if (!canAccessNav(activeNav)) {
                  setActiveNav("overview");
                }
              }}
              className="w-full bg-slate-800 border border-slate-700 text-slate-200 text-xs rounded px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="admin">Quản trị viên (Admin)</option>
              <option value="editor">Biên tập viên (Editor)</option>
              <option value="sales">Kinh doanh (Sales)</option>
              <option value="viewer">Quan sát viên (Viewer)</option>
            </select>
          </div>

          {/* Nav Items */}
          <nav className="p-2 space-y-1">
            {canAccessNav("overview") && (
              <button
                type="button"
                onClick={() => setActiveNav("overview")}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium text-left transition-colors ${
                  activeNav === "overview"
                    ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <LayoutDashboard className="h-4 w-4 shrink-0" />
                <span>Tổng quan Dashboard</span>
              </button>
            )}

            {canAccessNav("leads") && (
              <button
                type="button"
                onClick={() => setActiveNav("leads")}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md font-medium text-left transition-colors ${
                  activeNav === "leads"
                    ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Inbox className="h-4 w-4 shrink-0" />
                  <span>Hộp thư Lead Báo giá</span>
                </div>
                <span className="px-1.5 py-0.2 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-mono">
                  {leads.filter((l) => l.status === "new").length} mới
                </span>
              </button>
            )}

            {canAccessNav("posts") && (
              <button
                type="button"
                onClick={() => setActiveNav("posts")}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium text-left transition-colors ${
                  activeNav === "posts"
                    ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <PenSquare className="h-4 w-4 shrink-0" />
                <span>Soạn bài & Tin tức</span>
              </button>
            )}

            {canAccessNav("banners") && (
              <button
                type="button"
                onClick={() => setActiveNav("banners")}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium text-left transition-colors ${
                  activeNav === "banners"
                    ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <ImageIcon className="h-4 w-4 shrink-0" />
                <span>Quản lý Banner</span>
              </button>
            )}

            {canAccessNav("quotes") && (
              <button
                type="button"
                onClick={() => setActiveNav("quotes")}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-md font-medium text-left transition-colors ${
                  activeNav === "quotes"
                    ? "bg-blue-600/20 text-blue-400 border border-blue-500/30"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <FileSpreadsheet className="h-4 w-4 shrink-0" />
                <span>Mẫu Báo giá Dịch vụ</span>
              </button>
            )}
          </nav>
        </div>

        {/* User profile & Logout */}
        <div className="p-3 border-t border-slate-800 bg-slate-900/60">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="h-7 w-7 rounded-full bg-slate-700 flex items-center justify-center font-bold text-slate-300 text-xs shrink-0">
                NC
              </div>
              <div className="truncate">
                <div className="font-semibold text-slate-200 truncate">Nguyễn Cán Bộ</div>
                <div className="text-[10px] text-slate-400 truncate">nguyen.cb@nacencomm.vn</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsLoggedIn(false)}
              title="Đăng xuất"
              className="text-slate-400 hover:text-red-400 p-1 rounded hover:bg-slate-800 shrink-0"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-slate-950 overflow-y-auto">
        {/* Demo Warning Banner */}
        <div className="bg-amber-500/15 border-b border-amber-500/30 px-6 py-2 flex items-center justify-between text-[11px] text-amber-300 shrink-0">
          <div className="flex items-center gap-2">
            <span className="font-bold px-1.5 py-0.5 rounded bg-amber-500/25 text-amber-200 border border-amber-500/40 uppercase font-mono text-[10px]">
              Demo
            </span>
            <span>
              <strong>Lưu ý:</strong> Bản demo giao diện, chưa có đăng nhập và phân quyền thật. Cần kết nối hệ thống xác thực Strapi / Codex trước khi triển khai chính thức.
            </span>
          </div>
          <span className="text-amber-400/80 font-mono text-[10px] hidden sm:inline">
            Yêu cầu cấu hình STUDIO_DEMO=1
          </span>
        </div>

        {/* Top Header */}
        <header className="h-12 border-b border-slate-800 bg-slate-900/50 px-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="font-mono text-slate-400">studio /</span>
            <span className="font-semibold text-slate-200 uppercase tracking-wide">
              {activeNav}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Hệ thống Online
            </span>
            <span className="text-slate-400">|</span>
            <span className="text-[11px] text-slate-400">
              Mock Data v1.0 • Chế độ xem: <strong className="text-slate-200 uppercase">{currentRole}</strong>
            </span>
          </div>
        </header>

        {/* View Switcher Body */}
        <div className="p-6 space-y-6 flex-1">
          {/* VIEW: OVERVIEW */}
          {activeNav === "overview" && (
            <div className="space-y-6 animate-tab-pane">
              {/* Stat Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-lg bg-slate-900 border border-slate-800 p-4 space-y-1">
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                    Tổng Lead Tiếp nhận
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="text-2xl font-bold text-white font-mono">{leads.length}</div>
                    <span className="text-[11px] text-emerald-400 flex items-center font-mono">
                      <TrendingUp className="h-3 w-3 mr-0.5" /> +12%
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400">4 lead mới trong 24h qua</div>
                </div>

                <div className="rounded-lg bg-slate-900 border border-slate-800 p-4 space-y-1">
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                    Lead Chờ Xử lý
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="text-2xl font-bold text-amber-400 font-mono">
                      {leads.filter((l) => l.status === "new").length}
                    </div>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 font-mono">
                      Cần gọi ngay
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400">Ưu tiên ký số từ xa & HSM</div>
                </div>

                <div className="rounded-lg bg-slate-900 border border-slate-800 p-4 space-y-1">
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                    Bài viết Công bố
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="text-2xl font-bold text-blue-400 font-mono">{posts.length}</div>
                    <span className="text-[10px] text-slate-400 font-mono">3 chuyên mục</span>
                  </div>
                  <div className="text-[10px] text-slate-400">100% chuẩn SEO & Canonical</div>
                </div>

                <div className="rounded-lg bg-slate-900 border border-slate-800 p-4 space-y-1">
                  <div className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                    Banner Đang Chạy
                  </div>
                  <div className="flex items-baseline justify-between">
                    <div className="text-2xl font-bold text-purple-400 font-mono">
                      {banners.filter((b) => b.isActive).length} / {banners.length}
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono">Active</span>
                  </div>
                  <div className="text-[10px] text-slate-400">2 chiến dịch truyền thông</div>
                </div>
              </div>

              {/* Recent Lead Pipeline Preview */}
              <div className="rounded-lg bg-slate-900 border border-slate-800 overflow-hidden">
                <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                  <div className="font-semibold text-slate-200">
                    Lead Báo giá Gần đây (Mới nhất)
                  </div>
                  {canAccessNav("leads") && (
                    <button
                      type="button"
                      onClick={() => setActiveNav("leads")}
                      className="text-xs text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <span>Xem tất cả {leads.length} lead</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-950/40 text-[11px] text-slate-400 font-mono">
                        <th className="py-2.5 px-4 font-normal">DOANH NGHIỆP</th>
                        <th className="py-2.5 px-4 font-normal">SẢN PHẨM</th>
                        <th className="py-2.5 px-4 font-normal">NGƯỜI LIÊN HỆ</th>
                        <th className="py-2.5 px-4 font-normal">TRẠNG THÁI</th>
                        <th className="py-2.5 px-4 font-normal">THỜI GIAN</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      {leads.slice(0, 4).map((lead) => (
                        <tr key={lead.id} className="hover:bg-slate-800/30">
                          <td className="py-2.5 px-4">
                            <div className="font-medium text-slate-200">{lead.companyName}</div>
                            <div className="text-[10px] text-slate-400 font-mono">MST: {lead.taxId}</div>
                          </td>
                          <td className="py-2.5 px-4 font-mono text-[11px]">
                            {lead.productSlug}
                          </td>
                          <td className="py-2.5 px-4">
                            <div>{lead.representativeName}</div>
                            <div className="text-[10px] text-slate-400 font-mono">{lead.phoneNumber}</div>
                          </td>
                          <td className="py-2.5 px-4">
                            <span
                              className={`inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                                lead.status === "new"
                                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                  : lead.status === "contacted"
                                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                  : lead.status === "qualified"
                                  ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                                  : lead.status === "quoted"
                                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                                  : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              }`}
                            >
                              {lead.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 font-mono text-[10px] text-slate-400">
                            {new Date(lead.createdAt).toLocaleTimeString("vi-VN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}{" "}
                            {new Date(lead.createdAt).toLocaleDateString("vi-VN")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* VIEW: LEADS INBOX */}
          {activeNav === "leads" && canAccessNav("leads") && (
            <div className="space-y-4 animate-tab-pane">
              {/* Synthetic Data Warning */}
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200 flex items-start gap-2.5">
                <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold text-amber-100">
                    Dữ liệu mẫu giả định (Synthetic Mock Leads):
                  </p>
                  <p className="text-amber-200/90 leading-relaxed text-[11px]">
                    Toàn bộ thông tin doanh nghiệp, số điện thoại và mã số thuế hiển thị trong danh sách này là dữ liệu giả lập phục vụ kiểm thử giao diện Studio, hoàn toàn không phải thông tin khách hàng thực tế của Nacencomm.
                  </p>
                </div>
              </div>

              {/* Filter & Search Bar */}
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-slate-900 p-3 rounded-lg border border-slate-800">
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={leadSearchQuery}
                    onChange={(e) => setLeadSearchQuery(e.target.value)}
                    placeholder="Tìm theo MST, công ty, SĐT..."
                    className="w-full bg-slate-800 border border-slate-700 rounded pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
                  <span className="text-slate-400 text-[11px] shrink-0">Lọc:</span>
                  {[
                    { id: "all", label: "Tất cả" },
                    { id: "new", label: "Mới" },
                    { id: "contacted", label: "Đã liên hệ" },
                    { id: "qualified", label: "Đạt chuẩn" },
                    { id: "quoted", label: "Đã báo giá" },
                    { id: "closed", label: "Hoàn tất" },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setLeadFilterStatus(f.id)}
                      className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors shrink-0 ${
                        leadFilterStatus === f.id
                          ? "bg-blue-600 text-white"
                          : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Data Table */}
              <div className="rounded-lg bg-slate-900 border border-slate-800 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-950/40 text-[11px] text-slate-400 font-mono">
                        <th className="py-2.5 px-4 font-normal">DOANH NGHIỆP / MST</th>
                        <th className="py-2.5 px-4 font-normal">GÓI YÊU CẦU</th>
                        <th className="py-2.5 px-4 font-normal">NGƯỜI ĐẠI DIỆN</th>
                        <th className="py-2.5 px-4 font-normal">KÊNH NHẬN</th>
                        <th className="py-2.5 px-4 font-normal">TRẠNG THÁI</th>
                        <th className="py-2.5 px-4 font-normal text-right">THAO TÁC</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      {filteredLeads.map((lead) => (
                        <tr
                          key={lead.id}
                          className="hover:bg-slate-800/30 cursor-pointer"
                          onClick={() => setSelectedLead(lead)}
                        >
                          <td className="py-2.5 px-4">
                            <div className="font-semibold text-slate-100">{lead.companyName}</div>
                            <div className="text-[10px] text-slate-400 font-mono">
                              MST: {lead.taxId} • {lead.city}
                            </div>
                          </td>
                          <td className="py-2.5 px-4">
                            <div className="font-mono text-[11px] text-slate-200">
                              {lead.productSlug}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              Thời hạn: {lead.subscriptionYears} năm (SL: {lead.quantity})
                            </div>
                          </td>
                          <td className="py-2.5 px-4">
                            <div className="font-medium text-slate-200">{lead.representativeName}</div>
                            <div className="text-[10px] text-slate-400 font-mono">{lead.phoneNumber}</div>
                          </td>
                          <td className="py-2.5 px-4 font-mono text-[11px] uppercase text-slate-400">
                            {lead.preferredContactChannel}
                          </td>
                          <td className="py-2.5 px-4">
                            <span
                              className={`inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                                lead.status === "new"
                                  ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                  : lead.status === "contacted"
                                  ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                  : lead.status === "qualified"
                                  ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                                  : lead.status === "quoted"
                                  ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                                  : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              }`}
                            >
                              {lead.status}
                            </span>
                          </td>
                          <td className="py-2.5 px-4 text-right">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedLead(lead);
                              }}
                              className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-blue-400 text-[11px] transition-colors"
                            >
                              Chi tiết
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {filteredLeads.length === 0 && (
                  <div className="p-8 text-center text-slate-400">
                    Không tìm thấy lead nào phù hợp bộ lọc
                  </div>
                )}
              </div>

              {/* Lead Details Modal / Drawer */}
              {selectedLead && (
                <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 animate-modal-backdrop">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl animate-modal-content">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono text-blue-400 uppercase">
                            Chi tiết Lead: {selectedLead.id}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[9px] font-mono uppercase font-bold">
                            Demo Mock
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-white mt-1">
                          {selectedLead.companyName}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedLead(null)}
                        className="text-slate-400 hover:text-white text-base font-mono"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs bg-slate-950 p-4 rounded-lg border border-slate-800/80">
                      <div>
                        <span className="text-slate-400">Mã số thuế:</span>
                        <div className="font-mono font-medium text-slate-200">{selectedLead.taxId}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Địa bàn / Tỉnh:</span>
                        <div className="font-medium text-slate-200">{selectedLead.city}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Người liên hệ:</span>
                        <div className="font-medium text-slate-200">{selectedLead.representativeName}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Chức vụ:</span>
                        <div className="font-medium text-slate-200">{selectedLead.jobTitle || "Chưa rõ"}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Số điện thoại:</span>
                        <div className="font-mono text-blue-400">{selectedLead.phoneNumber}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Email:</span>
                        <div className="font-mono text-slate-200 truncate">{selectedLead.email}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Sản phẩm quan tâm:</span>
                        <div className="font-medium text-slate-200">{selectedLead.productSlug}</div>
                      </div>
                      <div>
                        <span className="text-slate-400">Gói thời hạn:</span>
                        <div className="font-medium text-slate-200">{selectedLead.subscriptionYears} năm (SL: {selectedLead.quantity})</div>
                      </div>
                    </div>

                    {selectedLead.notes && (
                      <div className="text-xs space-y-1">
                        <span className="text-slate-400 font-medium">Ghi chú từ khách hàng:</span>
                        <div className="p-2.5 bg-slate-950 rounded border border-slate-800 text-slate-300 italic">
                          &ldquo;{selectedLead.notes}&rdquo;
                        </div>
                      </div>
                    )}

                    {/* Change Status Controls */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-800">
                      <label className="text-xs text-slate-400 font-medium">
                        Cập nhật trạng thái xử lý:
                      </label>
                      <div className="flex gap-2 flex-wrap">
                        {(["new", "contacted", "qualified", "quoted", "closed"] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => updateLeadStatus(selectedLead.id, st)}
                            className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors ${
                              selectedLead.status === st
                                ? "bg-blue-600 text-white font-bold"
                                : "bg-slate-800 text-slate-400 hover:text-white"
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setSelectedLead(null)}
                        className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium"
                      >
                        Đóng lại
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VIEW: POST EDITOR */}
          {activeNav === "posts" && canAccessNav("posts") && (
            <div className="space-y-4 animate-tab-pane">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Quản lý & Soạn thảo Bài viết</h3>
                  <p className="text-xs text-slate-400">
                    Nội dung kiến thức, quy định thuế và thông báo hạ tầng số CA2
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNewPostModal(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-sm transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Soạn bài mới</span>
                </button>
              </div>

              {/* Post List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-3"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 font-medium">
                        {post.category}
                      </span>
                      <span className="text-slate-400 font-mono">{post.publishedDate}</span>
                    </div>

                    <h4 className="text-sm font-bold text-white leading-snug">
                      {post.title}
                    </h4>

                    <p className="text-xs text-slate-400 line-clamp-2">
                      {post.summary}
                    </p>

                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Tác giả: {typeof post.author === "string" ? post.author : post.author?.name}</span>
                      <Link
                        href={`/news/${post.slug}`}
                        target="_blank"
                        className="text-blue-400 hover:underline flex items-center gap-1"
                      >
                        <Eye className="h-3 w-3" />
                        <span>Xem trang</span>
                      </Link>
                    </div>
                  </div>
                ))}
                {posts.length === 0 && (
                  <div className="col-span-full p-8 text-center text-slate-400 bg-slate-900 border border-slate-800 rounded-lg">
                    Chưa có bài viết nào trong hệ thống
                  </div>
                )}
              </div>

              {/* New Post Modal */}
              {showNewPostModal && (
                <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 animate-modal-backdrop">
                  <div className="bg-slate-900 border border-slate-800 rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl animate-modal-content">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <h4 className="text-sm font-bold text-white">Soạn thảo bài viết mới</h4>
                      <button
                        type="button"
                        onClick={() => setShowNewPostModal(false)}
                        className="text-slate-400 hover:text-white"
                      >
                        ✕
                      </button>
                    </div>

                    <form onSubmit={handleAddPost} className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-300">
                          Tiêu đề bài viết
                        </label>
                        <input
                          type="text"
                          value={newPostTitle}
                          onChange={(e) => setNewPostTitle(e.target.value)}
                          placeholder="Ví dụ: Quy định mới về chữ ký số từ xa 2026..."
                          required
                          className="mt-1 w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-300">
                          Chuyên mục
                        </label>
                        <select
                          value={newPostCategory}
                          onChange={(e) => setNewPostCategory(e.target.value as Post["category"])}
                          className="mt-1 w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="Bảo mật số">Bảo mật số</option>
                          <option value="Chữ ký số từ xa">Chữ ký số từ xa</option>
                          <option value="Quy định Thuế">Quy định Thuế</option>
                          <option value="Thông báo CA2">Thông báo CA2</option>
                          <option value="Hướng dẫn kỹ thuật">Hướng dẫn kỹ thuật</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-300">
                          Tóm tắt nội dung (Meta description & Excerpt)
                        </label>
                        <textarea
                          rows={3}
                          value={newPostExcerpt}
                          onChange={(e) => setNewPostExcerpt(e.target.value)}
                          placeholder="Tóm tắt ngắn gọn nội dung để hiển thị trên thẻ bài viết..."
                          className="mt-1 w-full bg-slate-800 border border-slate-700 rounded px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setShowNewPostModal(false)}
                          className="px-3 py-1.5 rounded bg-slate-800 text-slate-300 text-xs hover:bg-slate-700"
                        >
                          Hủy
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded bg-blue-600 text-white text-xs font-medium hover:bg-blue-500 shadow-sm"
                        >
                          Đăng công khai
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VIEW: BANNER MANAGER */}
          {activeNav === "banners" && canAccessNav("banners") && (
            <div className="space-y-4 animate-tab-pane">
              <div>
                <h3 className="text-base font-bold text-white">Quản lý Chiến dịch Banner</h3>
                <p className="text-xs text-slate-400">
                  Điều chỉnh banner hiển thị ngoài website tiếp thị mà không cần can thiệp code
                </p>
              </div>

              <div className="space-y-3">
                {banners.map((banner) => (
                  <div
                    key={banner.id}
                    className="p-4 rounded-lg bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-blue-400 bg-blue-950 px-2 py-0.5 rounded border border-blue-900">
                          {banner.placement}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          Thời gian: {banner.startDate} → {banner.endDate}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{banner.title}</h4>
                      <div className="text-[11px] text-slate-400 flex items-center gap-4">
                        <span>Đường dẫn: <code className="text-slate-300">{banner.targetUrl}</code></span>
                        <span>•</span>
                        <span>{banner.clicks.toLocaleString()} lượt click</span>
                        <span>•</span>
                        <span>{banner.impressions.toLocaleString()} lượt xem</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`text-[11px] font-mono ${
                          banner.isActive ? "text-emerald-400 font-bold" : "text-slate-400"
                        }`}
                      >
                        {banner.isActive ? "ĐANG BẬT" : "TẠM TẮT"}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleBannerStatus(banner.id)}
                        className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${
                          banner.isActive
                            ? "bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/30"
                            : "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/30"
                        }`}
                      >
                        {banner.isActive ? "Tắt banner" : "Bật banner"}
                      </button>
                    </div>
                  </div>
                ))}
                {banners.length === 0 && (
                  <div className="p-8 text-center text-slate-400 bg-slate-900 border border-slate-800 rounded-lg">
                    Chưa có chiến dịch banner nào
                  </div>
                )}
              </div>
            </div>
          )}

          {/* VIEW: QUOTE TEMPLATES */}
          {activeNav === "quotes" && canAccessNav("quotes") && (
            <div className="space-y-4 animate-tab-pane">
              <div>
                <h3 className="text-base font-bold text-white">Mẫu Báo giá Dịch vụ Chuẩn</h3>
                <p className="text-xs text-slate-400">
                  Khung báo giá chính thức dùng cho chuyên viên kinh doanh gửi tới khách hàng
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-3">
                  <div className="text-[11px] font-mono text-blue-400 uppercase">Mẫu Doanh nghiệp 01</div>
                  <h4 className="text-sm font-bold text-white">Chữ ký số CA2 USB Token</h4>
                  <div className="text-xs text-slate-400 space-y-1">
                    <div>• Gói 1 năm: Đã gồm thiết bị Token phần cứng</div>
                    <div>• Gói 2 năm: Tặng thêm 06 tháng sử dụng</div>
                    <div>• Gói 3 năm (Khuyên dùng): Tiết kiệm 30%</div>
                  </div>
                  <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                    Bảo hành thiết bị trọn đời trong thời gian hợp đồng
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-3">
                  <div className="text-[11px] font-mono text-purple-400 uppercase">Mẫu Doanh nghiệp 02</div>
                  <h4 className="text-sm font-bold text-white">Ký số từ xa CA2 Remote Signing</h4>
                  <div className="text-xs text-slate-400 space-y-1">
                    <div>• Ký không cần token phần cứng trên Mobile/Tablet</div>
                    <div>• chuẩn TT 16/2019/TT-BTTTT và Thông tư 16/2019/TT-BTTTT</div>
                    <div>• Tích hợp linh hoạt ERP, Hóa đơn điện tử, e-Office</div>
                  </div>
                  <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                    Hỗ trợ xác thực đa nhân tố (MFA / Sinh trắc học)
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-3">
                  <div className="text-[11px] font-mono text-emerald-400 uppercase">Mẫu Tổ chức Lớn 03</div>
                  <h4 className="text-sm font-bold text-white">Hạ tầng HSM Máy chủ Ký số Tập trung</h4>
                  <div className="text-xs text-slate-400 space-y-1">
                    <div>• Tốc độ ký số lượng lớn giao dịch / ngày</div>
                    <div>• bảo mật phần cứng chuyên dụng HSM</div>
                    <div>• Triển khai On-Premise hoặc Dedicated Cloud</div>
                  </div>
                  <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                    Khảo sát kỹ thuật chuyên sâu trước khi lắp đặt
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
