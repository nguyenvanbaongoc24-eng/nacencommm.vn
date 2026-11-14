/**
 * Content Models for Nacencomm Web & Strapi CMS headless backend
 * Defines standard types for Product, PricingPlan, Solution, Post, Lead, SalesRep, Certificate, DocumentItem.
 */

// ==========================================
// 1. Certificate & Compliance Model
// ==========================================
export interface Certificate {
  id: string;
  name: string; // Tên giấy phép / chứng chỉ (VD: "Giấy phép dịch vụ chứng thực CKS công cộng số 414/GP-BTTTT")
  issuer: string; // Cơ quan cấp (VD: "Bộ Thông tin và Truyền thông")
  issueDate: string; // Ngày cấp (ISO format YYYY-MM-DD hoặc DD/MM/YYYY)
  expiryDate?: string; // Ngày hết hạn nếu có
  standardCode?: string; // Mã chuẩn (VD: "eIDAS SCAL2", "ISO/IEC 27001:2013", "ETSI TS 119 431")
  description: string; // Mô tả ngắn gọn phạm vi và thẩm quyền
  documentUrl?: string; // Link tải văn bản scan chính thức
  badgeIcon?: string; // Tên icon nhận diện UI (Lucide: shield-check, award, lock...)
  status: "active" | "expired" | "pending_verification";
}

// ==========================================
// 2. Pricing Plan Model
// ==========================================
export interface PricingPlan {
  id: string;
  name: string; // Tên gói (VD: "Gói 1 Năm", "Gói 2 Năm", "Gói 3 Năm (Khuyên dùng)")
  durationMonths: number; // Thời hạn tính theo tháng (12, 24, 36...)
  priceVnd?: number | null; // Giá tiền VNĐ (để trống nếu chưa xác nhận từ kinh doanh)
  priceDisplay: string; // Chuỗi hiển thị (VD: "1.200.000 VNĐ", "Liên hệ báo giá" hoặc "TODO xác nhận")
  discountPercent?: number; // % tiết kiệm nếu có
  isPopular?: boolean; // Đánh dấu gói nổi bật / khuyên dùng
  features: string[]; // Danh sách các quyền lợi / tính năng đi kèm
  includedTokens?: string; // Chi tiết thiết bị đi kèm (VD: "Bao gồm 01 USB Token CA2 phần cứng")
  productSlug: string; // Khóa ngoại liên kết với Product.slug
}

// ==========================================
// 3. Product Model
// ==========================================
export interface Product {
  id: string;
  slug: string; // Đường dẫn SEO tĩnh (VD: "chu-ky-so-tu-xa", "chu-ky-so-usb-token", "chu-ky-so-hsm-1", "hoa-don-dien-tu")
  name: string; // Tên sản phẩm chính thức (VD: "Chữ ký số từ xa CA2 Remote Signing")
  shortName: string; // Tên ngắn gọn (VD: "Remote Signing", "USB Token CA2")
  tagline: string; // Khẩu hiệu / Slogan ngắn gọn
  description: string; // Mô tả tổng quan năng lực nghiệp vụ
  category: "digital-signature" | "electronic-invoice" | "security-solution";
  badge?: string; // Nhãn chứng chỉ (VD: "Chuẩn eIDAS SCAL2", "FIPS 140-2 Level 3")
  targetAudience: string[]; // Đối tượng sử dụng chính (Doanh nghiệp, Kế toán, Cá nhân...)
  highlights: string[]; // Danh sách điểm ưu việt nổi bật
  technicalSpecs?: {
    encryption: string; // Chuẩn mã hóa (VD: "RSA 2048-bit, SHA-256")
    supportedDevices: string[]; // Thiết bị hỗ trợ
    compliance: string[]; // Danh sách văn bản pháp lý tuân thủ
    hardwareSecurity?: string; // Chuẩn an toàn phần cứng (FIPS...)
  };
  pricingPlans: PricingPlan[]; // Danh sách các gói giá tương ứng
  faq?: Array<{
    question: string;
    answer: string;
  }>;
  relatedSolutionSlugs?: string[]; // Liên kết sang các giải pháp liên quan
  metaTitle: string; // Tiêu đề tối ưu SEO
  metaDescription: string; // Mô tả tối ưu SEO
}

// ==========================================
// 4. Solution Model (Ngành / Đối tượng)
// ==========================================
export type Audience = "ke-toan" | "lanh-dao" | "he-thong-lon" | "doanh-nghiep-sme";

export interface Solution {
  id: string;
  slug: string; // Đường dẫn SEO tĩnh (VD: "doanh-nghiep-sme", "ngan-hang-tai-chinh", "ho-kinh-doanh")
  title: string; // Tên giải pháp
  subtitle: string;
  summary: string;
  icon: string; // Tên Lucide icon
  targetAudiences?: Audience[]; // Taxonomy đối tượng nội bộ
  challenges: string[]; // Các bài toán / thách thức doanh nghiệp gặp phải
  solutionBenefits: string[]; // Lợi ích giải pháp mang lại
  recommendedProductSlugs: string[]; // Danh sách slug sản phẩm khuyến nghị đi kèm
  caseStudySnippet?: {
    clientName: string;
    metrics: string;
    quote: string;
  };
}

// ==========================================
// 5. Post (News / Knowledge Article) Model
// ==========================================
export interface Post {
  id: string;
  slug: string; // Đường dẫn bài viết
  title: string; // Tiêu đề bài viết
  category: "Bảo mật số" | "Chữ ký số từ xa" | "Quy định Thuế" | "Thông báo CA2" | "Hướng dẫn kỹ thuật";
  summary: string; // Tóm tắt ngắn gọn
  content?: string; // Nội dung chi tiết (Markdown / Rich-text)
  thumbnailUrl?: string; // Ảnh đại diện
  publishedDate: string; // Ngày đăng bài (DD/MM/YYYY)
  readTime: string; // Thời gian đọc ước tính (VD: "5 phút đọc")
  author: string; // Tác giả / Nguồn biên tập
  tags: string[];
  relatedProductSlug?: string;
}

// ==========================================
// 6. Lead (Báo giá & Tư vấn) Model
// ==========================================
export interface Lead {
  id?: string;
  createdAt?: string;
  // Step 1: Chọn sản phẩm & Gói dịch vụ
  productSlug: string;
  pricingPlanId?: string;
  subscriptionYears?: number; // 1, 2, 3 năm hoặc tùy chỉnh
  quantity?: number; // Số lượng chữ ký số / hóa đơn cần mua

  // Step 2: Thông tin tổ chức / Doanh nghiệp
  companyName: string; // Tên công ty / Tổ chức
  taxId: string; // Mã số thuế (MST)
  representativeName: string; // Họ tên người liên hệ / Người đại diện
  jobTitle?: string; // Chức vụ (Giám đốc, Kế toán trưởng, IT...)
  city: string; // Tỉnh / Thành phố

  // Step 3: Kênh tiếp nhận báo giá & Tư vấn
  phoneNumber: string; // Số điện thoại liên hệ
  email: string; // Email nhận báo giá
  preferredContactChannel: "phone" | "zalo" | "email";
  notes?: string; // Yêu cầu đặc thù bổ sung

  // Trạng thái xử lý (Phía CRM / Strapi)
  status?: "new" | "contacted" | "qualified" | "quoted" | "closed";
  assignedRepId?: string; // ID nhân viên kinh doanh phụ trách
}

// ==========================================
// 7. SalesRep (Đại lý & Nhân viên tư vấn) Model
// ==========================================
export interface SalesRep {
  id: string;
  name: string; // Tên chuyên viên tư vấn / Đại lý
  region: "Miền Bắc" | "Miền Trung" | "Miền Nam";
  city: string; // Tỉnh / Thành phố
  phone: string; // Hotline / Số di động
  email: string;
  department: "Kinh doanh Doanh nghiệp" | "Hỗ trợ Kỹ thuật CA2" | "Đại lý Ủy quyền";
  avatarUrl?: string;
  isActive: boolean;
}

// ==========================================
// 7.5. Document Item Model (Thư viện tài liệu /support/documents)
// ==========================================
export interface DocumentItem {
  id: string;
  title: string;
  type: "bieu-mau" | "quy-che" | "van-ban-phap-ly" | "huong-dan-ky-thuat";
  typeLabel: string;
  version: string;
  effectiveDate: string;
  fileSize: string;
  checksum: string; // Mã băm SHA-256
  fileUrl?: string;
  status: "published" | "sample" | "archived";
  isSample?: boolean;
  description?: string;
}

// ==========================================
// 8. Strapi 5 Media & Blocks Editor (bổ sung cho dữ liệu CMS thật)
// ==========================================

/** Ảnh/tệp media trả về từ Strapi 5 (Media Library). Mọi trường đều có thể thiếu. */
export interface CmsMedia {
  url?: string | null;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number | null;
  height?: number | null;
  mime?: string | null;
}

/** Nút văn bản trong Blocks editor (hỗ trợ đậm, nghiêng, gạch chân, gạch ngang, mã). */
export interface BlocksTextNode {
  type: "text";
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  code?: boolean;
}

export interface BlocksLinkNode {
  type: "link";
  url: string;
  children: BlocksTextNode[];
}

export type BlocksInlineNode = BlocksTextNode | BlocksLinkNode;

export interface BlocksListItemNode {
  type: "list-item";
  children: BlocksInlineNode[];
}

export interface BlocksParagraphBlock {
  type: "paragraph";
  children: BlocksInlineNode[];
}

export interface BlocksHeadingBlock {
  type: "heading";
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: BlocksInlineNode[];
}

export interface BlocksListBlock {
  type: "list";
  format: "ordered" | "unordered";
  children: Array<BlocksListItemNode | BlocksListBlock>;
}

export interface BlocksQuoteBlock {
  type: "quote";
  children: BlocksInlineNode[];
}

export interface BlocksCodeBlock {
  type: "code";
  language?: string;
  children: BlocksTextNode[];
}

export interface BlocksImageBlock {
  type: "image";
  image: CmsMedia;
  children?: BlocksInlineNode[];
}

export type BlocksNode =
  | BlocksParagraphBlock
  | BlocksHeadingBlock
  | BlocksListBlock
  | BlocksQuoteBlock
  | BlocksCodeBlock
  | BlocksImageBlock;

/** Nội dung trường "Rich text (Blocks)" của Strapi 5. */
export type BlocksContent = BlocksNode[];

/** Trường mở rộng tùy chọn cho Post khi dữ liệu đến từ Strapi (không phá vỡ mock hiện tại). */
export interface PostCmsExtras {
  body?: BlocksContent | null;
  cover?: CmsMedia | null;
}
