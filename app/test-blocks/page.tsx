import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BlocksRenderer } from "@/components/content/BlocksRenderer";
import { TableOfContents } from "@/components/content/TableOfContents";
import { PreviewBanner } from "@/components/content/PreviewBanner";
import { CmsImage } from "@/components/content/CmsImage";
import { PricingTable } from "@/components/product/PricingTable";
import type { BlocksContent } from "@/types/content";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Kiểm thử Strapi 5 Blocks & Dynamic Content | Nacencomm",
  description: "Trang kiểm thử nội dung Blocks Strapi 5, CmsImage fallback và bố cục thích ứng.",
  robots: {
    index: false,
    follow: false,
  },
};

/** Mock data chuẩn hóa cấu trúc Strapi 5 Blocks */
const mockBlocksData: BlocksContent = [
  {
    type: "paragraph",
    children: [
      {
        type: "text",
        text: "Đây là đoạn văn bản mở đầu với các định dạng chữ cơ bản: ",
      },
      {
        type: "text",
        text: "chữ in đậm (bold)",
        bold: true,
      },
      {
        type: "text",
        text: ", ",
      },
      {
        type: "text",
        text: "chữ in nghiêng (italic)",
        italic: true,
      },
      {
        type: "text",
        text: ", ",
      },
      {
        type: "text",
        text: "chữ gạch chân (underline)",
        underline: true,
      },
      {
        type: "text",
        text: ", ",
      },
      {
        type: "text",
        text: "chữ gạch ngang (strikethrough)",
        strikethrough: true,
      },
      {
        type: "text",
        text: ", và đoạn mã nội dòng ",
      },
      {
        type: "text",
        text: "const ca2Token = await sign();",
        code: true,
      },
      {
        type: "text",
        text: ". Kiểm tra liên kết an toàn tới ",
      },
      {
        type: "link",
        url: "https://nacencomm.vn/support",
        children: [
          {
            type: "text",
            text: "Cổng hỗ trợ kỹ thuật Nacencomm",
            bold: true,
          },
        ],
      },
      {
        type: "text",
        text: " và liên kết nội bộ ",
      },
      {
        type: "link",
        url: "/product/chu-ky-so-tu-xa",
        children: [
          {
            type: "text",
            text: "Chữ ký số từ xa CA2",
          },
        ],
      },
      {
        type: "text",
        text: ".",
      },
    ],
  },
  {
    type: "heading",
    level: 2,
    children: [
      {
        type: "text",
        text: "1. Tổng quan Kiến trúc Mật mã & Chuẩn An toàn Chữ ký số",
      },
    ],
  },
  {
    type: "paragraph",
    children: [
      {
        type: "text",
        text: "Hệ thống quản lý khóa tập trung trên thiết bị HSM đạt chuẩn an toàn phần cứng mật mã bảo đảm cặp khóa bí mật của người ký số không bao giờ bị trích xuất hoặc can thiệp trái phép. Mọi thao tác ký kết đều cần xác thực 2 bước đa nhân tố.",
      },
    ],
  },
  {
    type: "quote",
    children: [
      {
        type: "text",
        text: "“Chữ ký số hợp chuẩn có giá trị pháp lý tương đương chữ ký tay của cá nhân và con dấu của tổ chức theo Luật Giao dịch điện tử số 20/2023/QH15.”",
      },
    ],
  },
  {
    type: "heading",
    level: 3,
    children: [
      {
        type: "text",
        text: "1.1 Quy trình Ký số và Xác thực Trực tuyến",
      },
    ],
  },
  {
    type: "list",
    format: "ordered",
    children: [
      {
        type: "list-item",
        children: [
          {
            type: "text",
            text: "Bước 1: Ứng dụng nghiệp vụ tạo mã băm (Hash SHA-256) của tài liệu điện tử cần ký.",
          },
        ],
      },
      {
        type: "list-item",
        children: [
          {
            type: "text",
            text: "Bước 2: Gửi yêu cầu ký lên máy chủ ký số tập trung CA2 kèm mã định danh người dùng.",
          },
        ],
      },
      {
        type: "list-item",
        children: [
          {
            type: "text",
            text: "Bước 3: Người dùng phê duyệt trên ứng dụng di động qua sinh trắc học (vân tay hoặc FaceID).",
          },
        ],
      },
      {
        type: "list-item",
        children: [
          {
            type: "text",
            text: "Bước 4: HSM gắn tem thời gian (Timestamp TSA) và đóng gói chữ ký hoàn tất vào văn bản.",
          },
        ],
      },
    ],
  },
  {
    type: "heading",
    level: 3,
    children: [
      {
        type: "text",
        text: "1.2 Danh mục Tài liệu Tuân thủ Pháp lý",
      },
    ],
  },
  {
    type: "list",
    format: "unordered",
    children: [
      {
        type: "list-item",
        children: [
          {
            type: "text",
            text: "Nghị định 130/2018/NĐ‑CP quy định chi tiết thi hành Luật Giao dịch điện tử về chữ ký số và dịch vụ chứng thực chữ ký số.",
          },
        ],
      },
      {
        type: "list-item",
        children: [
          {
            type: "text",
            text: "Thông tư 16/2019/TT‑BTTTT quy định danh mục tiêu chuẩn kỹ thuật bắt buộc áp dụng cho chữ ký số.",
          },
        ],
      },
      {
        type: "list-item",
        children: [
          {
            type: "text",
            text: "Tiêu chuẩn kỹ thuật Châu Âu ETSI EN 319 411-1 và ETSI EN 319 411-2.",
          },
        ],
      },
    ],
  },
  {
    type: "heading",
    level: 2,
    children: [
      {
        type: "text",
        text: "2. Tích hợp API Ký số Qua Môi trường Doanh nghiệp",
      },
    ],
  },
  {
    type: "paragraph",
    children: [
      {
        type: "text",
        text: "Dưới đây là ví dụ triển khai hàm gọi ký số tài liệu thông qua thư viện tích hợp TypeScript / Node.js:",
      },
    ],
  },
  {
    type: "code",
    language: "typescript",
    children: [
      {
        type: "text",
        text: `import { NacencommSigningClient } from "@nacencomm/signing-sdk";

const client = new NacencommSigningClient({
  clientId: process.env.CA2_CLIENT_ID,
  apiEndpoint: "https://api.nacencomm.vn/v2",
});

const signResult = await client.remoteSign({
  documentHash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  userId: "usr_corp_9981",
  signatureFormat: "PAdES-B-LTA",
});`,
      },
    ],
  },
  {
    type: "heading",
    level: 2,
    children: [
      {
        type: "text",
        text: "3. Hình ảnh Minh họa Hệ thống",
      },
    ],
  },
  {
    type: "image",
    image: {
      url: "/images/products/remote-signing-1440.webp",
      alternativeText: "Sơ đồ kiến trúc giải pháp Chữ ký số từ xa CA2 Remote Signing",
      caption: "Hình 1: Mô hình kiến trúc ký số tập trung Nghị định 130 với xác thực đa kênh di động.",
      width: 1440,
      height: 900,
    },
    children: [],
  },
  {
    type: "heading",
    level: 2,
    children: [
      {
        type: "text",
        text: "4. Kiểm thử An toàn & Khắc phục Liên kết Nguy hiểm",
      },
    ],
  },
  {
    type: "paragraph",
    children: [
      {
        type: "text",
        text: "Liên kết độc hại tiềm ẩn (như giao thức javascript: hoặc data:) phải được chặn tự động mà không thực thi mã. Đoạn liên kết độc hại thử nghiệm: ",
      },
      {
        type: "link",
        url: "javascript:alert('XSS Attack')",
        children: [
          {
            type: "text",
            text: "Liên kết không an toàn (Được làm sạch thành chữ thường)",
            bold: true,
          },
        ],
      },
      {
        type: "text",
        text: " — BlocksRenderer đã bảo vệ người dùng thành công.",
      },
    ],
  },
];

export default async function TestBlocksPage() {
  await headers();
  const isDev = process.env.NODE_ENV !== "production";
  const isExplicitlyEnabled = process.env.NEXT_PUBLIC_ENABLE_TEST_PAGES === "1";

  if (!isDev && !isExplicitlyEnabled) {
    notFound();
  }
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* 1. Preview Banner test */}
      <PreviewBanner isPreview={true} />

      <Header />

      <main className="flex-1 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header Test Description */}
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 space-y-2">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>TRANG KIỂM THỬ KHẢ NĂNG THÍCH ỨNG DỮ LIỆU ĐỘNG CMS (NOINDEX)</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Trang này dùng để xác thực các thành phần: <code>BlocksRenderer</code> (Strapi 5 Blocks editor),
              <code>TableOfContents</code> (Mục lục tự động theo tiêu đề), <code>CmsImage</code> (Giữ chỗ khi thiếu ảnh/lỗi ảnh, chống CLS),
              trạng thái trống, và thử nghiệm độ bền bố cục với chuỗi tiếng Việt dài 80 ký tự.
            </p>
          </div>

          {/* Stress Test: 80-Character Product Name & Long Strings */}
          <section className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-xs">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              A. Kiểm thử Độ bền Bố cục: Chuỗi tiếng Việt dài 80 ký tự
            </h2>
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight leading-tight break-words">
                Giải pháp Chứng thực Chữ ký số Từ xa CA2 Remote Signing Tuân thủ Chuẩn Nghị định 130 Doanh nghiệp
              </h1>
              <p className="text-sm text-muted-foreground break-all font-mono bg-muted p-2 rounded-md">
                Chuỗi kỹ thuật không ngắt dòng: CHUKYSO_ENTERPRISE_AUTHENTICATION_CERTIFICATE_AUTHORITY_ROOT_X509_2026_VERY_LONG_STRING_VERIFICATION_HASH_OK
              </p>
            </div>
          </section>

          {/* BlocksRenderer + Table of Contents Layout */}
          <section className="space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              B. Hiển thị Trình soạn thảo Blocks Strapi 5 & Mục lục tự động
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Sticky Table of Contents */}
              <div className="lg:col-span-4 lg:sticky lg:top-20 order-2 lg:order-1">
                <TableOfContents content={mockBlocksData} />
              </div>

              {/* Main Blocks Content */}
              <div className="lg:col-span-8 rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-xs order-1 lg:order-2">
                <BlocksRenderer content={mockBlocksData} />
              </div>
            </div>
          </section>

          {/* CmsImage Resilient Fallback Tests */}
          <section className="space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              C. Kiểm thử CmsImage: Ảnh thiếu, Lỗi ảnh, Tỉ lệ ngang / dọc (Không giật bố cục CLS)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* 1. Missing Image URL */}
              <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                <div className="text-xs font-semibold text-foreground">1. Ảnh không có URL (Trường rỗng từ Strapi)</div>
                <CmsImage
                  media={null}
                  aspectRatio="16/9"
                  fallbackLabel="Chưa có ảnh đại diện bài viết"
                />
              </div>

              {/* 2. Broken Image URL */}
              <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                <div className="text-xs font-semibold text-foreground">2. URL ảnh bị lỗi 404 / Gãy link</div>
                <CmsImage
                  src="/images/non-existent-image-path.webp"
                  alt="Ảnh kiểm thử lỗi"
                  aspectRatio="16/9"
                  fallbackLabel="Không tải được hình ảnh từ máy chủ"
                />
              </div>

              {/* 3. Portrait Aspect Ratio */}
              <div className="rounded-2xl border border-border bg-card p-4 space-y-2">
                <div className="text-xs font-semibold text-foreground">3. Ảnh dọc (Tỉ lệ 3/4)</div>
                <CmsImage
                  src="/images/products/remote-signing-1440.webp"
                  alt="Ảnh dọc thử nghiệm"
                  aspectRatio="4/3"
                  caption="Hiển thị tỉ lệ cố định ngăn giật bố cục (CLS: 0)"
                />
              </div>
            </div>
          </section>

          {/* Empty State Tests */}
          <section className="space-y-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              D. Kiểm thử Trạng thái Rỗng: Sản phẩm chưa có bảng giá (&ldquo;Liên hệ để nhận báo giá&rdquo;)
            </h2>

            <PricingTable
              plans={[]}
              productName="Chữ ký số Chuyên dùng Chính phủ [MẪU]"
              productSlug="chu-ky-so-chuyen-dung"
            />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
