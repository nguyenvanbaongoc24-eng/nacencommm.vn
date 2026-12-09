/**
 * Content Models for Nacencomm Web & Strapi CMS headless backend
 * Defines standard types for Product, PricingPlan, Solution, Post, Lead, SalesRep, Certificate.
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
  category: "pki" | "invoice_accounting" | "security_integration" | "digital-signature" | "electronic-invoice" | "security-solution";
  categoryName?: string;
  kind?: "own" | "partner";
  partnerName?: string;
  badge?: string; // Nhãn chứng chỉ (VD: "Chuẩn eIDAS SCAL2", "FIPS 140-2 Level 3")
  image?: string;
  imageAlt?: string;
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
  order?: number;
  sourceUrl?: string;
  isCore?: boolean;
}

// ==========================================
// 4. Solution Model (Ngành / Đối tượng)
// ==========================================
export interface Solution {
  id: string;
  slug: string; // Đường dẫn SEO tĩnh (VD: "doanh-nghiep-sme", "ngan-hang-tai-chinh", "ho-kinh-doanh")
  title: string; // Tên giải pháp
  subtitle: string;
  summary: string;
  icon: string; // Tên Lucide icon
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
// 5. Post (News / Knowledge Article) Model - Strapi 5 Compatible
// ==========================================
export interface PostAuthor {
  name: string;
  avatar?: string;
  role?: string;
}

export interface PostSeo {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
}

export interface PostBodyImage {
  url: string;
  caption?: string;
  alt: string;
}

export interface Post {
  id: string;
  slug: string; // URL slug
  title: string; // Tiêu đề bài viết thật
  excerpt?: string; // Tóm tắt ngắn gọn
  category: string; // Danh mục bài viết
  publishedAt?: string; // Ngày đăng bài (VD: "12/11/2026")
  readTime: string; // Thời gian đọc ước tính
  thumbnail?: string; // Ảnh đại diện thẻ (tỉ lệ 16:9, 1200x675)
  banner?: string; // Ảnh đầu bài chi tiết (tỉ lệ 21:9, 1920x820)
  body?: string; // Thân bài rich-text
  bodyImages?: PostBodyImage[]; // Ảnh nội dung có caption & alt
  author: PostAuthor | string; // Tác giả biên tập (kèm avatar hoặc chuỗi tên)
  seo?: PostSeo; // Cấu hình SEO
  tags?: string[];
  statusLabel?: string; // Nhãn quy trình biên tập
  relatedProductSlug?: string;

  // Thuộc tính tương thích ngược
  summary?: string;
  publishedDate?: string;
  thumbnailUrl?: string;
  content?: string;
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
