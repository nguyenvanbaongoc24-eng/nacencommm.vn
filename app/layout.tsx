import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const headingFont = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["vietnamese", "latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const bodyFont = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Nacencomm CA2",
    default: "Nacencomm — Dịch vụ Chữ ký số & Hóa đơn điện tử CA2",
  },
  description:
    "Nacencomm CA2 cung cấp giải pháp chữ ký số từ xa (Remote Signing), USB Token, HSM, hóa đơn điện tử và xác thực số đạt chuẩn quốc tế eIDAS và chứng nhận Bộ TT&TT.",
  keywords: [
    "chữ ký số",
    "chữ ký số CA2",
    "chữ ký số từ xa",
    "remote signing",
    "hóa đơn điện tử",
    "bảo mật doanh nghiệp",
    "HSM",
    "USB Token",
    "Nacencomm",
  ],
  authors: [{ name: "Nacencomm" }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nacencomm.vn"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nacencomm — Dịch vụ Chữ ký số & Hóa đơn điện tử CA2",
    description:
      "Chữ ký số hợp pháp, an toàn và toàn diện cho mọi giao dịch doanh nghiệp Việt Nam. Đạt chuẩn eIDAS và Bộ TT&TT cấp phép.",
    url: "https://nacencomm.vn",
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/brand/nacencomm-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Nacencomm CA2 Logo & Thương hiệu",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
