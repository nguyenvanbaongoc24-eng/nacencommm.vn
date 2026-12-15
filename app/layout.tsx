import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import { FloatingContactHub } from "@/components/layout/FloatingContactHub";
import { Ga4Script } from "@/components/analytics/Ga4Script";
import { SeasonalSnowfall } from "@/components/seasonal/SeasonalSnowfall";
import { getOrganizationJsonLd } from "@/lib/company";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const headingFont = Be_Vietnam_Pro({
  variable: "--font-heading",
  subsets: ["vietnamese", "latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const bodyFont = Be_Vietnam_Pro({
  variable: "--font-body",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600"],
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
    "Nacencomm CA2 cung cấp giải pháp chữ ký số từ xa (Remote Signing), USB Token, HSM, hóa đơn điện tử và xác thực số đạt quy định Bộ TT&TT cấp phép (414/GP-BTTTT).",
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
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nacencomm — Dịch vụ Chữ ký số & Hóa đơn điện tử CA2",
    description:
      "Chữ ký số hợp pháp, an toàn và toàn diện cho mọi giao dịch doanh nghiệp Việt Nam. Tuân thủ Nghị định 130/2018/NĐ-CP và Bộ TT&TT cấp phép.",
    url: SITE_URL,
    siteName: "Nacencomm CA2",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/brand/og-default.png",
        width: 1200,
        height: 630,
        alt: "Nacencomm CA2 — Chữ ký số & An ninh số Doanh nghiệp",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = getOrganizationJsonLd();

  return (
    <html
      lang="vi"
      data-type="software"
      className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <head>
        <meta name="page-type" content="software" />
        <meta name="site-kind" content="software" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        {children}
        <SeasonalSnowfall />
        <FloatingContactHub />
        <Ga4Script />
      </body>
    </html>
  );
}
