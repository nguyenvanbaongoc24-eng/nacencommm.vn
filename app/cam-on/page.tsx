import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThankYouContent } from "@/components/forms/ThankYouContent";

export const metadata: Metadata = {
  title: "Cảm ơn quý khách đã đăng ký tư vấn | Nacencomm CA2",
  description: "Yêu cầu tư vấn dịch vụ chữ ký số và giải pháp số hóa Nacencomm CA2 đã được tiếp nhận.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface text-foreground">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-16 sm:py-24">
        <Suspense fallback={<div className="h-80 w-full max-w-xl rounded-2xl bg-card border border-border animate-pulse" />}>
          <ThankYouContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
