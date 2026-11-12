import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-3xl font-semibold">Nacencomm — đang thiết kế lại</h1>
      <p className="text-muted-foreground max-w-prose">
        Khung dự án Next.js + Tailwind + shadcn/ui. Trang chủ sẽ được dựng ở bước 6.
      </p>
      <Button>Bắt đầu</Button>
    </main>
  );
}
