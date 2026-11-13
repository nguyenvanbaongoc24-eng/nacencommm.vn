import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import { ContactDock } from "@/components/layout/ContactDock";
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
    "Nacencomm CA2 cung cấp giải pháp chữ ký số từ xa (Remote Signing), USB Token, HSM, hóa đơn điện tử và xác thực số đạt chuẩn quốc tế pháp luật giao dịch điện tử và chứng nhận Bộ TT&TT.",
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
      "Chữ ký số hợp pháp, an toàn và toàn diện cho mọi giao dịch doanh nghiệp Việt Nam. Đạt chuẩn pháp luật giao dịch điện tử và Bộ TT&TT cấp phép.",
    url: "https://nacencomm.vn",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Công ty Cổ phần Công nghệ Thẻ Nacencomm",
    alternateName: ["Nacencomm", "CA2", "Chữ ký số CA2"],
    url: "https://nacencomm.vn",
    logo: "https://nacencomm.vn/brand/nacencomm-logo.jpg",
    description:
      "Nhà cung cấp dịch vụ chứng thực chữ ký số công cộng CA2 được Bộ Thông tin và Truyền thông cấp Giấy phép số 414/GP‑BTTTT.",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+84-1900-545407",
        contactType: "customer service",
        areaServed: "VN",
        availableLanguage: ["Vietnamese", "English"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+84-24-3762-1262",
        contactType: "technical support",
        areaServed: "VN",
        availableLanguage: ["Vietnamese"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Số 2 Chùa Bộc, Trung Tự, Đống Đa",
      addressLocality: "Hà Nội",
      addressCountry: "VN",
    },
  };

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
        <ContactDock />
      </body>
    </html>
  );
}
