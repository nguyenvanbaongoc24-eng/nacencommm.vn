import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FileQuestion, Home, Shield, Headphones, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1 flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl w-full text-center space-y-8">
          <div className="mx-auto h-20 w-20 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center text-primary shadow-sm">
            <FileQuestion className="h-10 w-10" />
          </div>

          <div className="space-y-3">
            <span className="text-xs font-mono font-bold tracking-widest text-primary uppercase">
              Mã lỗi 404
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Không tìm thấy trang yêu cầu
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Trang bạn đang truy cập có thể đã được thay đổi địa chỉ, bị tạm khóa hoặc không còn tồn tại trên hệ thống Nacencomm CA2.
            </p>
          </div>

          {/* Quick helpful links */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-600 transition-colors shadow-sm"
            >
              <Home className="h-4 w-4" />
              <span>Về Trang chủ</span>
            </Link>

            <Link
              href="/product/chu-ky-so-tu-xa"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm font-semibold hover:bg-muted transition-colors"
            >
              <Shield className="h-4 w-4 text-primary" />
              <span>Dịch vụ Chữ ký số</span>
            </Link>

            <Link
              href="/support"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm font-semibold hover:bg-muted transition-colors"
            >
              <Headphones className="h-4 w-4 text-primary" />
              <span>Trung tâm hỗ trợ</span>
            </Link>
          </div>

          <div className="pt-6 border-t border-border">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Quay lại trang trước</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
