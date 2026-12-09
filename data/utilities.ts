export interface UtilityItem {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  badge?: string;
  category: "tax" | "calendar" | "cert" | "advisor" | "lookup";
  targetAudience: string[];
  icon: string;
  legalBasis: {
    title: string;
    summary: string;
    documents: string[];
  };
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedProducts: Array<{
    name: string;
    slug: string;
    description: string;
  }>;
}

export const UTILITIES: UtilityItem[] = [
  {
    slug: "tinh-luong-gross-net",
    title: "Công cụ Tính Lương Gross sang Net & Net sang Gross 2026",
    shortTitle: "Tính lương Gross ↔ Net",
    tagline: "Tính toán chính xác thuế TNCN 7 bậc và bảo hiểm bắt buộc BHXH, BHYT, BHTN theo mức giảm trừ gia cảnh mới.",
    description:
      "Công cụ chuyển đổi hai chiều lương Gross ↔ Net chuẩn xác nhất năm 2026. Tự động tính toán các khoản trích đóng bảo hiểm 10.5%, giảm trừ bản thân 15.5 triệu và người phụ thuộc 6.2 triệu, biểu thuế lũy tiến từng phần 7 bậc và chi phí doanh nghiệp.",
    category: "tax",
    targetAudience: ["Kế toán", "Nhân sự HR", "Người lao động", "Doanh nghiệp"],
    icon: "calculator",
    legalBasis: {
      title: "Căn cứ pháp lý tính thuế TNCN và Bảo hiểm bắt buộc",
      summary:
        "Áp dụng biểu thuế lũy tiến từng phần theo Luật Thuế Thu nhập cá nhân, Luật số 109/2025/QH15, Nghị quyết 110/2025/UBTVQH15, Nghị định 73/2024/NĐ-CP về lương cơ sở (2.340.000đ) và Nghị định 74/2024/NĐ-CP về lương tối thiểu vùng.",
      documents: [
        "Luật số 109/2025/QH15 & Nghị quyết số 110/2025/UBTVQH15 về điều chỉnh giảm trừ gia cảnh",
        "Nghị định 73/2024/NĐ-CP quy định mức lương cơ sở 2.340.000 VNĐ/tháng",
        "Nghị định 74/2024/NĐ-CP quy định mức lương tối thiểu vùng",
        "Luật Bảo hiểm xã hội 2014 & Luật Việc làm 2013",
      ],
    },
    faqs: [
      {
        question: "Lương Gross và Lương Net khác nhau như thế nào?",
        answer:
          "Lương Gross là tổng thu nhập người lao động nhận được trước khi trừ các khoản bảo hiểm bắt buộc (BHXH 8%, BHYT 1.5%, BHTN 1%) và thuế thu nhập cá nhân (nếu có). Lương Net là số tiền thực tế người lao động cầm về tay sau khi đã hoàn tất mọi nghĩa vụ thuế và bảo hiểm.",
      },
      {
        question: "Mức giảm trừ gia cảnh hiện hành là bao nhiêu?",
        answer:
          "Theo Nghị quyết điều chỉnh mức giảm trừ gia cảnh thuế TNCN, mức giảm trừ cho bản thân người nộp thuế là 15.500.000 VNĐ/tháng (186 triệu VNĐ/năm) và mức giảm trừ cho mỗi người phụ thuộc hợp pháp là 6.200.000 VNĐ/tháng (74.4 triệu VNĐ/năm).",
      },
      {
        question: "Mức trần đóng bảo hiểm xã hội và bảo hiểm y tế là bao nhiêu?",
        answer:
          "Mức tiền lương tháng đóng BHXH, BHYT tối đa bằng 20 lần mức lương cơ sở. Với mức lương cơ sở hiện hành là 2.340.000 VNĐ/tháng, mức trần đóng BHXH, BHYT là 46.800.000 VNĐ/tháng.",
      },
      {
        question: "Mức trần đóng bảo hiểm thất nghiệp (BHTN) được tính như thế nào?",
        answer:
          "Mức trần đóng BHTN tối đa bằng 20 lần mức lương tối thiểu vùng của địa bàn doanh nghiệp hoạt động. Ví dụ: Tại Vùng I (lương tối thiểu 4.960.000 VNĐ), mức trần đóng BHTN tối đa là 99.200.000 VNĐ/tháng.",
      },
      {
        question: "Thuật toán tính ngược Net sang Gross có chuẩn xác không?",
        answer:
          "Công cụ của Nacencomm sử dụng thuật toán tìm kiếm nhị phân (Binary Search) đảo ngược chính xác đến từng 1 VNĐ, đảm bảo khi lấy kết quả Gross tính ngược lại Net sẽ cho số tiền trùng khớp 100%.",
      },
    ],
    relatedProducts: [
      {
        name: "CA2 eBHXH (Kê khai Bảo hiểm Xã hội)",
        slug: "ke-khai-bao-hiem-xa-hoi",
        description: "Phần mềm kê khai BHXH điện tử chính thức kết nối cổng BHXH Việt Nam, nộp hồ sơ tăng giảm lao động chỉ trong 3 phút.",
      },
      {
        name: "Hóa đơn điện tử CA2 eInvoice",
        slug: "hoa-don-dien-tu",
        description: "Phát hành hóa đơn điện tử hợp chuẩn Tổng cục Thuế theo Thông tư 78 & Nghị định 123.",
      },
      {
        name: "Chữ ký số Remote Signing CA2",
        slug: "chu-ky-so-remote-signing",
        description: "Ký kết hợp đồng lao động điện tử và quyết định bổ nhiệm trực tiếp trên smartphone.",
      },
    ],
  },
  {
    slug: "lich-ke-khai-thue-bhxh",
    title: "Lịch Kê Khai Thuế & Bảo Hiểm Xã Hội Doanh Nghiệp 2026",
    shortTitle: "Lịch kê khai Thuế & BHXH",
    tagline: "Tra cứu mọi mốc hạn nộp tờ khai thuế GTGT, TNCN, TNDN và BHXH bắt buộc, hỗ trợ tải file .ics vào lịch cá nhân.",
    description:
      "Tổng hợp đầy đủ và chính xác toàn bộ lịch nộp tờ khai thuế theo tháng, theo quý, quyết toán thuế năm và hạn trích nộp bảo hiểm xã hội bắt buộc. Tính năng xuất file .ics giúp tự động đồng bộ vào Google Calendar và Outlook kèm nhắc hẹn trước 1 và 3 ngày.",
    category: "calendar",
    targetAudience: ["Kế toán trưởng", "Kế toán thuế", "Chủ doanh nghiệp", "Giám đốc tài chính"],
    icon: "calendar",
    legalBasis: {
      title: "Quy định thời hạn nộp hồ sơ khai thuế và tiền nộp thuế",
      summary:
        "Căn cứ theo Điều 44 Luật Quản lý thuế số 38/2019/QH14, Nghị định 126/2020/NĐ-CP và Nghị định 91/2022/NĐ-CP quy định chi tiết thời hạn kê khai và tạm nộp thuế theo tháng, quý và quyết toán năm.",
      documents: [
        "Luật Quản lý thuế số 38/2019/QH14 (Điều 44 về thời hạn nộp hồ sơ khai thuế)",
        "Nghị định 126/2020/NĐ-CP quy định chi tiết một số điều của Luật Quản lý thuế",
        "Nghị định 91/2022/NĐ-CP sửa đổi bổ sung Nghị định 126/2020/NĐ-CP (quy định tạm nộp 80% thuế TNDN 4 quý)",
        "Quyết định 595/QĐ-BHXH quy định quản lý thu BHXH, BHYT, BHTN",
      ],
    },
    faqs: [
      {
        question: "Hạn nộp tờ khai thuế theo tháng là ngày nào?",
        answer:
          "Theo Khoản 1 Điều 44 Luật Quản lý thuế 38/2019/QH14, thời hạn nộp hồ sơ khai thuế theo tháng chậm nhất là ngày thứ 20 của tháng tiếp theo tháng phát sinh nghĩa vụ thuế.",
      },
      {
        question: "Hạn nộp tờ khai thuế theo quý rơi vào ngày nào?",
        answer:
          "Thời hạn nộp hồ sơ khai thuế theo quý chậm nhất là ngày cuối cùng của tháng đầu tiên của quý tiếp theo quý phát sinh nghĩa vụ thuế (Cụ thể: Quý 1 là ngày 30/04; Quý 2 là ngày 31/07; Quý 3 là ngày 31/10; Quý 4 là ngày 31/01 năm sau).",
      },
      {
        question: "Thời hạn nộp hồ sơ Quyết toán thuế năm và Báo cáo tài chính là khi nào?",
        answer:
          "Chậm nhất là ngày cuối cùng của tháng thứ 3 kể từ ngày kết thúc năm tài chính (thông thường là ngày 31/03 đối với năm tài chính theo năm dương lịch).",
      },
      {
        question: "Nếu ngày hết hạn nộp thuế trùng vào ngày nghỉ cuối tuần hoặc ngày lễ thì sao?",
        answer:
          "Theo Điều 86 Thông tư 80/2021/TT-BTC, trường hợp ngày cuối cùng của thời hạn trùng với ngày nghỉ cuối tuần hoặc ngày nghỉ lễ theo quy định thì thời hạn được chuyển sang ngày làm việc tiếp theo đầu tiên.",
      },
      {
        question: "File .ics tải về hoạt động như thế nào?",
        answer:
          "File .ics tuân thủ chuẩn iCalendar quốc tế. Bạn chỉ cần mở file trên điện thoại (iPhone/Android) hoặc máy tính (Google Calendar, Microsoft Outlook, Apple Calendar) để tự động thêm 17 sự kiện hạn nộp thuế trong năm kèm chuông nhắc trước 1 ngày.",
      },
    ],
    relatedProducts: [
      {
        name: "USB Token CA2 (Ký nộp thuế)",
        slug: "chu-ky-so-token",
        description: "Thiết bị ký số phần cứng cắm USB tương thích 100% cổng thuế điện tử gdt.gov.vn.",
      },
      {
        name: "CA2 Remote Signing",
        slug: "chu-ky-so-remote-signing",
        description: "Ký nộp hồ sơ thuế và phê duyệt giấy tờ tức thì trên điện thoại khi đi công tác xa.",
      },
      {
        name: "CA2 eBHXH (Kê khai Bảo hiểm)",
        slug: "ke-khai-bao-hiem-xa-hoi",
        description: "Phần mềm nộp hồ sơ bảo hiểm xã hội điện tử đúng hạn, hỗ trợ cảnh báo tự động.",
      },
    ],
  },
  {
    slug: "nhac-gia-han-chu-ky-so",
    title: "Tiện Ích Đăng Ký Tự Động Nhắc Gia Hạn Chữ Ký Số CA2",
    shortTitle: "Nhắc gia hạn Chữ ký số",
    tagline: "Lên lịch nhắc hạn chứng thư số trước 30/15/7 ngày qua Email và SMS, nhận ưu đãi cộng dồn thời hạn.",
    description:
      "Dịch vụ nhắc hạn chữ ký số hoàn toàn miễn phí của Nacencomm. Hệ thống sẽ tự động quét và gửi thông báo nhắc nhở trước 30 ngày, 15 ngày và 7 ngày giúp kế toán chủ động gia hạn, bảo đảm việc xuất hóa đơn và kê khai thuế không bị gián đoạn.",
    category: "cert",
    targetAudience: ["Kế toán viên", "Chủ doanh nghiệp", "Khách hàng CA2", "Người dùng CKS toàn quốc"],
    icon: "bell",
    legalBasis: {
      title: "Quy định về thời hạn hiệu lực của chứng thư chữ ký số công cộng",
      summary:
        "Căn cứ Nghị định 130/2018/NĐ-CP quy định chi tiết thi hành Luật Giao dịch điện tử về chữ ký số và dịch vụ chứng thực chữ ký số. Chữ ký số hết hạn sẽ mất giá trị pháp lý trong việc tạo chữ ký điện tử.",
      documents: [
        "Luật Giao dịch điện tử số 20/2023/QH15",
        "Nghị định 130/2018/NĐ-CP quy định chi tiết về chữ ký số và dịch vụ chứng thực chữ ký số",
        "Thông tư 06/2015/TT-BTTTT quy định danh mục tiêu chuẩn bắt buộc áp dụng cho chữ ký số",
      ],
    },
    faqs: [
      {
        question: "Tại sao cần gia hạn chữ ký số trước khi hết hạn?",
        answer:
          "Khi chứng thư số hết hiệu lực, hệ thống hóa đơn điện tử sẽ không cho phép ký phát hành hóa đơn mới, cổng thuế điện tử sẽ từ chối nhận tờ khai thuế và hải quan. Gia hạn trước giúp công việc liên tục, tránh gián đoạn kinh doanh và rủi ro phạt chậm nộp.",
      },
      {
        question: "Thời gian còn lại trên USB Token cũ có bị mất khi gia hạn không?",
        answer:
          "Không. Tại Nacencomm, chính sách gia hạn chứng thư số CA2 luôn cộng dồn toàn bộ số ngày còn lại của chứng thư số cũ vào chứng thư số mới.",
      },
      {
        question: "Thủ tục gia hạn chữ ký số CA2 có cần đổi USB Token mới không?",
        answer:
          "Nếu USB Token hiện tại của bạn vẫn hoạt động bình thường, kỹ thuật viên Nacencomm sẽ hỗ trợ cập nhật chứng thư số mới trực tiếp qua mạng (UltraViewer/TeamViewer) chỉ trong 10-15 phút mà không cần thay vỏ Token.",
      },
      {
        question: "Tôi có thể đăng ký nhắc hạn cho chữ ký số của nhà cung cấp khác không?",
        answer:
          "Hoàn toàn được. Hệ thống tiếp nhận nhắc hạn cho mọi loại chữ ký số trên thị trường và sẽ gửi kèm bảng so sánh chính sách chuyển đổi sang CA2 với mức chiết khấu hấp dẫn.",
      },
      {
        question: "Dữ liệu đăng ký có bị gửi thư rác không?",
        answer:
          "Nacencomm cam kết tuân thủ nghiêm ngặt Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân. Số điện thoại và email của bạn chỉ được sử dụng cho mục đích nhắc hạn dịch vụ và hỗ trợ kỹ thuật liên quan.",
      },
    ],
    relatedProducts: [
      {
        name: "USB Token CA2 (Gia hạn)",
        slug: "chu-ky-so-token",
        description: "Gia hạn chứng thư số USB Token CA2 cộng dồn thời hạn, thủ tục trực tuyến 15 phút.",
      },
      {
        name: "Chuyển sang CA2 Remote Signing",
        slug: "chu-ky-so-remote-signing",
        description: "Nâng cấp từ USB Token lên chữ ký số không cần phần cứng, ký mọi nơi trên di động.",
      },
      {
        name: "Chứng chỉ SSL / TLS CA2",
        slug: "ssl",
        description: "Bảo vệ tên miền website doanh nghiệp với chứng chỉ số SSL mã hóa 256-bit chuẩn quốc tế.",
      },
    ],
  },
  {
    slug: "goi-y-giai-phap",
    title: "Trắc Nghiệm Khảo Sát & Gợi Ý Giải Pháp Chữ Ký Số Phù Hợp",
    shortTitle: "Gợi ý giải pháp chữ ký số",
    tagline: "4 câu hỏi trắc nghiệm trong 1 phút giúp tìm ra giải pháp chữ ký số tối ưu nhất cho quy mô doanh nghiệp.",
    description:
      "Khảo sát thông minh dựa trên quy mô nhân sự, nhu cầu ký di động, khối lượng tài liệu và mức độ tích hợp phần mềm để gợi ý chính xác bạn nên chọn USB Token, Remote Signing hay thiết bị phần cứng HSM Server.",
    category: "advisor",
    targetAudience: ["Chủ doanh nghiệp mới thành lập", "Giám đốc CNTT (CIO/CTO)", "Kế toán trưởng", "Trưởng phòng Mua hàng"],
    icon: "sparkles",
    legalBasis: {
      title: "Tiêu chuẩn phân loại dịch vụ chữ ký số theo quy định",
      summary:
        "Dựa trên các quy chuẩn kỹ thuật quốc gia về dịch vụ chứng thực chữ ký số công cộng theo Luật Giao dịch điện tử 2023 và các thông tư hướng dẫn của Bộ Thông tin & Truyền thông.",
      documents: [
        "Luật Giao dịch điện tử số 20/2023/QH15",
        "Thông tư 31/2020/TT-BTTTT về quy chế chứng thực chữ ký số theo mô hình ký số từ xa",
        "Tiêu chuẩn bảo mật phần cứng FIPS 140-2 Level 3 và Tiêu chí chung Common Criteria EAL4+",
      ],
    },
    faqs: [
      {
        question: "Doanh nghiệp mới thành lập nên chọn loại chữ ký số nào?",
        answer:
          "Doanh nghiệp mới thành lập với quy mô nhỏ (1-10 nhân sự) nên bắt đầu với USB Token CA2 (tiết kiệm chi phí, cài đặt dễ dàng, đáp ứng 100% nhu cầu nộp thuế và phát hành hóa đơn ban đầu) hoặc CA2 Remote Signing nếu giám đốc thường xuyên đi công tác.",
      },
      {
        question: "Khi nào doanh nghiệp cần nâng cấp lên thiết bị HSM Server?",
        answer:
          "Doanh nghiệp nên sử dụng CA2 HSM khi: (1) Phát hành từ 1.000 đến hàng chục nghìn hóa đơn/ngày; (2) Cần ký tự động từ phần mềm máy chủ ERP/Core không cần người ngồi bấm mã PIN; (3) Nhiều chi nhánh/phòng ban cùng ký đồng thời.",
      },
      {
        question: "Chữ ký số Remote Signing có giá trị pháp lý ngang USB Token không?",
        answer:
          "Hoàn toàn tương đương. Cả hai giải pháp đều được Bộ TT&TT cấp phép và có giá trị pháp lý như nhau theo Luật Giao dịch điện tử, đáp ứng đầy đủ tiêu chuẩn xác thực hai yếu tố.",
      },
      {
        question: "Một công ty có thể dùng song song cả USB Token và Remote Signing được không?",
        answer:
          "Được. Mô hình phổ biến hiện nay là phòng Kế toán dùng USB Token để nộp thuế/hóa đơn trên máy tính văn phòng, trong khi Ban Giám đốc dùng Remote Signing trên điện thoại để ký duyệt hợp đồng và chứng từ mọi lúc mọi nơi.",
      },
    ],
    relatedProducts: [
      {
        name: "USB Token CA2",
        slug: "chu-ky-so-token",
        description: "Khóa phần cứng PKI tiêu chuẩn cho kế toán doanh nghiệp vừa và nhỏ.",
      },
      {
        name: "CA2 Remote Signing",
        slug: "chu-ky-so-remote-signing",
        description: "Chữ ký số từ xa thế hệ mới trên smartphone không cần cắm USB.",
      },
      {
        name: "CA2 HSM Server",
        slug: "chu-ky-so-hsm",
        description: "Thiết bị ký số tập trung tốc độ cao cho doanh nghiệp lớn và ký tự động hàng loạt.",
      },
    ],
  },
  {
    slug: "tra-cuu-nhanh",
    title: "Cổng Dẫn Nhanh Tra Cứu Thông Tin Thuế, Doanh Nghiệp & BHXH",
    shortTitle: "Tra cứu nhanh",
    tagline: "Tổng hợp các cổng dịch vụ công chính thống từ Tổng cục Thuế, ĐKKD, BHXH Việt Nam và NEAC.",
    description:
      "Danh mục liên kết trực tiếp đến các cổng tra cứu uy tín của Nhà nước: Tra cứu mã số thuế người nộp thuế, thông tin đăng ký doanh nghiệp, tra cứu hóa đơn điện tử hợp pháp và kiểm tra chữ ký số trực tuyến.",
    category: "lookup",
    targetAudience: ["Kế toán", "Pháp chế", "Nhân sự", "Mọi doanh nghiệp"],
    icon: "search",
    legalBasis: {
      title: "Hệ thống cơ sở dữ liệu quốc gia chính thức",
      summary:
        "Các đường dẫn kết nối trực tiếp đến cổng thông tin điện tử của cơ quan quản lý nhà nước thuộc Bộ Tài chính, Bộ Kế hoạch & Đầu tư, Bộ Thông tin & Truyền thông và BHXH Việt Nam.",
      documents: [
        "Cổng thông tin điện tử Tổng cục Thuế (gdt.gov.vn)",
        "Cổng Thông tin Quốc gia về Đăng ký Doanh nghiệp (dangkykinhdoanh.gov.vn)",
        "Cổng Thông tin Điện tử Bảo hiểm Xã hội Việt Nam (baohiemxahoi.gov.vn)",
        "Trung tâm Chứng thực điện tử Quốc gia NEAC (neac.gov.vn)",
      ],
    },
    faqs: [
      {
        question: "Làm thế nào để kiểm tra một doanh nghiệp có đang hoạt động hay tạm ngừng?",
        answer:
          "Bạn truy cập Cổng Đăng ký Doanh nghiệp (dangkykinhdoanh.gov.vn) hoặc Cổng tra cứu người nộp thuế (tracuunnt.gdt.gov.vn), nhập Mã số thuế để xem trạng thái 'Đang hoạt động', 'Tạm ngừng kinh doanh' hoặc 'Đã giải thể/Đóng mã số thuế'.",
      },
      {
        question: "Làm sao biết hóa đơn điện tử nhận được là thật hay giả?",
        answer:
          "Bạn truy cập Cổng hoadondientu.gdt.gov.vn của Tổng cục Thuế, nhập đầy đủ MST người bán, loại hóa đơn, ký hiệu và số hóa đơn. Hệ thống sẽ trả về trạng thái hóa đơn có tồn tại và hợp lệ trên cơ sở dữ liệu của cơ quan thuế hay không.",
      },
      {
        question: "Làm cách nào kiểm tra tính toàn vẹn của chữ ký số trên file PDF?",
        answer:
          "Bạn có thể mở file PDF bằng Adobe Acrobat Reader (xem dấu tích xanh 'Signed and all signatures are valid') hoặc tải file lên cổng dịch vụ tin cậy NEAC (neac.gov.vn) để kiểm tra chứng thư số có bị thu hồi hay giả mạo không.",
      },
      {
        question: "Kiểm tra thời hạn chữ ký số CA2 ở đâu?",
        answer:
          "Bạn có thể cắm USB Token và mở phần mềm CA2 Token Manager trên máy tính, hoặc liên hệ trực tiếp Tổng đài 1900 54 54 07 đọc Mã số thuế để tổng đài viên kiểm tra tức thì.",
      },
    ],
    relatedProducts: [
      {
        name: "Hóa đơn điện tử CA2 eInvoice",
        slug: "hoa-don-dien-tu",
        description: "Giải pháp hóa đơn điện tử an toàn kết nối thẳng Tổng cục Thuế.",
      },
      {
        name: "Dịch vụ Dấu thời gian CA2 TSA",
        slug: "tsa",
        description: "Gắn tem thời gian chuẩn quốc gia chống chối bỏ thời điểm ký số.",
      },
      {
        name: "Hợp đồng lao động điện tử",
        slug: "hop-dong-lao-dong-dien-tu",
        description: "Ký kết và lưu trữ hợp đồng lao động không cần in giấy theo Bộ luật Lao động.",
      },
    ],
  },
  {
    slug: "tinh-thue-ho-kinh-doanh",
    title: "Công Cụ Tính Thuế Hộ Kinh Doanh Theo Doanh Thu (Sắp Ra Mắt)",
    shortTitle: "Thuế Hộ kinh doanh (Sắp ra mắt)",
    tagline: "Tính thuế GTGT & TNCN theo tỷ lệ % doanh thu ngành nghề, cập nhật cải cách chính sách thuế 2026.",
    description:
      "Dự án công cụ tính toán số thuế phải nộp đối với hộ kinh doanh và cá nhân kinh doanh theo tỷ lệ doanh thu 4 nhóm ngành nghề. Đang được hoàn thiện theo dự thảo sửa đổi Luật Thuế GTGT và chính sách hóa đơn khởi tạo từ máy tính tiền.",
    badge: "Sắp ra mắt 2026",
    category: "tax",
    targetAudience: ["Hộ kinh doanh cá thể", "Cá nhân kinh doanh", "Kế toán dịch vụ", "Chủ cửa hàng bán lẻ"],
    icon: "clock",
    legalBasis: {
      title: "Chính sách quản lý thuế đối với Hộ kinh doanh và Cá nhân kinh doanh",
      summary:
        "Căn cứ Thông tư 40/2021/TT-BTC hướng dẫn thuế GTGT, thuế TNCN và quản lý thuế đối với hộ kinh doanh, cá nhân kinh doanh, cùng các đề xuất cải cách chính sách thuế doanh thu của Bộ Tài chính.",
      documents: [
        "Thông tư 40/2021/TT-BTC ngày 01/06/2021 của Bộ Tài chính",
        "Nghị định 123/2020/NĐ-CP về hóa đơn điện tử khởi tạo từ máy tính tiền",
        "Dự thảo Luật Thuế Giá trị gia tăng (sửa đổi) dự kiến áp dụng năm 2026",
      ],
    },
    faqs: [
      {
        question: "Ngưỡng doanh thu nào hộ kinh doanh bắt đầu phải nộp thuế?",
        answer:
          "Theo Thông tư 40/2021/TT-BTC hiện hành, hộ kinh doanh, cá nhân kinh doanh có doanh thu từ hoạt động sản xuất, kinh doanh trong năm dương lịch từ 100 triệu đồng trở xuống thì không phải nộp thuế GTGT và thuế TNCN. Doanh thu trên 100 triệu đồng/năm sẽ phải nộp thuế trên toàn bộ doanh thu.",
      },
      {
        question: "Tỷ lệ tính thuế theo ngành nghề quy định như thế nào?",
        answer:
          "Theo Phụ lục I Thông tư 40/2021/TT-BTC: (1) Phân phối hàng hóa: GTGT 1%, TNCN 0.5% (Tổng 1.5%); (2) Dịch vụ, xây dựng không bao thầu: GTGT 5%, TNCN 2% (Tổng 7%); (3) Sản xuất, vận tải, xây dựng có bao thầu: GTGT 3%, TNCN 1.5% (Tổng 4.5%); (4) Hoạt động khác: GTGT 2%, TNCN 1% (Tổng 3%).",
      },
      {
        question: "Khi nào công cụ tính thuế hộ kinh doanh chính thức ra mắt?",
        answer:
          "Công cụ tương tác đang được Nacencomm hoàn thiện và sẽ kích hoạt ngay khi Quốc hội và Bộ Tài chính ban hành văn bản chính thức về sửa đổi Luật Thuế GTGT và ngưỡng doanh thu mới.",
      },
      {
        question: "Hộ kinh doanh có bắt buộc dùng hóa đơn điện tử máy tính tiền không?",
        answer:
          "Theo lộ trình của Tổng cục Thuế, các hộ kinh doanh thuộc nhóm bán lẻ hàng hóa, dịch vụ ăn uống, khách sạn, nhà hàng, thuốc tây, dịch vụ vui chơi giải trí có cung cấp hàng hóa trực tiếp đến người tiêu dùng đang được triển khai bắt buộc áp dụng hóa đơn điện tử khởi tạo từ máy tính tiền kết nối dữ liệu với cơ quan thuế.",
      },
    ],
    relatedProducts: [
      {
        name: "TPPOS (Phần mềm Bán hàng & Hóa đơn)",
        slug: "tppos",
        description: "Giải pháp trọn gói bán hàng, in bill và phát hành hóa đơn điện tử từ máy tính tiền cho hộ kinh doanh.",
      },
      {
        name: "Chữ ký số USB Token CA2",
        slug: "chu-ky-so-token",
        description: "Ký số hóa đơn điện tử và nộp tờ khai thuế khoán hộ kinh doanh đơn giản, tiết kiệm.",
      },
      {
        name: "CA2 Remote Signing",
        slug: "chu-ky-so-remote-signing",
        description: "Ký phát hành hóa đơn mọi lúc mọi nơi từ smartphone không cần trang bị máy tính.",
      },
    ],
  },
];
