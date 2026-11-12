import type { Metadata } from "next";
import { StudioApp } from "@/components/studio/StudioApp";

export const metadata: Metadata = {
  title: "Nacencomm Studio | Bàn làm việc Điều hành & Kinh doanh CA2",
  description:
    "Hệ thống quản trị nội bộ dành cho đội ngũ kinh doanh, biên tập nội dung và quản trị viên hệ thống chứng thực số CA2.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudioPage() {
  return <StudioApp />;
}
