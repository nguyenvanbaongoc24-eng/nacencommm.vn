"use client";

export default function TestErrorTriggerPage() {
  // Kích hoạt Error Boundary ở client khi render để chụp ảnh giao diện lỗi
  if (typeof window !== "undefined") {
    throw new Error("Lỗi mô phỏng kiểm thử giao diện Error Boundary Nacencomm CA2");
  }

  return (
    <div className="flex min-h-[50vh] items-center justify-center p-8 text-muted-foreground">
      Đang tải mô phỏng lỗi...
    </div>
  );
}
