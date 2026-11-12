import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Placeholder fonts — will be replaced by the Vietnamese-capable fonts defined in DESIGN.md (step 5).
const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nacencomm — Chữ ký số, hóa đơn điện tử, bảo mật doanh nghiệp",
  description:
    "Nacencomm cung cấp chữ ký số, hóa đơn điện tử và giải pháp bảo mật cho doanh nghiệp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
