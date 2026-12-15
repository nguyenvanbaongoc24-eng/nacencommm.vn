/**
 * Data Model Sản phẩm Hệ sinh thái Nacencomm CA2
 * Cấu trúc tương thích Strapi 5 CMS (dễ dàng thay thế nguồn mock bằng API Strapi)
 */

export type ProductCategory = "pki" | "invoice_accounting" | "security_integration";
export type ProductKind = "own" | "partner";

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName?: string;
  category: ProductCategory;
  categoryName: string;
  kind: ProductKind;
  partnerName?: string;
  tagline: string; // <= 90 characters
  description: string; // <= 220 characters
  features: string[]; // 3 core features
  audience: string;
  image: string;
  imageAlt: string;
  cta: {
    text: string;
    href: string;
    consultType?: string;
  };
  order: number;
  sourceUrl: string;
  isCore?: boolean; // 3 core products shown in Comparison section
}

export const PRODUCT_CATEGORIES = [
  { id: "all", name: "Tất cả" },
  { id: "pki", name: "Chữ ký số & Chứng thực" },
  { id: "invoice_accounting", name: "Hóa đơn, kế toán & Kê khai" },
  { id: "security_integration", name: "Bảo mật & Giải pháp liên kết" },
] as const;

export const ALL_PRODUCTS: Product[] = [
  // ──────────────────────────────────────────────────────────
  // NHÓM 1: CHỮ KÝ SỐ & CHỨNG THỰC (6 Sản phẩm)
  // ──────────────────────────────────────────────────────────
  {
    id: "prod-remote-signing",
    slug: "chu-ky-so-tu-xa",
    name: "Chữ ký số từ xa (Remote Signing)",
    shortName: "Remote Signing",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "own",
    tagline: "Ký số từ xa mọi lúc mọi nơi trên điện thoại, không cần thiết bị USB Token.",
    description: "Giải pháp chữ ký số thế hệ mới cho phép lãnh đạo phê duyệt văn bản, ký hợp đồng điện tử trực tiếp trên thiết bị di động với độ bảo mật cao qua xác thực sinh trắc học Face ID và mã PIN.",
    features: [
      "Ký duyệt linh hoạt trên smartphone và tablet mọi lúc mọi nơi",
      "Xác thực an toàn 2 lớp với sinh trắc học Face ID và mã PIN cá nhân",
      "Tích hợp sẵn dấu thời gian Timestamp chống chối bỏ chuẩn pháp lý",
    ],
    audience: "Lãnh đạo, ban giám đốc, cá nhân thường xuyên di chuyển cần phê duyệt từ xa.",
    image: "/images/solutions/remote-signing.webp",
    imageAlt: "Chữ ký số từ xa CA2 Remote Signing trên điện thoại",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=chu-ky-so-tu-xa",
      consultType: "Remote Signing",
    },
    order: 1,
    sourceUrl: "https://nacencomm.vn/product/chu-ky-so-tu-xa",
    isCore: true,
  },
  {
    id: "prod-usb-token",
    slug: "chu-ky-so-usb-token",
    name: "USB Token CA2",
    shortName: "USB Token",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "own",
    tagline: "Thiết bị phần cứng bảo mật khóa riêng tư, tương thích 100% cổng Thuế và BHXH.",
    description: "Thiết bị USB Token đạt chuẩn bảo mật phần cứng FIPS 140-2, lưu trữ an toàn chứng thư số công cộng, hỗ trợ kê khai thuế điện tử, hải quan và bảo hiểm xã hội ổn định trong suốt 15 năm qua.",
    features: [
      "Khóa riêng tư Private Key bảo vệ an toàn trong chip phần cứng PKI",
      "Tương thích 100% cổng Thuế điện tử, Hải quan, BHXH và Hóa đơn",
      "Cài đặt một chạm, tự động nhận diện và hỗ trợ ký trên mọi trình duyệt",
    ],
    audience: "Kế toán trưởng, nhân viên kế toán thuế, doanh nghiệp SME, văn phòng công chứng.",
    image: "/images/solutions/usb-token-ca2-horizontal.webp",
    imageAlt: "Thiết bị phần cứng chữ ký số USB Token CA2",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=chu-ky-so-usb-token",
      consultType: "USB Token CA2",
    },
    order: 2,
    sourceUrl: "https://nacencomm.vn/product/chu-ky-so-usb-token",
    isCore: true,
  },
  {
    id: "prod-hsm-server",
    slug: "chu-ky-so-hsm-1",
    name: "Máy chủ ký số HSM Server",
    shortName: "HSM Server",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "own",
    tagline: "Thiết bị phần cứng ký số tốc độ cao, xử lý hàng vạn chứng từ mỗi giây.",
    description: "Hệ thống máy chủ ký số chuyên dụng đạt tiêu chuẩn bảo mật quốc tế FIPS 140-2 Level 3, thiết kế cho các hệ sinh thái lớn cần tự động hóa quy trình ký số hóa đơn, chứng từ tài chính với tần suất lớn.",
    features: [
      "Tốc độ ký cực lớn từ hàng ngàn đến hàng vạn giao dịch mỗi giây",
      "Chuẩn bảo mật vật lý chống xâm nhập FIPS 140-2 Level 3 cao cấp",
      "Tích hợp API chuẩn REST/SOAP vào ERP, Core Banking, Billing",
    ],
    audience: "Ngân hàng, công ty tài chính, bảo hiểm, sàn TMĐT, tập đoàn có khối lượng chứng từ lớn.",
    image: "/images/solutions/hsm-server.webp",
    imageAlt: "Máy chủ ký số tập trung HSM Server CA2",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=chu-ky-so-hsm-1",
      consultType: "HSM Server",
    },
    order: 3,
    sourceUrl: "https://nacencomm.vn/product/chu-ky-so-hsm-1",
    isCore: true,
  },
  {
    id: "prod-sign-platform",
    slug: "nen-tang-ky-so",
    name: "Nền tảng ký số CA2 Sign Platform",
    shortName: "Sign Platform",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "own",
    tagline: "Nền tảng số hóa toàn diện quy trình ký kết và quản lý tài liệu điện tử từ xa.",
    description: "CA2 Sign Platform cung cấp nền tảng quản trị luồng ký tập trung, cho phép cá nhân và tổ chức số hóa quy trình ký kết hợp đồng, tài liệu đa định dạng, giảm thiểu tối đa chi phí in ấn và thời gian lưu chuyển.",
    features: [
      "Ký kết linh hoạt qua USB Token, Remote Signing và HSM tập trung",
      "Hỗ trợ đa dạng định dạng tài liệu số (PDF, Word, Excel, hình ảnh)",
      "Quản lý luồng phê duyệt và tra cứu chứng từ tập trung, bảo mật",
    ],
    audience: "Doanh nghiệp vừa và lớn, phòng nhân sự, phòng thu mua, chuỗi phân phối hợp đồng.",
    image: "/images/products/sign-platform.webp",
    imageAlt: "Nền tảng ký số tài liệu CA2 Sign Platform",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=nen-tang-ky-so",
      consultType: "CA2 Sign Platform",
    },
    order: 4,
    sourceUrl: "https://nacencomm.vn/product/nen-tang-ky-so",
    isCore: false,
  },
  {
    id: "prod-tsa",
    slug: "dich-vu-dau-thoi-gian",
    name: "Dịch vụ Dấu thời gian CA2 TSA",
    shortName: "Dấu thời gian TSA",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "own",
    tagline: "Xác thực thời điểm ký số chính xác, đáp ứng tiêu chuẩn pháp lý NĐ 130/2018/NĐ-CP.",
    description: "Dịch vụ cấp dấu thời gian điện tử CA2 TSA sử dụng nguồn thời gian chuẩn quốc gia từ Viện Đo lường Việt Nam, bảo đảm tính xác thực thời gian ký và chống chối bỏ cho mọi giao dịch điện tử.",
    features: [
      "Tuân thủ tiêu chuẩn RFC 3161 quốc tế với thuật toán mã băm SHA-256",
      "Đồng bộ nguồn thời gian chuẩn quốc gia từ Viện Đo lường Việt Nam",
      "Xác thực tính nguyên vẹn của văn bản sau khi ký mà không thể thay đổi",
    ],
    audience: "Tổ chức tài chính, ngân hàng, sàn chứng khoán, cơ quan lưu trữ điện tử, hóa đơn.",
    image: "/images/products/tsa.webp",
    imageAlt: "Dịch vụ chứng thực dấu thời gian điện tử CA2 TSA",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=dich-vu-dau-thoi-gian",
      consultType: "Dấu thời gian TSA",
    },
    order: 5,
    sourceUrl: "https://nacencomm.vn/product/dich-vu-dau-thoi-gian",
    isCore: false,
  },
  {
    id: "prod-ssl",
    slug: "chu-ky-so-cho-website",
    name: "Chứng thư số SSL cho Website",
    shortName: "Chứng thư số SSL",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "partner",
    tagline: "Mã hóa kết nối HTTPS, bảo vệ dữ liệu khách hàng và nâng cao uy tín website.",
    description: "Chứng thư số SSL/TLS giúp mã hóa toàn bộ dữ liệu trao đổi giữa máy chủ web và trình duyệt người dùng, phòng chống tấn công nghe lén, tăng thứ hạng SEO và đảm bảo tính bảo mật giao dịch trực tuyến.",
    features: [
      "Mã hóa truyền tải dữ liệu mạnh mẽ theo tiêu chuẩn SSL/TLS 256-bit",
      "Xác minh danh tính website doanh nghiệp, ngăn ngừa website giả mạo",
      "Hiển thị biểu tượng ổ khóa bảo mật, nâng cao niềm tin của khách hàng",
    ],
    audience: "Doanh nghiệp sở hữu website thương mại điện tử, cổng thông tin, ứng dụng web.",
    image: "/images/products/ssl.webp",
    imageAlt: "Chứng thư số bảo mật website SSL CA2",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=chu-ky-so-cho-website",
      consultType: "Chứng thư số SSL",
    },
    order: 6,
    sourceUrl: "https://nacencomm.vn/product/chu-ky-so-cho-website",
    isCore: false,
  },

  // ──────────────────────────────────────────────────────────
  // NHÓM 2: HÓA ĐƠN, KẾ TOÁN & KÊ KHAI (4 Sản phẩm)
  // ──────────────────────────────────────────────────────────
  {
    id: "prod-einvoice",
    slug: "hoa-don-dien-tu",
    name: "Hóa đơn điện tử CA2 eInvoice",
    shortName: "Hóa đơn eInvoice",
    category: "invoice_accounting",
    categoryName: "Hóa đơn, kế toán & Kê khai",
    kind: "own",
    tagline: "Phần mềm hóa đơn điện tử Top 10 Tổng cục Thuế, chuẩn Nghị định 123 & Thông tư 78.",
    description: "CA2 eInvoice là giải pháp hóa đơn điện tử toàn diện đạt chuẩn Cục Thuế, đóng vai trò đơn vị trung gian kết nối và truyền nhận dữ liệu trực tiếp với Cơ quan Thuế, hỗ trợ phát hành hóa đơn nhanh chóng.",
    features: [
      "Đáp ứng đầy đủ quy định Nghị định 123/2020/NĐ-CP và Thông tư 78/2021/TT-BTC",
      "Truyền nhận dữ liệu hóa đơn trực tiếp và tức thì với Tổng cục Thuế",
      "Tích hợp ký số một chạm bằng USB Token, HSM hoặc Remote Signing",
    ],
    audience: "Mọi doanh nghiệp, hộ kinh doanh, nhà thuốc, siêu thị, nhà hàng trên toàn quốc.",
    image: "/images/products/hoa-don-dien-tu.webp",
    imageAlt: "Phần mềm hóa đơn điện tử CA2 eInvoice",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=hoa-don-dien-tu",
      consultType: "Hóa đơn điện tử eInvoice",
    },
    order: 7,
    sourceUrl: "https://nacencomm.vn/product/hoa-don-dien-tu",
    isCore: false,
  },
  {
    id: "prod-accounting",
    slug: "phan-mem-ke-toan",
    name: "Phần mềm Kế toán Ca2 Accounting",
    shortName: "Kế toán Accounting",
    category: "invoice_accounting",
    categoryName: "Hóa đơn, kế toán & Kê khai",
    kind: "own",
    tagline: "Quản lý tài chính kế toán hiệu quả, linh hoạt tùy chọn Online hoặc Offline.",
    description: "Phần mềm kế toán doanh nghiệp được thiết kế phù hợp với chế độ kế toán Việt Nam, giao diện đơn giản dễ sử dụng, tự động cập nhật chính sách thuế mới và kết nối đồng bộ với hóa đơn điện tử.",
    features: [
      "Linh hoạt vận hành cả hai mô hình Online (đám mây) và Offline (máy trạm)",
      "Đầy đủ nghiệp vụ tài chính theo Thông tư 200/2014 và Thông tư 133/2016",
      "Tự động cập nhật mẫu biểu và quy định mới nhất từ Cơ quan Thuế",
    ],
    audience: "Kế toán viên, dịch vụ kế toán, doanh nghiệp thương mại, sản xuất, xây lắp, dịch vụ.",
    image: "/images/products/ke-toan.webp",
    imageAlt: "Phần mềm kế toán doanh nghiệp Ca2 Accounting",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=phan-mem-ke-toan",
      consultType: "Phần mềm Kế toán",
    },
    order: 8,
    sourceUrl: "https://nacencomm.vn/product/phan-mem-ke-toan",
    isCore: false,
  },
  {
    id: "prod-ebh",
    slug: "ke-khai-bao-hiem-xa-hoi",
    name: "Kê khai Bảo hiểm xã hội điện tử (eBH)",
    shortName: "Kê khai eBH",
    category: "invoice_accounting",
    categoryName: "Hóa đơn, kế toán & Kê khai",
    kind: "own",
    tagline: "Số hóa quy trình lập và nộp hồ sơ bảo hiểm xã hội qua mạng theo Quyết định 08/2015.",
    description: "Phần mềm hỗ trợ doanh nghiệp lập, ký số và nộp trực tuyến các bộ hồ sơ BHXH, BHYT, BHTN theo chuẩn cổng thông tin điện tử BHXH Việt Nam, tự động nhận kết quả phản hồi nhanh chóng.",
    features: [
      "Đầy đủ nghiệp vụ tăng giảm lao động, ốm đau, thai sản, hưu trí",
      "Ký số an toàn và nộp trực tiếp sang hệ thống của BHXH Việt Nam",
      "Tự động tra cứu và đồng bộ thông báo kết quả thụ lý hồ sơ trực tuyến",
    ],
    audience: "Phòng nhân sự, kế toán tiền lương, doanh nghiệp có tham gia BHXH bắt buộc.",
    image: "/images/products/ke-khai-bhxh.webp",
    imageAlt: "Phần mềm kê khai bảo hiểm xã hội điện tử eBH",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=ke-khai-bao-hiem-xa-hoi",
      consultType: "Kê khai BHXH (eBH)",
    },
    order: 9,
    sourceUrl: "https://nacencomm.vn/product/ke-khai-bao-hiem-xa-hoi",
    isCore: false,
  },
  {
    id: "prod-covan",
    slug: "ca2-co-van",
    name: "Hải quan & Xuất xứ điện tử CA2 CO-VAN",
    shortName: "CA2 CO-VAN",
    category: "invoice_accounting",
    categoryName: "Hóa đơn, kế toán & Kê khai",
    kind: "own",
    tagline: "Số hóa quy trình kê khai C/O xuất xứ hàng hóa theo tiêu chuẩn COMIS VCCI.",
    description: "Dịch vụ truyền nhận dữ liệu CO-VAN hỗ trợ doanh nghiệp xuất nhập khẩu kê khai hồ sơ cấp Giấy chứng nhận xuất xứ hàng hóa (C/O) trực tuyến, đáp ứng chuẩn kết nối của Liên đoàn Thương mại và Công nghiệp Việt Nam (VCCI).",
    features: [
      "Kê khai hồ sơ C/O trực tuyến kết nối thẳng vào hệ thống COMIS VCCI",
      "Hỗ trợ chứng từ thương mại điện tử và tự chứng nhận xuất xứ (REX)",
      "Ký duyệt số và in đơn hàng loạt nhiều bộ hồ sơ C/O tiết kiệm thời gian",
    ],
    audience: "Doanh nghiệp xuất nhập khẩu, đại lý logistics, doanh nghiệp sản xuất xuất khẩu.",
    image: "/images/products/ca2-co-van.webp",
    imageAlt: "Dịch vụ truyền nhận kê khai hải quan điện tử CA2 CO-VAN",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=ca2-co-van",
      consultType: "CA2 CO-VAN",
    },
    order: 10,
    sourceUrl: "https://nacencomm.vn/product/ca2-co-van",
    isCore: false,
  },

  // ──────────────────────────────────────────────────────────
  // NHÓM 3: BẢO MẬT & GIẢI PHÁP LIÊN KẾT (2 Sản phẩm Đối tác)
  // ──────────────────────────────────────────────────────────
  {
    id: "prod-bitdefender",
    slug: "bitdefender",
    name: "Phần mềm bảo mật Bitdefender",
    shortName: "Bitdefender",
    category: "security_integration",
    categoryName: "Bảo mật & Giải pháp liên kết",
    kind: "partner",
    partnerName: "Bitdefender",
    tagline: "Bảo vệ thiết bị toàn diện, phòng chống mã độc và mã hóa ransomware khi làm việc.",
    description: "Giải pháp an ninh mạng hàng đầu từ thương hiệu quốc tế Bitdefender do Nacencomm cung cấp bản quyền, giúp cá nhân và doanh nghiệp chủ động phòng chống virus, mã độc tống tiền và trang web lừa đảo trực tuyến.",
    features: [
      "Phát hiện và ngăn chặn mã độc, phần mềm gián điệp, virus thời gian thực",
      "Công nghệ đa lớp phòng vệ chống mã hóa tống tiền dữ liệu (Ransomware)",
      "Cảnh báo website giả mạo, lừa đảo chiếm đoạt thông tin tài khoản",
    ],
    audience: "Cá nhân, hộ kinh doanh, kế toán, văn phòng doanh nghiệp sử dụng máy tính làm việc.",
    image: "/images/products/bitdefender.webp",
    imageAlt: "Phần mềm bảo mật bản quyền Bitdefender do Nacencomm phân phối",
    cta: {
      text: "Nhận ưu đãi bản quyền",
      href: "/quote?product=bitdefender",
      consultType: "Bảo mật Bitdefender",
    },
    order: 11,
    sourceUrl: "https://nacencomm.vn/news/bitdefender-bao-mat-uu-dai-nacencomm",
    isCore: false,
  },
  {
    id: "prod-tppos",
    slug: "tppos",
    name: "Phần mềm quản lý bán hàng TPPOS",
    shortName: "TPPOS Bán hàng",
    category: "security_integration",
    categoryName: "Bảo mật & Giải pháp liên kết",
    kind: "partner",
    partnerName: "TPPOS",
    tagline: "Quản lý bán hàng tập trung, theo dõi doanh thu và nguyên vật liệu cho F&B.",
    description: "Giải pháp phần mềm TPPOS do Nacencomm phối hợp cung cấp, hỗ trợ nhà hàng, quán ăn, quán cafe quản lý gọi món, kiểm soát tồn kho hàng hóa và đối soát doanh thu đa chi nhánh trên một nền tảng tập trung.",
    features: [
      "Quản lý gọi món tại bàn, lên đơn và in hóa đơn thanh toán tức thì",
      "Quản lý định lượng nguyên vật liệu, tự động trừ kho theo từng ca bán",
      "Báo cáo doanh thu và dòng tiền theo thời gian thực từ xa trên di động",
    ],
    audience: "Chủ nhà hàng, quán ăn, quán cafe, chuỗi ẩm thực và dịch vụ ăn uống F&B.",
    image: "/images/products/tppos.webp",
    imageAlt: "Giải pháp phần mềm quản lý bán hàng nhà hàng TPPOS",
    cta: {
      text: "Nhận báo giá",
      href: "/quote?product=tppos",
      consultType: "Phần mềm TPPOS",
    },
    order: 12,
    sourceUrl: "https://nacencomm.vn/news/nacencomm-tppos-giai-phap-quan-ly-ban-hang-cho-nha-hang-quan-an",
    isCore: false,
  },
];

/**
 * 9 sản phẩm phụ hiển thị trên Carousel (loại trừ 3 sản phẩm lõi Remote, USB, HSM ở mục So sánh)
 */
export const SUPPLEMENTARY_PRODUCTS = ALL_PRODUCTS.filter((p) => !p.isCore);
