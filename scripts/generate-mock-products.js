const fs = require('fs');

const products = [
  // 1. chu-ky-so-tu-xa
  {
    id: "prod-remote-signing",
    slug: "chu-ky-so-tu-xa",
    name: "Chữ ký số từ xa CA2 Remote Signing",
    shortName: "Remote Signing",
    tagline: "Ký số hợp pháp mọi lúc, mọi nơi ngay trên smartphone hoặc tablet",
    description: "Giải pháp chữ ký số thế hệ mới cho phép cá nhân và tổ chức thực hiện ký số điện tử trên thiết bị di động mà không cần gắn USB Token vật lý. Đạt cấp độ bảo mật cao nhất theo tiêu chuẩn eIDAS SCAL2 của Liên minh Châu Âu.",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "own",
    badge: "Tiêu chuẩn eIDAS SCAL2",
    image: "/images/solutions/remote-signing.webp",
    imageAlt: "Chữ ký số từ xa CA2 Remote Signing trên điện thoại",
    targetAudience: ["Chủ tịch & Tổng Giám đốc", "Giám đốc điều hành", "Cán bộ quản lý phê duyệt", "Doanh nhân di động"],
    highlights: [
      "Không cần thiết bị phần cứng USB Token, không cần cài đặt driver phức tạp",
      "Ký duyệt hợp đồng, văn bản điều hành, hóa đơn mọi lúc mọi nơi trên điện thoại",
      "Xác thực an toàn hai lớp qua mã PIN bảo mật và sinh trắc học Face ID / Vân tay",
      "Tuân thủ đầy đủ Luật Giao dịch điện tử, Nghị định 130/2018/NĐ-CP và Thông tư 16/2019/TT-BTTTT"
    ],
    technicalSpecs: {
      encryption: "RSA 2048-bit, SHA-256",
      supportedDevices: ["iOS", "Android", "Web Browser (Chrome, Safari, Edge)"],
      compliance: ["Nghị định 130/2018/NĐ-CP", "Thông tư 16/2019/TT-BTTTT", "EU Regulation 910/2014 (eIDAS)"],
      hardwareSecurity: "Cloud HSM chuyên dụng đạt chuẩn FIPS 140-2 Level 3"
    },
    pricingPlans: [
      {
        id: "plan-rs-1y",
        name: "Gói 1 Năm",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: false,
        features: [
          "01 Chứng thư số từ xa CA2 Remote Signing",
          "Ký số không giới hạn văn bản, tài liệu PDF, Office",
          "Ký hóa đơn điện tử, hợp đồng kinh tế",
          "Hỗ trợ kỹ thuật 24/7"
        ],
        productSlug: "chu-ky-so-tu-xa"
      },
      {
        id: "plan-rs-2y",
        name: "Gói 2 Năm",
        durationMonths: 24,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: false,
        features: [
          "01 Chứng thư số từ xa CA2 Remote Signing (24 tháng)",
          "Ký số không giới hạn văn bản, tài liệu",
          "Tích hợp ký số trên cổng dịch vụ công",
          "Hỗ trợ kỹ thuật 24/7"
        ],
        productSlug: "chu-ky-so-tu-xa"
      },
      {
        id: "plan-rs-3y",
        name: "Gói 3 Năm (Khuyên dùng)",
        durationMonths: 36,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: true,
        features: [
          "01 Chứng thư số từ xa CA2 Remote Signing (36 tháng)",
          "Tặng thêm dịch vụ tích hợp API kết nối hệ thống",
          "Ký số không giới hạn trên mọi nền tảng",
          "Chuyên viên chăm sóc riêng & Hỗ trợ kỹ thuật 24/7"
        ],
        productSlug: "chu-ky-so-tu-xa"
      }
    ],
    faq: [
      {
        question: "Chữ ký số từ xa Remote Signing có giá trị pháp lý như thế nào?",
        answer: "Remote Signing do Nacencomm cung cấp hoàn toàn hợp pháp theo Luật Giao dịch điện tử số 20/2023/QH15 và Nghị định 130/2018/NĐ-CP, có giá trị pháp lý tương đương chữ ký tay của cá nhân và con dấu của tổ chức."
      },
      {
        question: "Tôi có cần cắm USB Token vào máy tính khi sử dụng Remote Signing không?",
        answer: "Hoàn toàn không. Khóa riêng tư (Private Key) được quản lý an toàn trên hệ thống máy chủ Cloud HSM chuyên dụng, người dùng kích hoạt ký số thông qua ứng dụng di động có xác thực sinh trắc học Face ID / Vân tay."
      }
    ],
    metaTitle: "Chữ ký số từ xa CA2 Remote Signing — Ký số di động chuẩn eIDAS SCAL2",
    metaDescription: "Giải pháp chữ ký số từ xa CA2 Remote Signing không cần USB Token, ký số mọi lúc mọi nơi trên điện thoại, bảo mật sinh trắc học, chuẩn eIDAS SCAL2.",
    order: 1,
    sourceUrl: "https://nacencomm.vn/product/chu-ky-so-tu-xa",
    isCore: true
  },

  // 2. chu-ky-so-usb-token
  {
    id: "prod-usb-token",
    slug: "chu-ky-so-usb-token",
    name: "Chữ ký số USB Token CA2",
    shortName: "USB Token CA2",
    tagline: "Thiết bị phần cứng PKI an toàn cho kế toán, kê khai thuế điện tử và bảo hiểm xã hội",
    description: "Dòng chữ ký số truyền thống phổ biến và ổn định nhất, được lưu trữ trong thiết bị USB phần cứng đạt chuẩn FIPS 140-2 Level 2/3. Đảm bảo bảo vệ khóa bí mật không thể sao chép hoặc trích xuất.",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "own",
    badge: "Chuẩn FIPS 140-2 Level 3",
    image: "/images/solutions/usb-clean-rotated.webp",
    imageAlt: "Thiết bị phần cứng chữ ký số USB Token CA2",
    targetAudience: ["Kế toán trưởng & Kế toán thuế", "Doanh nghiệp thành lập mới", "Hộ kinh doanh cá thể", "Văn phòng công chứng, luật sư"],
    highlights: [
      "Khóa bí mật được tạo và lưu trữ tuyệt đối an toàn trong chip bảo mật phần cứng",
      "Tương thích 100% với hệ thống Khai thuế (Thuedientu), Hải quan (VNACCS), BHXH",
      "Cài đặt một chạm (Plug and Play), tự động nhận diện và cập nhật driver chứng thư",
      "Độ tin cậy kiểm chứng qua hơn 15 năm phục vụ hàng trăm ngàn doanh nghiệp"
    ],
    technicalSpecs: {
      encryption: "RSA 2048-bit, SHA-256",
      supportedDevices: ["Windows 7/8/10/11", "macOS", "Linux"],
      compliance: ["Nghị định 130/2018/NĐ-CP", "Thông tư 06/2015/TT-BTTTT"],
      hardwareSecurity: "FIPS 140-2 Level 2 / Level 3 Hardware Security"
    },
    pricingPlans: [
      {
        id: "plan-usb-1y",
        name: "Gói 1 Năm",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: false,
        features: [
          "01 Chứng thư số doanh nghiệp CA2 (12 tháng)",
          "01 Thiết bị USB Token phần cứng chuyên dụng",
          "Khai thuế, nộp thuế điện tử, BHXH, Hải quan",
          "Hỗ trợ kỹ thuật từ xa qua Ultraviewer / Zalo"
        ],
        productSlug: "chu-ky-so-usb-token"
      },
      {
        id: "plan-usb-2y",
        name: "Gói 2 Năm",
        durationMonths: 24,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: false,
        features: [
          "01 Chứng thư số doanh nghiệp CA2 (24 tháng)",
          "01 Thiết bị USB Token phần cứng chuyên dụng",
          "Tương thích 100% dịch vụ công trực tuyến",
          "Bảo hành thiết bị USB 1 đổi 1 trong thời gian sử dụng"
        ],
        productSlug: "chu-ky-so-usb-token"
      },
      {
        id: "plan-usb-3y",
        name: "Gói 3 Năm (Tiết kiệm nhất)",
        durationMonths: 36,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: true,
        features: [
          "01 Chứng thư số doanh nghiệp CA2 (36 tháng)",
          "01 Thiết bị USB Token phần cứng thế hệ mới",
          "Miễn phí thay đổi thông tin GPKD khi có điều chỉnh",
          "Bảo hành 1 đổi 1 & Hỗ trợ kỹ thuật ưu tiên 24/7"
        ],
        productSlug: "chu-ky-so-usb-token"
      }
    ],
    faq: [
      {
        question: "Thiết bị USB Token CA2 bị khóa mã PIN thì xử lý thế nào?",
        answer: "Khi nhập sai mã PIN quá số lần quy định (thường là 5 lần), USB Token sẽ tự động khóa để bảo vệ an toàn. Bạn chỉ cần liên hệ tổng đài hỗ trợ 1900 54 54 07 hoặc gửi yêu cầu mở khóa trực tuyến qua tiện ích quản lý CA2 Token Manager."
      },
      {
        question: "Một USB Token có dùng cho nhiều công ty được không?",
        answer: "Mỗi chứng thư số doanh nghiệp được cấp cho một mã số thuế riêng biệt. Tuy nhiên, thiết bị USB Token CA2 hỗ trợ lưu trữ nhiều chứng thư số độc lập nếu doanh nghiệp quản lý các công ty liên kết."
      }
    ],
    metaTitle: "Chữ ký số USB Token CA2 — Thiết bị PKI an toàn cho Doanh nghiệp & Kế toán",
    metaDescription: "Chữ ký số USB Token CA2 đạt chuẩn FIPS 140-2 Level 3, tương thích 100% Cổng Thuế điện tử, Hải quan, BHXH và Hóa đơn điện tử.",
    order: 2,
    sourceUrl: "https://nacencomm.vn/product/chu-ky-so-usb-token",
    isCore: true
  },

  // 3. chu-ky-so-hsm-1
  {
    id: "prod-hsm-server",
    slug: "chu-ky-so-hsm-1",
    name: "Máy chủ ký số HSM Server CA2",
    shortName: "HSM Server",
    tagline: "Hạ tầng ký số tập trung tốc độ cao cho ngân hàng, hóa đơn điện tử và tập đoàn",
    description: "Giải pháp ký số chuyên dụng cho các tổ chức, doanh nghiệp có nhu cầu ký tự động số lượng lớn văn bản, chứng từ, hóa đơn với tốc độ từ hàng nghìn đến hàng vạn lượt ký mỗi giây. Đạt tiêu chuẩn FIPS 140-2 Level 3.",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "own",
    badge: "FIPS 140-2 Level 3",
    image: "/images/solutions/hsm-server.webp",
    imageAlt: "Máy chủ ký số tập trung HSM Server CA2",
    targetAudience: ["Ngân hàng & Tổ chức tín dụng", "Doanh nghiệp phát hành HĐĐT lớn", "Tập đoàn viễn thông & tiện ích", "Cơ quan hành chính công"],
    highlights: [
      "Khả năng ký hàng nghìn giao dịch mỗi giây (TPS cao) không độ trễ",
      "Thiết bị phần cứng chống cạy phá vật lý đạt chứng nhận quốc tế FIPS 140-2 Level 3",
      "Tích hợp liền mạch qua chuẩn API RESTful, PKCS#11, Microsoft CAPI/CNG",
      "Hỗ trợ kiến trúc sẵn sàng cao (High Availability) cân bằng tải và dự phòng 24/7"
    ],
    technicalSpecs: {
      encryption: "RSA 2048/4096-bit, ECC (ECDSA), AES, SHA-2/SHA-3",
      supportedDevices: ["Hệ điều hành máy chủ RedHat Enterprise Linux, CentOS, Windows Server"],
      compliance: ["FIPS 140-2 Level 3", "Common Criteria EAL4+", "Nghị định 130/2018/NĐ-CP"],
      hardwareSecurity: "Dedicated Hardware Security Module (Thales / Utimaco / CA2 HSM)"
    },
    pricingPlans: [
      {
        id: "plan-hsm-dedicated",
        name: "HSM Doanh nghiệp Chuyên dụng",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ tư vấn",
        isPopular: true,
        features: [
          "Thiết bị phần cứng HSM FIPS 140-2 Level 3 lắp đặt tại datacenter",
          "Ký hóa đơn điện tử và chứng từ không giới hạn số lượng",
          "Tốc độ xử lý từ 1.000 đến 10.000 TPS tùy chọn",
          "Hỗ trợ kỹ thuật chuyên sâu và cam kết SLA 99.9%"
        ],
        productSlug: "chu-ky-so-hsm-1"
      }
    ],
    faq: [
      {
        question: "HSM Server khác gì so với USB Token thông thường?",
        answer: "USB Token chỉ phù hợp cho ký đơn lẻ từng văn bản bởi một cá nhân (tốc độ ~1-2 chữ ký/giây). HSM là thiết bị máy chủ chuyên dụng xử lý đồng thời hàng ngàn chữ ký mỗi giây, phân quyền người dùng và tích hợp trực tiếp vào phần mềm ERP/Core Banking tự động."
      }
    ],
    metaTitle: "Hạ tầng ký số tập trung HSM Server CA2 — Giải pháp tốc độ cao chuẩn FIPS 140-2",
    metaDescription: "Máy chủ ký số HSM Server CA2 tốc độ cao hàng ngàn giao dịch/giây, chuẩn FIPS 140-2 Level 3 cho hóa đơn điện tử, ngân hàng và tập đoàn.",
    order: 3,
    sourceUrl: "https://nacencomm.vn/product/chu-ky-so-hsm-1",
    isCore: true
  },

  // 4. nen-tang-ky-so
  {
    id: "prod-sign-platform",
    slug: "nen-tang-ky-so",
    name: "Nền tảng ký số CA2 Sign Platform",
    shortName: "Sign Platform",
    tagline: "Nền tảng số hóa toàn diện quy trình ký kết và quản lý tài liệu điện tử từ xa",
    description: "CA2 Sign Platform cung cấp nền tảng quản trị luồng ký tập trung, cho phép cá nhân và tổ chức số hóa quy trình ký kết hợp đồng, tài liệu đa định dạng, giảm thiểu tối đa chi phí in ấn và thời gian lưu chuyển.",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "own",
    badge: "API Gateway Ký số",
    image: "/images/products/sign-platform.webp",
    imageAlt: "Nền tảng ký số tài liệu CA2 Sign Platform",
    targetAudience: ["Doanh nghiệp vừa và lớn", "Phòng nhân sự, hành chính", "Phòng thu mua, quản lý chuỗi cung ứng", "Sàn giao dịch trực tuyến"],
    highlights: [
      "Ký kết linh hoạt qua USB Token, Remote Signing và HSM tập trung",
      "Hỗ trợ đa dạng định dạng tài liệu số (PDF, Word, Excel, hình ảnh)",
      "Quản lý luồng phê duyệt và tra cứu chứng từ tập trung, bảo mật",
      "Sẵn sàng cổng kết nối API tích hợp với ERP, CRM, phần mềm văn phòng"
    ],
    technicalSpecs: {
      encryption: "RSA 2048-bit, SHA-256, chuẩn PAdES/XAdES",
      supportedDevices: ["Web App đa nền tảng", "REST API", "Mobile Browser"],
      compliance: ["Luật Giao dịch điện tử 2023", "Nghị định 130/2018/NĐ-CP"],
      hardwareSecurity: "Tích hợp Cloud PKI HSM"
    },
    pricingPlans: [
      {
        id: "plan-sp-enterprise",
        name: "Gói Triển khai Doanh nghiệp",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: true,
        features: [
          "Quản trị luồng ký kết văn bản nội bộ và đối tác",
          "Tích hợp kết nối qua REST API Gateway",
          "Số lượng luồng ký linh hoạt theo nhu cầu",
          "Hỗ trợ kỹ thuật và cấu hình luồng ký 24/7"
        ],
        productSlug: "nen-tang-ky-so"
      }
    ],
    faq: [
      {
        question: "CA2 Sign Platform hỗ trợ các phương thức ký nào?",
        answer: "Sign Platform hỗ trợ toàn bộ các phương thức ký của Nacencomm: USB Token, Chữ ký số từ xa (Remote Signing qua app di động) và Máy chủ ký số tập trung HSM."
      }
    ],
    metaTitle: "Nền tảng ký số CA2 Sign Platform — Quản trị luồng ký tài liệu số",
    metaDescription: "CA2 Sign Platform số hóa quy trình ký kết hợp đồng và tài liệu điện tử, tích hợp API Gateway với hệ thống ERP/CRM doanh nghiệp.",
    order: 4,
    sourceUrl: "https://nacencomm.vn/product/nen-tang-ky-so",
    isCore: false
  },

  // 5. dich-vu-dau-thoi-gian
  {
    id: "prod-tsa",
    slug: "dich-vu-dau-thoi-gian",
    name: "Dịch vụ Dấu thời gian CA2 TSA",
    shortName: "Dấu thời gian TSA",
    tagline: "Xác thực thời điểm ký số chính xác, đáp ứng tiêu chuẩn pháp lý NĐ 130/2018/NĐ-CP",
    description: "Dịch vụ cấp dấu thời gian điện tử CA2 TSA sử dụng nguồn thời gian chuẩn quốc gia từ Viện Đo lường Việt Nam, bảo đảm tính xác thực thời gian ký và chống chối bỏ cho mọi giao dịch điện tử.",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "own",
    badge: "Chuẩn RFC 3161",
    image: "/images/products/tsa.webp",
    imageAlt: "Dịch vụ chứng thực dấu thời gian điện tử CA2 TSA",
    targetAudience: ["Tổ chức tài chính & Ngân hàng", "Sàn chứng khoán", "Cơ quan lưu trữ điện tử", "Đơn vị phát hành hóa đơn, hợp đồng điện tử"],
    highlights: [
      "Tuân thủ tiêu chuẩn RFC 3161 quốc tế với thuật toán mã băm an toàn SHA-256",
      "Đồng bộ nguồn thời gian chuẩn quốc gia từ Viện Đo lường Việt Nam",
      "Xác thực tính nguyên vẹn của văn bản sau khi ký mà không thể can thiệp sửa đổi",
      "Chống chối bỏ thời điểm giao dịch trong các tranh chấp pháp lý và kiểm toán số"
    ],
    technicalSpecs: {
      encryption: "SHA-256, RSA 2048-bit, RFC 3161 Time-Stamp Protocol",
      supportedDevices: ["API REST / TSP client", "Tương thích Adobe Acrobat Reader & PDF Readers"],
      compliance: ["RFC 3161", "ETSI EN 319 421", "Nghị định 130/2018/NĐ-CP"],
      hardwareSecurity: "Đồng bộ đồng hồ nguyên tử chuẩn quốc gia"
    },
    pricingPlans: [
      {
        id: "plan-tsa-pack",
        name: "Gói Dấu thời gian Doanh nghiệp",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: true,
        features: [
          "Cấp dấu thời gian RFC 3161 chuẩn quốc gia",
          "Tích hợp API kết nối hệ thống ký số sẵn có",
          "Lưu vết chống chối bỏ phục vụ kiểm toán",
          "Hỗ trợ kỹ thuật tích hợp 24/7"
        ],
        productSlug: "dich-vu-dau-thoi-gian"
      }
    ],
    faq: [
      {
        question: "Tại sao tài liệu ký số cần gắn Dấu thời gian TSA?",
        answer: "Khi chứng thư số hết hạn hoặc bị thu hồi sau này, dấu thời gian TSA là bằng chứng pháp lý chứng minh văn bản đã được ký tại thời điểm chứng thư số còn hiệu lực và văn bản không bị thay đổi sau đó."
      }
    ],
    metaTitle: "Dịch vụ Dấu thời gian điện tử CA2 TSA — Chuẩn RFC 3161",
    metaDescription: "Dịch vụ Dấu thời gian CA2 TSA đồng bộ thời gian chuẩn quốc gia Viện Đo lường Việt Nam, chống chối bỏ tính pháp lý cho tài liệu điện tử.",
    order: 5,
    sourceUrl: "https://nacencomm.vn/product/dich-vu-dau-thoi-gian",
    isCore: false
  },

  // 6. chu-ky-so-cho-website
  {
    id: "prod-ssl",
    slug: "chu-ky-so-cho-website",
    name: "Chứng thư số SSL cho Website",
    shortName: "Chứng thư số SSL",
    tagline: "Mã hóa kết nối HTTPS, bảo vệ dữ liệu khách hàng và nâng cao uy tín website",
    description: "Chứng thư số SSL/TLS giúp mã hóa toàn bộ dữ liệu trao đổi giữa máy chủ web và trình duyệt người dùng, phòng chống tấn công nghe lén, tăng thứ hạng SEO và đảm bảo tính bảo mật giao dịch trực tuyến.",
    category: "pki",
    categoryName: "Chữ ký số & Chứng thực",
    kind: "partner",
    badge: "Mã hóa 256-bit",
    image: "/images/products/ssl.webp",
    imageAlt: "Chứng thư số bảo mật website SSL CA2",
    targetAudience: ["Doanh nghiệp sở hữu website thương mại điện tử", "Cổng thông tin & Báo điện tử", "Ứng dụng web doanh nghiệp", "Hệ thống thanh toán trực tuyến"],
    highlights: [
      "Mã hóa truyền tải dữ liệu mạnh mẽ theo tiêu chuẩn SSL/TLS 256-bit",
      "Xác minh danh tính website doanh nghiệp, ngăn ngừa website giả mạo lừa đảo",
      "Hiển thị biểu tượng ổ khóa an toàn, nâng cao niềm tin của khách hàng truy cập",
      "Tối ưu điểm SEO và tương thích 99.9% các trình duyệt web phổ biến"
    ],
    technicalSpecs: {
      encryption: "RSA 2048-bit, ECC 256-bit, SHA-256",
      supportedDevices: ["Mọi máy chủ Web: Nginx, Apache, IIS, Tomcat, Cloudflare"],
      compliance: ["NIST SP 800-52", "CA/Browser Forum Baseline Requirements"],
      hardwareSecurity: "Khóa mã hóa an toàn"
    },
    pricingPlans: [
      {
        id: "plan-ssl-dv-ov",
        name: "Gói SSL Doanh nghiệp",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: true,
        features: [
          "Bảo vệ 01 tên miền hoặc tên miền phụ (Wildcard)",
          "Mã hóa mạnh mẽ 256-bit tiêu chuẩn quốc tế",
          "Hỗ trợ cài đặt trên mọi nền tảng máy chủ",
          "Bảo hành dịch vụ và hỗ trợ kỹ thuật 24/7"
        ],
        productSlug: "chu-ky-so-cho-website"
      }
    ],
    faq: [
      {
        question: "Cài đặt SSL mất bao lâu?",
        answer: "Với các chứng thư số xác thực tên miền (DV), chứng thư được phát hành trong vòng 15-30 phút. Với chứng thư xác thực doanh nghiệp (OV/EV), thời gian xác minh pháp nhân thường từ 1-3 ngày làm việc."
      }
    ],
    metaTitle: "Chứng thư số SSL cho Website — Bảo mật HTTPS chuẩn quốc tế",
    metaDescription: "Chứng thư số SSL/TLS bảo vệ website, mã hóa dữ liệu 256-bit, xác thực danh tính doanh nghiệp và nâng cao uy tín thương hiệu.",
    order: 6,
    sourceUrl: "https://nacencomm.vn/product/chu-ky-so-cho-website",
    isCore: false
  },

  // 7. hoa-don-dien-tu
  {
    id: "prod-einvoice",
    slug: "hoa-don-dien-tu",
    name: "Hóa đơn điện tử CA2 eInvoice",
    shortName: "Hóa đơn eInvoice",
    tagline: "Phần mềm hóa đơn điện tử Top 10 Tổng cục Thuế, chuẩn Nghị định 123 & Thông tư 78",
    description: "CA2 eInvoice là giải pháp hóa đơn điện tử toàn diện đạt chuẩn Cục Thuế, đóng vai trò đơn vị trung gian kết nối và truyền nhận dữ liệu trực tiếp với Cơ quan Thuế, hỗ trợ phát hành hóa đơn nhanh chóng.",
    category: "invoice_accounting",
    categoryName: "Hóa đơn, kế toán & Kê khai",
    kind: "own",
    badge: "NĐ 123 / TT 78",
    image: "/images/products/hoa-don-dien-tu.webp",
    imageAlt: "Phần mềm hóa đơn điện tử CA2 eInvoice",
    targetAudience: ["Mọi doanh nghiệp & Tập đoàn", "Hộ kinh doanh cá thể", "Nhà thuốc, phòng khám", "Siêu thị, nhà hàng, cửa hàng bán lẻ"],
    highlights: [
      "Đáp ứng đầy đủ quy định Nghị định 123/2020/NĐ-CP và Thông tư 78/2021/TT-BTC",
      "Truyền nhận dữ liệu hóa đơn trực tiếp và tức thì với Tổng cục Thuế",
      "Tích hợp ký số một chạm bằng USB Token, HSM hoặc Remote Signing",
      "Kho mẫu hóa đơn phong phú, hỗ trợ tùy biến nhận diện thương hiệu doanh nghiệp"
    ],
    technicalSpecs: {
      encryption: "XML DSig, chuẩn hóa dữ liệu định dạng XML Tổng cục Thuế",
      supportedDevices: ["Web SaaS Cloud", "Desktop App", "Mobile Viewer"],
      compliance: ["Nghị định 123/2020/NĐ-CP", "Thông tư 78/2021/TT-BTC"],
      hardwareSecurity: "Lưu trữ dữ liệu an toàn trên đám mây Tier-3"
    },
    pricingPlans: [
      {
        id: "plan-inv-starter",
        name: "Gói Khởi nghiệp 300 Hóa đơn",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: false,
        features: [
          "Phát hành 300 hóa đơn điện tử",
          "Miễn phí thiết kế mẫu hóa đơn chuẩn",
          "Lưu trữ dữ liệu an toàn trong 10 năm",
          "Hỗ trợ thủ tục đăng ký sử dụng với Cơ quan Thuế"
        ],
        productSlug: "hoa-don-dien-tu"
      },
      {
        id: "plan-inv-standard",
        name: "Gói Tiêu chuẩn 1.000 Hóa đơn",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: true,
        features: [
          "Phát hành 1.000 hóa đơn điện tử",
          "Không giới hạn thời gian sử dụng số lượng hóa đơn",
          "Tích hợp ký số đa phương thức (USB Token, HSM, Remote)",
          "Hỗ trợ kỹ thuật 24/7 qua hotline và Ultraviewer"
        ],
        productSlug: "hoa-don-dien-tu"
      }
    ],
    faq: [
      {
        question: "Số lượng hóa đơn chưa dùng hết trong năm có bị mất không?",
        answer: "Số lượng hóa đơn trong gói dịch vụ CA2 eInvoice không bị giới hạn thời hạn sử dụng. Doanh nghiệp có thể tiếp tục sử dụng sang các năm tài chính tiếp theo cho đến khi hết số lượng đã đăng ký."
      }
    ],
    metaTitle: "Hóa đơn điện tử CA2 eInvoice — Chuẩn Thông tư 78 & Nghị định 123",
    metaDescription: "Phần mềm hóa đơn điện tử CA2 eInvoice Top 10 Tổng cục Thuế, truyền nhận trực tiếp dữ liệu cơ quan thuế, tích hợp ký số một chạm tiện lợi.",
    order: 7,
    sourceUrl: "https://nacencomm.vn/product/hoa-don-dien-tu",
    isCore: false
  },

  // 8. phan-mem-ke-toan
  {
    id: "prod-accounting",
    slug: "phan-mem-ke-toan",
    name: "Phần mềm Kế toán Ca2 Accounting",
    shortName: "Kế toán Ca2",
    tagline: "Quản lý tài chính kế toán hiệu quả, linh hoạt tùy chọn Online hoặc Offline",
    description: "Phần mềm kế toán doanh nghiệp được thiết kế phù hợp với chế độ kế toán Việt Nam, giao diện đơn giản dễ sử dụng, tự động cập nhật chính sách thuế mới và kết nối đồng bộ với hóa đơn điện tử.",
    category: "invoice_accounting",
    categoryName: "Hóa đơn, kế toán & Kê khai",
    kind: "own",
    badge: "TT 200 & TT 133",
    image: "/images/products/ke-toan.webp",
    imageAlt: "Phần mềm kế toán doanh nghiệp Ca2 Accounting",
    targetAudience: ["Kế toán trưởng & Kế toán viên", "Dịch vụ kế toán thuế", "Doanh nghiệp thương mại, dịch vụ", "Doanh nghiệp sản xuất, xây lắp"],
    highlights: [
      "Linh hoạt vận hành cả hai mô hình Online (đám mây) và Offline (máy trạm)",
      "Đầy đủ nghiệp vụ tài chính theo Thông tư 200/2014 và Thông tư 133/2016",
      "Tự động cập nhật mẫu biểu và quy định mới nhất từ Cơ quan Thuế",
      "Tích hợp phát hành và ký số hóa đơn điện tử một chạm trực tiếp trên phần mềm"
    ],
    technicalSpecs: {
      encryption: "Mã hóa cơ sở dữ liệu SQL Server an toàn",
      supportedDevices: ["Windows Desktop Client", "Mô hình mạng LAN và Cloud Server"],
      compliance: ["Thông tư 200/2014/TT-BTC", "Thông tư 133/2016/TT-BTC"],
      hardwareSecurity: "Cơ chế sao lưu dữ liệu tự động định kỳ"
    },
    pricingPlans: [
      {
        id: "plan-acc-pack",
        name: "Gói Bản quyền Kế toán Doanh nghiệp",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: true,
        features: [
          "Đầy đủ phân hệ kế toán: Mua hàng, Bán hàng, Kho, Quỹ, Tiền gửi, TSCĐ",
          "Kết nối sẵn sàng với hóa đơn điện tử CA2 eInvoice",
          "Cập nhật miễn phí các thông tư chế độ kế toán mới",
          "Đào tạo và hỗ trợ cài đặt ban đầu tận tình"
        ],
        productSlug: "phan-mem-ke-toan"
      }
    ],
    faq: [
      {
        question: "Phần mềm có đáp ứng được cả Thông tư 200 và Thông tư 133 không?",
        answer: "Có. Ca2 Accounting được xây dựng đáp ứng đầy đủ hệ thống tài khoản và báo cáo tài chính của cả Thông tư 200/2014/TT-BTC (doanh nghiệp lớn) và Thông tư 133/2016/TT-BTC (doanh nghiệp vừa và nhỏ)."
      }
    ],
    metaTitle: "Phần mềm Kế toán Ca2 Accounting — Quản trị tài chính chuẩn Thông tư Bộ Tài chính",
    metaDescription: "Phần mềm kế toán Ca2 Accounting linh hoạt Online và Offline, tích hợp ký số hóa đơn điện tử, đáp ứng Thông tư 200 và 133.",
    order: 8,
    sourceUrl: "https://nacencomm.vn/product/phan-mem-ke-toan",
    isCore: false
  },

  // 9. ke-khai-bao-hiem-xa-hoi
  {
    id: "prod-ebh",
    slug: "ke-khai-bao-hiem-xa-hoi",
    name: "Kê khai Bảo hiểm xã hội điện tử (eBH)",
    shortName: "Kê khai eBH",
    tagline: "Số hóa quy trình lập và nộp hồ sơ bảo hiểm xã hội qua mạng theo Quyết định 08/2015",
    description: "Phần mềm hỗ trợ doanh nghiệp lập, ký số và nộp trực tuyến các bộ hồ sơ BHXH, BHYT, BHTN theo chuẩn cổng thông tin điện tử BHXH Việt Nam, tự động nhận kết quả phản hồi nhanh chóng.",
    category: "invoice_accounting",
    categoryName: "Hóa đơn, kế toán & Kê khai",
    kind: "own",
    badge: "I-VAN BHXH Việt Nam",
    image: "/images/products/ke-khai-bhxh.webp",
    imageAlt: "Phần mềm kê khai bảo hiểm xã hội điện tử eBH",
    targetAudience: ["Phòng nhân sự (HR)", "Kế toán tiền lương & bảo hiểm", "Doanh nghiệp có từ 5 lao động trở lên", "Đơn vị hành chính sự nghiệp"],
    highlights: [
      "Đầy đủ nghiệp vụ tăng giảm lao động, ốm đau, thai sản, hưu trí",
      "Ký số an toàn và nộp trực tiếp sang hệ thống tiếp nhận của BHXH Việt Nam",
      "Tự động tra cứu và đồng bộ thông báo kết quả thụ lý hồ sơ trực tuyến",
      "Quản lý danh sách lao động tập trung, cảnh báo hồ sơ quá hạn"
    ],
    technicalSpecs: {
      encryption: "Ký số chuẩn PKI, kết nối bảo mật giao thức I-VAN",
      supportedDevices: ["Windows 7/8/10/11", "Web Portal trực tuyến"],
      compliance: ["Quyết định 08/2015/QĐ-TTg", "Quy định nghiệp vụ BHXH Việt Nam"],
      hardwareSecurity: "Bảo mật dữ liệu cá nhân theo Nghị định 13/2023/NĐ-CP"
    },
    pricingPlans: [
      {
        id: "plan-ebh-pack",
        name: "Gói Dịch vụ Kê khai BHXH",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: true,
        features: [
          "Nộp không giới hạn số lượng hồ sơ bảo hiểm xã hội",
          "Hỗ trợ ký số qua USB Token hoặc Remote Signing",
          "Tự động cập nhật mức đóng và biểu mẫu mới nhất",
          "Tổng đài hỗ trợ nghiệp vụ BHXH 24/7"
        ],
        productSlug: "ke-khai-bao-hiem-xa-hoi"
      }
    ],
    faq: [
      {
        question: "Phần mềm có hỗ trợ ký bằng chữ ký số của các nhà mạng khác không?",
        answer: "Phần mềm eBH tương thích hoàn toàn với chữ ký số USB Token CA2 và tất cả các chứng thư số công cộng hợp pháp khác tại Việt Nam."
      }
    ],
    metaTitle: "Kê khai Bảo hiểm xã hội điện tử (eBH) — Cổng I-VAN kết nối BHXH Việt Nam",
    metaDescription: "Phần mềm kê khai BHXH điện tử eBH nộp hồ sơ bảo hiểm qua mạng, ký số an toàn, đồng bộ kết quả thụ lý từ BHXH Việt Nam.",
    order: 9,
    sourceUrl: "https://nacencomm.vn/product/ke-khai-bao-hiem-xa-hoi",
    isCore: false
  },

  // 10. ca2-co-van
  {
    id: "prod-covan",
    slug: "ca2-co-van",
    name: "Hải quan & Xuất xứ điện tử CA2 CO-VAN",
    shortName: "CA2 CO-VAN",
    tagline: "Số hóa quy trình kê khai C/O xuất xứ hàng hóa theo tiêu chuẩn COMIS VCCI",
    description: "Dịch vụ truyền nhận dữ liệu CO-VAN hỗ trợ doanh nghiệp xuất nhập khẩu kê khai hồ sơ cấp Giấy chứng nhận xuất xứ hàng hóa (C/O) trực tuyến, đáp ứng chuẩn kết nối của Liên đoàn Thương mại và Công nghiệp Việt Nam (VCCI).",
    category: "invoice_accounting",
    categoryName: "Hóa đơn, kế toán & Kê khai",
    kind: "own",
    badge: "Chuẩn COMIS VCCI",
    image: "/images/products/ca2-co-van.webp",
    imageAlt: "Dịch vụ truyền nhận kê khai hải quan điện tử CA2 CO-VAN",
    targetAudience: ["Doanh nghiệp xuất nhập khẩu", "Đại lý làm thủ tục hải quan & Logistics", "Doanh nghiệp chế xuất, sản xuất xuất khẩu", "Thương nhân tham gia hiệp định thương mại tự do"],
    highlights: [
      "Kê khai hồ sơ C/O trực tuyến kết nối thẳng vào hệ thống COMIS VCCI",
      "Hỗ trợ chứng từ thương mại điện tử và tự chứng nhận xuất xứ (REX)",
      "Ký duyệt số và in đơn hàng loạt nhiều bộ hồ sơ C/O tiết kiệm thời gian",
      "Theo dõi trạng thái duyệt hồ sơ theo thời gian thực"
    ],
    technicalSpecs: {
      encryption: "Ký số PKI điện tử, giao thức truyền nhận an toàn SSL/TLS",
      supportedDevices: ["Hệ thống Web Browser trực tuyến"],
      compliance: ["Quy định cấp C/O của Bộ Công Thương và VCCI"],
      hardwareSecurity: "Đường truyền dữ liệu bảo mật chuyên dụng"
    },
    pricingPlans: [
      {
        id: "plan-covan-pack",
        name: "Gói Dịch vụ Truyền nhận CO-VAN",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ báo giá",
        isPopular: true,
        features: [
          "Truyền nhận hồ sơ cấp C/O điện tử vào hệ thống VCCI",
          "Ký số hồ sơ xuất xứ hàng hóa không giới hạn",
          "Hỗ trợ nghiệp vụ kê khai C/O các mẫu form phổ biến (Form A, B, D, E, AK...)",
          "Hỗ trợ kỹ thuật truyền nhận 24/7"
        ],
        productSlug: "ca2-co-van"
      }
    ],
    faq: [
      {
        question: "Dịch vụ CO-VAN hỗ trợ các mẫu C/O nào?",
        answer: "Hệ thống hỗ trợ toàn bộ các mẫu C/O ưu đãi và không ưu đãi do VCCI cấp: Form A, Form B, Form D, Form E, Form AK, Form AJ, Form AI, Form AANZ, Form CPTPP, Form EVFTA..."
      }
    ],
    metaTitle: "Hải quan & Xuất xứ điện tử CA2 CO-VAN — Kê khai C/O trực tuyến VCCI",
    metaDescription: "Dịch vụ truyền nhận dữ liệu CO-VAN hỗ trợ kê khai cấp Giấy chứng nhận xuất xứ hàng hóa (C/O) điện tử qua hệ thống COMIS VCCI.",
    order: 10,
    sourceUrl: "https://nacencomm.vn/product/ca2-co-van",
    isCore: false
  },

  // 11. bitdefender
  {
    id: "prod-bitdefender",
    slug: "bitdefender",
    name: "Phần mềm bảo mật Bitdefender",
    shortName: "Bitdefender",
    tagline: "Bảo vệ thiết bị toàn diện, phòng chống mã độc và mã hóa ransomware khi làm việc",
    description: "Giải pháp an ninh mạng hàng đầu từ thương hiệu quốc tế Bitdefender do Nacencomm cung cấp bản quyền, giúp cá nhân và doanh nghiệp chủ động phòng chống virus, mã độc tống tiền và trang web lừa đảo trực tuyến.",
    category: "security_integration",
    categoryName: "Bảo mật & Giải pháp liên kết",
    kind: "partner",
    partnerName: "Bitdefender",
    badge: "Phân phối Bitdefender",
    image: "/images/products/bitdefender.webp",
    imageAlt: "Phần mềm bảo mật bản quyền Bitdefender do Nacencomm phân phối",
    targetAudience: ["Cá nhân & Hộ kinh doanh", "Nhân viên kế toán, tài chính", "Văn phòng doanh nghiệp SME", "Doanh nghiệp cần bảo vệ máy trạm làm việc"],
    highlights: [
      "Phát hiện và ngăn chặn mã độc, phần mềm gián điệp, virus thời gian thực",
      "Công nghệ đa lớp phòng vệ chống mã hóa tống tiền dữ liệu (Ransomware)",
      "Cảnh báo website giả mạo, lừa đảo chiếm đoạt thông tin tài khoản ngân hàng",
      "Tối ưu hiệu năng máy tính, không làm chậm tốc độ xử lý khi làm việc"
    ],
    technicalSpecs: {
      encryption: "Công nghệ quét hành vi thời gian thực Bitdefender Photon",
      supportedDevices: ["Windows 10/11", "macOS", "Android", "iOS"],
      compliance: ["AV-TEST Top Product", "AV-Comparatives Product of the Year"],
      hardwareSecurity: "Cập nhật dữ liệu mối đe dọa điện toán đám mây liên tục"
    },
    pricingPlans: [
      {
        id: "plan-bit-promo",
        name: "Gói Bản quyền Ưu đãi Nacencomm",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Ưu đãi tặng thêm tháng",
        isPopular: true,
        features: [
          "Bản quyền Bitdefender chính hãng cho 01 hoặc nhiều thiết bị",
          "Mua gói 1 năm tặng thêm 6 tháng (tổng 18 tháng sử dụng)",
          "Mua gói 2 năm tặng thêm 9 tháng (tổng 33 tháng sử dụng)",
          "Mua gói 3 năm tặng thêm 12 tháng (tổng 48 tháng sử dụng)",
          "Khách hàng gia hạn CKS CA2 được tặng thêm 1 tháng bảo mật miễn phí"
        ],
        productSlug: "bitdefender"
      }
    ],
    faq: [
      {
        question: "Chương trình ưu đãi Bitdefender của Nacencomm có chính sách gì?",
        answer: "Nacencomm hợp tác cùng Bitdefender mang đến ưu đãi độc quyền: Mua 1 năm tặng 6 tháng (18 tháng), mua 2 năm tặng 9 tháng (33 tháng), mua 3 năm tặng 12 tháng (48 tháng). Ngoài ra khách hàng gia hạn chữ ký số CA2 được tặng thêm 1 tháng sử dụng miễn phí."
      }
    ],
    metaTitle: "Phần mềm diệt virus Bitdefender bản quyền — Phân phối chính hãng bởi Nacencomm",
    metaDescription: "Bản quyền phần mềm bảo mật Bitdefender do Nacencomm phân phối: chống ransomware, ngăn ngừa mã độc, ưu đãi tặng tới 12 tháng sử dụng.",
    order: 11,
    sourceUrl: "https://nacencomm.vn/news/bitdefender-bao-mat-uu-dai-nacencomm",
    isCore: false
  },

  // 12. tppos
  {
    id: "prod-tppos",
    slug: "tppos",
    name: "Phần mềm quản lý bán hàng TPPOS",
    shortName: "TPPOS Bán hàng",
    tagline: "Quản lý bán hàng tập trung, theo dõi doanh thu và nguyên vật liệu cho F&B",
    description: "Giải pháp phần mềm TPPOS do Nacencomm phối hợp cung cấp, hỗ trợ nhà hàng, quán ăn, quán cafe quản lý gọi món, kiểm soát tồn kho hàng hóa và đối soát doanh thu đa chi nhánh trên một nền tảng tập trung.",
    category: "security_integration",
    categoryName: "Bảo mật & Giải pháp liên kết",
    kind: "partner",
    partnerName: "TPPOS",
    badge: "Phân phối TPPOS",
    image: "/images/products/tppos.webp",
    imageAlt: "Giải pháp phần mềm quản lý bán hàng nhà hàng TPPOS",
    targetAudience: ["Chủ nhà hàng & Quán ăn", "Quán cafe & Trà sữa", "Chuỗi cửa hàng ẩm thực F&B", "Mô hình kinh doanh bán lẻ dịch vụ ăn uống"],
    highlights: [
      "Quản lý gọi món tại bàn, lên đơn và in hóa đơn thanh toán tức thì",
      "Quản lý định lượng nguyên vật liệu, tự động trừ kho theo từng ca bán",
      "Báo cáo doanh thu và dòng tiền theo thời gian thực từ xa trên di động",
      "Tích hợp kết nối xuất hóa đơn điện tử CA2 eInvoice nhanh chóng"
    ],
    technicalSpecs: {
      encryption: "Lưu trữ dữ liệu đám mây bảo mật cao",
      supportedDevices: ["Máy POS bán hàng chuyên dụng", "Máy tính bảng iPad/Android", "Điện thoại thông minh"],
      compliance: ["Tương thích máy in nhiệt hóa đơn", "Tương thích két đựng tiền tự động"],
      hardwareSecurity: "Cơ chế hoạt động ngoại tuyến (Offline) khi mất kết nối mạng"
    },
    pricingPlans: [
      {
        id: "plan-pos-pack",
        name: "Gói Quản lý Bán hàng Nhà hàng F&B",
        durationMonths: 12,
        priceVnd: null,
        priceDisplay: "Liên hệ tư vấn",
        isPopular: true,
        features: [
          "Quản lý phòng bàn, thực đơn món và đơn giá linh hoạt",
          "Phân quyền nhân viên thu ngân, phục vụ, bếp",
          "Báo cáo thống kê lãi lỗ và tồn kho nguyên liệu",
          "Tích hợp xuất hóa đơn điện tử CA2 eInvoice"
        ],
        productSlug: "tppos"
      }
    ],
    faq: [
      {
        question: "Phần mềm TPPOS có dùng được khi mất kết nối Internet không?",
        answer: "Có. TPPOS có chế độ hoạt động ngoại tuyến giúp thu ngân tiếp tục nhận đơn và in phiếu thanh toán bình thường khi mất mạng. Khi có mạng trở lại, dữ liệu sẽ tự động đồng bộ lên máy chủ đám mây."
      }
    ],
    metaTitle: "Phần mềm quản lý bán hàng TPPOS — Dành cho Nhà hàng, Cafe, F&B",
    metaDescription: "Giải pháp quản lý bán hàng TPPOS hợp tác cùng Nacencomm: gọi món tại bàn, kiểm soát nguyên vật liệu, tích hợp hóa đơn điện tử.",
    order: 12,
    sourceUrl: "https://nacencomm.vn/news/nacencomm-tppos-giai-phap-quan-ly-ban-hang-cho-nha-hang-quan-an",
    isCore: false
  }
];

fs.writeFileSync('./data/mock/products.json', JSON.stringify(products, null, 2), 'utf8');
console.log('Successfully wrote', products.length, 'products to data/mock/products.json');
