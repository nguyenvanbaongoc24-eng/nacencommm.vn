"use client";

import { notFound } from "next/navigation";

export default function TestErrorTriggerPage() {
  const isDev = process.env.NODE_ENV !== "production";
  const isEnabled = process.env.NEXT_PUBLIC_ENABLE_TEST_PAGES === "1";

  if (!isDev && !isEnabled) {
    notFound();
  }

  // Kích hoạt Error Boundary ở client khi render
  if (typeof window !== "undefined") {
    throw new Error("Lỗi mô phỏng kiểm thử giao diện Error Boundary Nacencomm CA2");
  }

  return (
    <div className="flex min-h-[50vh] items-center justify-center p-8 text-muted-foreground">
      Đang tải mô phỏng lỗi...
    </div>
  );
}
