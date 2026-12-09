# Báo cáo Kiểm tra Khẳng định (Claims) & Font Monospace Tiếng Việt

> **Chế độ hiện tại:** Chỉ cảnh báo (exit 0, chưa gắn vào verify, Husky hay CI). Sau khi chủ dự án duyệt danh sách bên dưới và xác minh với pháp chế/kinh doanh, sẽ sửa hoặc thêm vào danh sách cho phép rồi bật --strict.

## 1. Kết quả check:claims (106 vị trí được gắn cờ)

| Nhóm khẳng định | Số lượng | Các vị trí (file:dòng) |
|---|:---:|---|
| `eIDAS` | 32 | `app/introduce/page.tsx:67`, `app/layout.tsx:34`, `app/layout.tsx:54`, `app/metadata.ts:6`, `app/metadata.ts:13`, `app/policy/page.tsx:64`, `app/solution/page.tsx:12`, `components/home/ComparisonSection.tsx:40`, `components/home/FaqSection.tsx:23`, `components/home/HeroCarousel.tsx:304`, `components/home/PublicPricing.tsx:47`, `components/home/SigningMomentDemo.tsx:177`, `components/home/SigningMomentSection.tsx:196`, `components/home/SolutionGroups.tsx:101`, `components/home/TrustBadges.tsx:48`, `components/home/TrustBadges.tsx:50`, `components/home/TrustBanner.tsx:75`, `components/layout/Footer.tsx:214`, `components/studio/StudioApp.tsx:1042`, `data/mock/awards.json:25`, `data/mock/awards.json:26`, `data/mock/homepage.json:5`, `data/mock/homepage.json:14`, `data/mock/homepage.json:56`, `data/mock/homepage.json:128`, `data/mock/products.json:8`, `data/mock/products.json:12`, `data/mock/products.json:37`, `data/mock/products.json:98`, `data/mock/products.json:99`, `data/mock/solutions.json:35`, `data/mock/studio-banners.json:15` |
| `FIPS` | 25 | `components/home/ComparisonSection.tsx:42`, `components/home/HeroCarousel.tsx:396`, `components/home/PublicPricing.tsx:64`, `components/home/SolutionGroups.tsx:117`, `components/home/SolutionGroups.tsx:121`, `components/home/SolutionGroups.tsx:134`, `components/studio/StudioApp.tsx:1055`, `components/tools/SolutionAdvisor.tsx:163`, `data/mock/homepage.json:97`, `data/mock/homepage.json:158`, `data/mock/homepage.json:233`, `data/mock/products.json:39`, `data/mock/products.json:110`, `data/mock/products.json:114`, `data/mock/products.json:140`, `data/mock/products.json:200`, `data/mock/products.json:211`, `data/mock/products.json:215`, `data/mock/products.json:226`, `data/mock/products.json:236`, `data/mock/products.json:251`, `data/mock/products.json:265`, `data/mock/products.json:266`, `data/mock/solutions.json:25`, `data/mock/solutions.json:35` |
| `SCAL2` | 19 | `app/introduce/page.tsx:67`, `app/policy/page.tsx:64`, `components/home/ComparisonSection.tsx:40`, `components/home/HeroCarousel.tsx:304`, `components/home/PublicPricing.tsx:47`, `components/home/SigningMomentSection.tsx:196`, `components/home/SolutionGroups.tsx:101`, `components/home/TrustBadges.tsx:51`, `components/studio/StudioApp.tsx:1042`, `data/mock/awards.json:25`, `data/mock/awards.json:26`, `data/mock/awards.json:31`, `data/mock/homepage.json:57`, `data/mock/homepage.json:128`, `data/mock/products.json:8`, `data/mock/products.json:12`, `data/mock/products.json:98`, `data/mock/products.json:99`, `data/mock/studio-banners.json:15` |
| `hàng nghìn` | 8 | `components/home/ComparisonSection.tsx:30`, `components/home/SolutionGroups.tsx:133`, `components/tools/SolutionAdvisor.tsx:70`, `data/mock/homepage.json:96`, `data/mock/homepage.json:157`, `data/mock/products.json:211`, `data/mock/products.json:225`, `data/mock/solutions.json:34` |
| `tuyệt đối` | 8 | `components/home/FaqSection.tsx:47`, `components/home/HeroCarousel.tsx:42`, `components/home/SigningMomentSection.tsx:144`, `components/home/SolutionGroups.tsx:47`, `components/support/CertificateLookup.tsx:59`, `components/tools/QuickLookupHub.tsx:99`, `components/tools/UtilityDirectory.tsx:162`, `data/mock/products.json:124` |
| `hàng triệu` | 7 | `components/home/CustomerStats.tsx:63`, `components/home/PublicPricing.tsx:62`, `components/home/SolutionGroups.tsx:111`, `components/studio/StudioApp.tsx:1054`, `components/tools/HouseholdBusinessTax.tsx:62`, `data/mock/homepage.json:93`, `data/mock/solutions.json:26` |
| `ISO 27001` | 5 | `components/home/TrustBadges.tsx:41`, `components/home/TrustBanner.tsx:48`, `components/home/TrustBanner.tsx:52`, `data/mock/awards.json:3`, `data/mock/homepage.json:14` |
| `tức thời` | 2 | `components/home/ComparisonSection.tsx:28`, `data/mock/homepage.json:127` |

### Chi tiết dòng gắn cờ (check:claims)

```text
🔍 Đang quét toàn bộ chuỗi hiển thị và mock data với danh sách cấm claims...
❌ [VIOLATION] [eIDAS] tại app/introduce/page.tsx:67
   => Hiện nay, hệ thống chứng thực CA2 đáp ứng đầy đủ hành lang pháp lý của Nghị định 130/2018/NĐ-CP, Thông tư 16/2019/TT-BTT
❌ [VIOLATION] [SCAL2] tại app/introduce/page.tsx:67
   => Hiện nay, hệ thống chứng thực CA2 đáp ứng đầy đủ hành lang pháp lý của Nghị định 130/2018/NĐ-CP, Thông tư 16/2019/TT-BTT
❌ [VIOLATION] [eIDAS] tại app/layout.tsx:34
   => "Nacencomm CA2 cung cấp giải pháp chữ ký số từ xa (Remote Signing), USB Token, HSM, hóa đơn điện tử và xác thực số đạt c
❌ [VIOLATION] [eIDAS] tại app/layout.tsx:54
   => "Chữ ký số hợp pháp, an toàn và toàn diện cho mọi giao dịch doanh nghiệp Việt Nam. Đạt chuẩn eIDAS và Bộ TT&TT cấp phép.
❌ [VIOLATION] [eIDAS] tại app/metadata.ts:6
   => "Nhà cung cấp dịch vụ chứng thực chữ ký số công cộng CA2 theo Giấy phép 414/GP-BTTTT. Ký số từ xa chuẩn eIDAS, USB Token
❌ [VIOLATION] [eIDAS] tại app/metadata.ts:13
   => "Chữ ký số hợp pháp, an toàn và toàn diện cho mọi giao dịch doanh nghiệp Việt Nam. Đạt chuẩn Châu Âu eIDAS và Bộ TT&TT c
❌ [VIOLATION] [eIDAS] tại app/policy/page.tsx:64
   => description: "Quy chuẩn quản lý khóa ký tập trung trên hạ tầng HSM đám mây, tuân thủ Thông tư 16/2019/TT-BTTTT và tiêu c
❌ [VIOLATION] [SCAL2] tại app/policy/page.tsx:64
   => description: "Quy chuẩn quản lý khóa ký tập trung trên hạ tầng HSM đám mây, tuân thủ Thông tư 16/2019/TT-BTTTT và tiêu c
❌ [VIOLATION] [eIDAS] tại app/solution/page.tsx:12
   => "Hệ sinh thái giải pháp chữ ký số và xác thực điện tử toàn diện cho doanh nghiệp SME, tập đoàn, ngân hàng và hộ kinh doa
❌ [VIOLATION] [tức thời] tại components/home/ComparisonSection.tsx:28
   => remote: "Phê duyệt tức thời mọi lúc trên di động",
❌ [VIOLATION] [hàng nghìn] tại components/home/ComparisonSection.tsx:30
   => hsm: "Hàng nghìn đến hàng vạn chứng từ/giây (Tự động)",
❌ [VIOLATION] [eIDAS] tại components/home/ComparisonSection.tsx:40
   => remote: "Chuẩn eIDAS SCAL2 + Sinh trắc học Face ID",
❌ [VIOLATION] [SCAL2] tại components/home/ComparisonSection.tsx:40
   => remote: "Chuẩn eIDAS SCAL2 + Sinh trắc học Face ID",
❌ [VIOLATION] [FIPS] tại components/home/ComparisonSection.tsx:42
   => hsm: "Mô-đun phần cứng FIPS 140-2 Level 3 cao nhất",
❌ [VIOLATION] [hàng triệu] tại components/home/CustomerStats.tsx:63
   => Hơn hai thập kỷ bảo vệ tính toàn vẹn và giá trị pháp lý cho hàng triệu giao dịch điện tử của doanh nghiệp Việt Nam.
❌ [VIOLATION] [eIDAS] tại components/home/FaqSection.tsx:23
   => "USB Token là thiết bị phần cứng vật lý cần cắm trực tiếp vào máy tính để kích hoạt ký số, phù hợp nhất cho kế toán viên
❌ [VIOLATION] [tuyệt đối] tại components/home/FaqSection.tsx:47
   => "Dấu thời gian (Time-Stamping Authority - TSA) là dịch vụ gắn mốc thời gian độc lập, chính xác tuyệt đối được ký số bởi 
❌ [VIOLATION] [tuyệt đối] tại components/home/HeroCarousel.tsx:42
   => headlineAccent: "an toàn tuyệt đối",
❌ [VIOLATION] [eIDAS] tại components/home/HeroCarousel.tsx:304
   => Chuẩn eIDAS SCAL2
❌ [VIOLATION] [SCAL2] tại components/home/HeroCarousel.tsx:304
   => Chuẩn eIDAS SCAL2
❌ [VIOLATION] [FIPS] tại components/home/HeroCarousel.tsx:396
   => FIPS 140-2 Level 3
❌ [VIOLATION] [eIDAS] tại components/home/PublicPricing.tsx:47
   => "Xác thực Face ID / PIN chuẩn eIDAS SCAL2",
❌ [VIOLATION] [SCAL2] tại components/home/PublicPricing.tsx:47
   => "Xác thực Face ID / PIN chuẩn eIDAS SCAL2",
❌ [VIOLATION] [hàng triệu] tại components/home/PublicPricing.tsx:62
   => description: "Hạ tầng ký số tập trung tốc độ cao phục vụ phát hành hàng triệu hóa đơn và giao dịch tự động.",
❌ [VIOLATION] [FIPS] tại components/home/PublicPricing.tsx:64
   => "Thiết bị phần cứng chuyên dụng FIPS 140-2 Level 3",
❌ [VIOLATION] [eIDAS] tại components/home/SigningMomentDemo.tsx:177
   => Hai bên đồng thuận ký số văn bản thông qua giải pháp Remote Signing theo tiêu chuẩn eIDAS và Luật Giao dịch điện tử.
❌ [VIOLATION] [tuyệt đối] tại components/home/SigningMomentSection.tsx:144
   => Trải nghiệm 4 bước ký số từ xa an toàn tuyệt đối với xác thực sinh trắc học Face ID & mã PIN cá nhân (tự động chuyển sau
❌ [VIOLATION] [eIDAS] tại components/home/SigningMomentSection.tsx:196
   => eIDAS SCAL2
❌ [VIOLATION] [SCAL2] tại components/home/SigningMomentSection.tsx:196
   => eIDAS SCAL2
❌ [VIOLATION] [tuyệt đối] tại components/home/SolutionGroups.tsx:47
   => "Tối ưu hóa công việc hàng ngày của phòng kế toán với thiết bị USB Token phần cứng PKI và hóa đơn điện tử chuẩn Thông tư
❌ [VIOLATION] [eIDAS] tại components/home/SolutionGroups.tsx:101
   => "Xác thực sinh trắc học Face ID / Vân tay chuẩn tin cậy eIDAS SCAL2",
❌ [VIOLATION] [SCAL2] tại components/home/SolutionGroups.tsx:101
   => "Xác thực sinh trắc học Face ID / Vân tay chuẩn tin cậy eIDAS SCAL2",
❌ [VIOLATION] [hàng triệu] tại components/home/SolutionGroups.tsx:111
   => title: "Ký số tự động hàng triệu giao dịch với máy chủ HSM",
❌ [VIOLATION] [FIPS] tại components/home/SolutionGroups.tsx:117
   => floatingBadge: "Chuẩn FIPS 140-2 L3",
❌ [VIOLATION] [FIPS] tại components/home/SolutionGroups.tsx:121
   => type: "Phần cứng an ninh FIPS 140-2",
❌ [VIOLATION] [hàng nghìn] tại components/home/SolutionGroups.tsx:133
   => "Công suất xử lý hàng nghìn chứng từ/giây qua RESTful API tốc độ cao",
❌ [VIOLATION] [FIPS] tại components/home/SolutionGroups.tsx:134
   => "Mô-đun bảo mật phần cứng chuyên dụng đạt chứng chỉ quốc tế FIPS 140-2",
❌ [VIOLATION] [ISO 27001] tại components/home/TrustBadges.tsx:41
   => id: "iso-27001",
❌ [VIOLATION] [eIDAS] tại components/home/TrustBadges.tsx:48
   => id: "etsi-eidas",
❌ [VIOLATION] [eIDAS] tại components/home/TrustBadges.tsx:50
   => code: "ETSI EN 319 & eIDAS",
❌ [VIOLATION] [SCAL2] tại components/home/TrustBadges.tsx:51
   => desc: "Quy chuẩn kỹ thuật tương thích chữ ký số từ xa (Remote Signing) mức bảo vệ khóa SCAL2.",
❌ [VIOLATION] [ISO 27001] tại components/home/TrustBanner.tsx:48
   => <div className="flex items-center gap-1.5 grayscale hover:grayscale-0 transition-all opacity-85 hover:opacity-100" title
❌ [VIOLATION] [ISO 27001] tại components/home/TrustBanner.tsx:52
   => alt="Chứng nhận ISO 27001"
❌ [VIOLATION] [eIDAS] tại components/home/TrustBanner.tsx:75
   => <div className="flex items-center gap-1.5 grayscale hover:grayscale-0 transition-all opacity-85 hover:opacity-100" title
❌ [VIOLATION] [eIDAS] tại components/layout/Footer.tsx:214
   => Tuân thủ Nghị định 130/2018/NĐ-CP, Thông tư 16/2019/TT-BTTTT và tiêu chuẩn an toàn EU eIDAS.
❌ [VIOLATION] [eIDAS] tại components/studio/StudioApp.tsx:1042
   => <div>• Chuẩn eIDAS SCAL2 và Thông tư 16/2019/TT-BTTTT</div>
❌ [VIOLATION] [SCAL2] tại components/studio/StudioApp.tsx:1042
   => <div>• Chuẩn eIDAS SCAL2 và Thông tư 16/2019/TT-BTTTT</div>
❌ [VIOLATION] [hàng triệu] tại components/studio/StudioApp.tsx:1054
   => <div>• Tốc độ ký hàng triệu giao dịch / ngày</div>
❌ [VIOLATION] [FIPS] tại components/studio/StudioApp.tsx:1055
   => <div>• Chuẩn bảo mật phần cứng FIPS 140-2 Level 3</div>
❌ [VIOLATION] [tuyệt đối] tại components/support/CertificateLookup.tsx:59
   => Khung tra cứu dưới đây là nguyên mẫu giao diện người dùng (UI Prototype). Hệ thống chỉ hiển thị dữ liệu giả định và <str
❌ [VIOLATION] [hàng triệu] tại components/tools/HouseholdBusinessTax.tsx:62
   => Nhằm thích ứng với lộ trình chuyển đổi số toàn diện và các cải cách chính sách thuế áp dụng cho hàng triệu hộ kinh doanh
❌ [VIOLATION] [tuyệt đối] tại components/tools/QuickLookupHub.tsx:99
   => Nacencomm tổng hợp các liên kết chính thức từ Tổng cục Thuế, Bộ Kế hoạch & Đầu tư, Bảo hiểm Xã hội Việt Nam và Trung tâm
❌ [VIOLATION] [hàng nghìn] tại components/tools/SolutionAdvisor.tsx:70
   => description: "Hệ thống tự động phát hành và ký số hàng nghìn hóa đơn mỗi ngày",
❌ [VIOLATION] [FIPS] tại components/tools/SolutionAdvisor.tsx:163
   => "Đạt chuẩn bảo mật phần cứng FIPS 140-2 Level 3 / CC EAL4+",
❌ [VIOLATION] [tuyệt đối] tại components/tools/UtilityDirectory.tsx:162
   => Mọi công cụ tính lương, mô phỏng thuế và lịch kê khai đều chạy trực tiếp trên trình duyệt web của bạn. Hệ thống máy chủ 
❌ [VIOLATION] [ISO 27001] tại data/mock/awards.json:3
   => "id": "award-iso-27001",
❌ [VIOLATION] [eIDAS] tại data/mock/awards.json:25
   => "id": "award-eidas-scal2",
❌ [VIOLATION] [SCAL2] tại data/mock/awards.json:25
   => "id": "award-eidas-scal2",
❌ [VIOLATION] [eIDAS] tại data/mock/awards.json:26
   => "title": "Chứng nhận Tiêu chuẩn Châu Âu eIDAS SCAL2",
❌ [VIOLATION] [SCAL2] tại data/mock/awards.json:26
   => "title": "Chứng nhận Tiêu chuẩn Châu Âu eIDAS SCAL2",
❌ [VIOLATION] [SCAL2] tại data/mock/awards.json:31
   => "sourceNote": "Đạt mức Sole Control Assurance Level 2 (SCAL2) cho dịch vụ ký số từ xa",
❌ [VIOLATION] [eIDAS] tại data/mock/homepage.json:5
   => "description": "Nền tảng ký số từ xa (Remote Signing), USB Token và HSM đạt chuẩn Nghị định 130/2018/NĐ-CP và tiêu chuẩn
❌ [VIOLATION] [eIDAS] tại data/mock/homepage.json:14
   => "trustMicro": "Giấy phép Bộ TT&TT số 414/GP-BTTTT • Chuẩn eIDAS & ISO 27001 • Hỗ trợ 24/7",
❌ [VIOLATION] [ISO 27001] tại data/mock/homepage.json:14
   => "trustMicro": "Giấy phép Bộ TT&TT số 414/GP-BTTTT • Chuẩn eIDAS & ISO 27001 • Hỗ trợ 24/7",
❌ [VIOLATION] [eIDAS] tại data/mock/homepage.json:56
   => "standard": "eIDAS / EU Trust Mark",
❌ [VIOLATION] [SCAL2] tại data/mock/homepage.json:57
   => "detail": "Tương thích mô hình bảo vệ khóa ký số từ xa mức độ cao SCAL2",
❌ [VIOLATION] [hàng triệu] tại data/mock/homepage.json:93
   => "desc": "Hệ thống ký số tốc độ cao tập trung dành cho doanh nghiệp lớn, ngân hàng và viễn thông xử lý hàng triệu hóa đơn
❌ [VIOLATION] [hàng nghìn] tại data/mock/homepage.json:96
   => "Tốc độ ký hàng nghìn lượt/giây với độ trễ thấp",
❌ [VIOLATION] [FIPS] tại data/mock/homepage.json:97
   => "Chứng nhận phần cứng an toàn tiêu chuẩn FIPS 140-2",
❌ [VIOLATION] [tức thời] tại data/mock/homepage.json:127
   => "speed": "Phê duyệt tức thời mọi lúc, mọi nơi",
❌ [VIOLATION] [eIDAS] tại data/mock/homepage.json:128
   => "security": "Chuẩn eIDAS SCAL2 + Sinh trắc học thiết bị",
❌ [VIOLATION] [SCAL2] tại data/mock/homepage.json:128
   => "security": "Chuẩn eIDAS SCAL2 + Sinh trắc học thiết bị",
❌ [VIOLATION] [hàng nghìn] tại data/mock/homepage.json:157
   => "speed": "Hàng nghìn chứng từ/giây (Tự động hóa)",
❌ [VIOLATION] [FIPS] tại data/mock/homepage.json:158
   => "security": "Tiêu chuẩn bảo mật phần cứng FIPS 140-2",
❌ [VIOLATION] [FIPS] tại data/mock/homepage.json:233
   => "quote": "Tích hợp HSM Server vào hệ thống ERP giúp xử lý xuất hóa đơn và ký sao kê tự động với tốc độ cao, đáp ứng nghi
❌ [VIOLATION] [eIDAS] tại data/mock/products.json:8
   => "description": "Giải pháp chữ ký số thế hệ mới cho phép cá nhân và tổ chức thực hiện ký số điện tử trên thiết bị di động
❌ [VIOLATION] [SCAL2] tại data/mock/products.json:8
   => "description": "Giải pháp chữ ký số thế hệ mới cho phép cá nhân và tổ chức thực hiện ký số điện tử trên thiết bị di động
❌ [VIOLATION] [eIDAS] tại data/mock/products.json:12
   => "badge": "Tiêu chuẩn eIDAS SCAL2",
❌ [VIOLATION] [SCAL2] tại data/mock/products.json:12
   => "badge": "Tiêu chuẩn eIDAS SCAL2",
❌ [VIOLATION] [eIDAS] tại data/mock/products.json:37
   => "EU Regulation 910/2014 (eIDAS)"
❌ [VIOLATION] [FIPS] tại data/mock/products.json:39
   => "hardwareSecurity": "Cloud HSM chuyên dụng đạt chuẩn FIPS 140-2 Level 3"
❌ [VIOLATION] [eIDAS] tại data/mock/products.json:98
   => "metaTitle": "Chữ ký số từ xa CA2 Remote Signing — Ký số di động chuẩn eIDAS SCAL2",
❌ [VIOLATION] [SCAL2] tại data/mock/products.json:98
   => "metaTitle": "Chữ ký số từ xa CA2 Remote Signing — Ký số di động chuẩn eIDAS SCAL2",
❌ [VIOLATION] [eIDAS] tại data/mock/products.json:99
   => "metaDescription": "Giải pháp chữ ký số từ xa CA2 Remote Signing không cần USB Token, ký số mọi lúc mọi nơi trên điện th
❌ [VIOLATION] [SCAL2] tại data/mock/products.json:99
   => "metaDescription": "Giải pháp chữ ký số từ xa CA2 Remote Signing không cần USB Token, ký số mọi lúc mọi nơi trên điện th
❌ [VIOLATION] [FIPS] tại data/mock/products.json:110
   => "description": "Dòng chữ ký số truyền thống phổ biến và ổn định nhất, được lưu trữ trong thiết bị USB phần cứng đạt chuẩ
❌ [VIOLATION] [FIPS] tại data/mock/products.json:114
   => "badge": "Chuẩn FIPS 140-2 Level 3",
❌ [VIOLATION] [tuyệt đối] tại data/mock/products.json:124
   => "Khóa bí mật được tạo và lưu trữ tuyệt đối an toàn trong chip bảo mật phần cứng",
❌ [VIOLATION] [FIPS] tại data/mock/products.json:140
   => "hardwareSecurity": "FIPS 140-2 Level 2 / Level 3 Hardware Security"
❌ [VIOLATION] [FIPS] tại data/mock/products.json:200
   => "metaDescription": "Chữ ký số USB Token CA2 đạt chuẩn FIPS 140-2 Level 3, tương thích 100% Cổng Thuế điện tử, Hải quan, 
❌ [VIOLATION] [FIPS] tại data/mock/products.json:211
   => "description": "Giải pháp ký số chuyên dụng cho các tổ chức, doanh nghiệp có nhu cầu ký tự động số lượng lớn văn bản, ch
❌ [VIOLATION] [hàng nghìn] tại data/mock/products.json:211
   => "description": "Giải pháp ký số chuyên dụng cho các tổ chức, doanh nghiệp có nhu cầu ký tự động số lượng lớn văn bản, ch
❌ [VIOLATION] [FIPS] tại data/mock/products.json:215
   => "badge": "FIPS 140-2 Level 3",
❌ [VIOLATION] [hàng nghìn] tại data/mock/products.json:225
   => "Khả năng ký hàng nghìn giao dịch mỗi giây (TPS cao) không độ trễ",
❌ [VIOLATION] [FIPS] tại data/mock/products.json:226
   => "Thiết bị phần cứng chống cạy phá vật lý đạt chứng nhận quốc tế FIPS 140-2 Level 3",
❌ [VIOLATION] [FIPS] tại data/mock/products.json:236
   => "FIPS 140-2 Level 3",
❌ [VIOLATION] [FIPS] tại data/mock/products.json:251
   => "Thiết bị phần cứng HSM FIPS 140-2 Level 3 lắp đặt tại datacenter",
❌ [VIOLATION] [FIPS] tại data/mock/products.json:265
   => "metaTitle": "Hạ tầng ký số tập trung HSM Server CA2 — Giải pháp tốc độ cao chuẩn FIPS 140-2",
❌ [VIOLATION] [FIPS] tại data/mock/products.json:266
   => "metaDescription": "Máy chủ ký số HSM Server CA2 tốc độ cao hàng ngàn giao dịch/giây, chuẩn FIPS 140-2 Level 3 cho hóa đ
❌ [VIOLATION] [FIPS] tại data/mock/solutions.json:25
   => "subtitle": "Ký số tập trung khối lượng lớn đạt tiêu chuẩn an ninh phần cứng FIPS 140-2 Level 3",
❌ [VIOLATION] [hàng triệu] tại data/mock/solutions.json:26
   => "summary": "Hạ tầng ký số Server HSM kết hợp dịch vụ Dấu thời gian TSA phục vụ xác thực giao dịch tài chính số, hợp đồng
❌ [VIOLATION] [hàng nghìn] tại data/mock/solutions.json:34
   => "Tốc độ ký hàng nghìn chứng từ/giây qua API chuẩn RESTful",
❌ [VIOLATION] [eIDAS] tại data/mock/solutions.json:35
   => "Bảo mật phần cứng đạt chuẩn quốc tế FIPS và eIDAS",
❌ [VIOLATION] [FIPS] tại data/mock/solutions.json:35
   => "Bảo mật phần cứng đạt chuẩn quốc tế FIPS và eIDAS",
❌ [VIOLATION] [eIDAS] tại data/mock/studio-banners.json:15
   => "title": "Nâng cấp Hạ tầng Ký số Từ xa Cloud HSM đạt chuẩn eIDAS SCAL2",
❌ [VIOLATION] [SCAL2] tại data/mock/studio-banners.json:15
   => "title": "Nâng cấp Hạ tầng Ký số Từ xa Cloud HSM đạt chuẩn eIDAS SCAL2",

⚠️ CẢNH BÁO: Phát hiện 106 vị trí khớp danh sách từ cần kiểm chứng (chế độ chỉ cảnh báo, exit 0).
```

## 2. Kết quả check:fonts (34 vị trí dùng font-mono có chữ tiếng Việt)

Danh sách file:dòng: `app/not-found.tsx:18`, `app/policy/page.tsx:173`, `components/forms/LeadForm.tsx:108`, `components/home/HeroProductShowcase.tsx:42`, `components/home/HeroProductShowcase.tsx:56`, `components/home/HeroProductShowcase.tsx:200`, `components/home/HeroProductShowcase.tsx:202`, `components/home/HeroProductShowcase.tsx:224`, `components/home/PublicPricing.tsx:92`, `components/home/SigningMomentDemo.tsx:143`, `components/home/SigningMomentDemo.tsx:192`, `components/home/SigningMomentDemo.tsx:238`, `components/home/SigningMomentDemo.tsx:250`, `components/home/SigningMomentDemo.tsx:255`, `components/home/SigningMomentDemo.tsx:260`, `components/home/SigningMomentDemo.tsx:265`, `components/home/SigningMomentDemo.tsx:274`, `components/home/SigningMomentSection.tsx:220`, `components/home/SigningMomentSection.tsx:265`, `components/home/SigningMomentSection.tsx:437`, `components/tools/CertRenewalReminder.tsx:91`, `components/tools/GrossNetCalculator.tsx:233`, `components/tools/GrossNetCalculator.tsx:356`, `components/tools/GrossNetCalculator.tsx:449`, `components/tools/GrossNetCalculator.tsx:453`, `components/tools/GrossNetCalculator.tsx:457`, `components/tools/GrossNetCalculator.tsx:461`, `components/tools/GrossNetCalculator.tsx:465`, `components/tools/HouseholdBusinessTax.tsx:52`, `components/trust/AwardsShowcase.tsx:159`, `components/trust/AwardsShowcase.tsx:235`, `components/trust/PartnerMarquee.tsx:91`, `components/ui/OfficialAssetSlot.tsx:38`, `components/ui/OfficialAssetSlot.tsx:54`

```text
⚠️ check-vietnamese-mono: 34 cảnh báo (chế độ chỉ cảnh báo, exit 0):

  app/not-found.tsx:18
    <span className="text-xs font-mono font-bold tracking-widest text-primary uppercase">

  app/policy/page.tsx:173
    <span className="text-xs font-mono font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded">

  components/forms/LeadForm.tsx:108
    <p className={`text-xs font-mono ${isDark ? "text-blue-200" : "text-muted-foreground"}`}>

  components/home/HeroProductShowcase.tsx:42
    <div className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary-50 text-primary-700 border border-primary/20 shrink-0">

  components/home/HeroProductShowcase.tsx:56
    <span className="px-1.5 py-0.2 rounded-full bg-primary-50 text-[10px] font-mono">2</span>

  components/home/HeroProductShowcase.tsx:200
    <span className="text-[8px] font-mono text-emerald-700 bg-emerald-50 px-1 rounded">HỢP PHÁP</span>

  components/home/HeroProductShowcase.tsx:202
    <div className="text-[9px] sm:text-[10px] text-muted-foreground truncate font-mono">

  components/home/HeroProductShowcase.tsx:224
    <div className="text-[8px] font-mono text-primary-700 font-semibold">

  components/home/PublicPricing.tsx:92
    <div className="inline-block mt-2 px-3 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-xs font-mono font-medium">

  components/home/SigningMomentDemo.tsx:143
    <div className="text-[10px] sm:text-[11px] text-muted-foreground font-mono flex items-center gap-2 mt-0.5">

  components/home/SigningMomentDemo.tsx:192
    <div className="text-[10px] font-mono text-emerald-800 font-medium">

  components/home/SigningMomentDemo.tsx:238
    <div className="text-[10px] font-mono text-slate-400">

  components/home/SigningMomentDemo.tsx:250
    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-400">

  components/home/SigningMomentDemo.tsx:255
    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-primary text-white font-bold">

  components/home/SigningMomentDemo.tsx:260
    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#19C2D8]/20 text-accent-cyan border border-accent-cyan/40 font-bold">

  components/home/SigningMomentDemo.tsx:265
    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-accent-green border border-accent-green/50 font-bold">

  components/home/SigningMomentDemo.tsx:274
    <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-muted-foreground px-1">

  components/home/SigningMomentSection.tsx:220
    <div className="bg-white border border-slate-200 rounded-xl p-2.5 text-[11px] text-slate-600 font-mono shadow-xs max-w-[210px] mx-auto min-w-0 space-y-1 text-left">

  components/home/SigningMomentSection.tsx:265
    <div className="font-mono text-amber-800 font-bold text-sm">Còn 14 phút 50 giây</div>

  components/home/SigningMomentSection.tsx:437
    <span className="text-[11px] font-mono text-slate-600 shrink-0 font-semibold">

  components/tools/CertRenewalReminder.tsx:91
    <div className="text-xs font-mono text-emerald-700 pt-1">

  components/tools/GrossNetCalculator.tsx:233
    className="w-full px-3 py-2 rounded-xl border border-input bg-background text-foreground font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary pr-14"

  components/tools/GrossNetCalculator.tsx:356
    <td className="py-2.5 text-right font-mono font-semibold">{formatVnd(breakdown.taxableIncome)}</td>

  components/tools/GrossNetCalculator.tsx:449
    <span className="font-mono">{formatVnd(breakdown.gross)}</span>

  components/tools/GrossNetCalculator.tsx:453
    <span className="font-mono">{formatVnd(breakdown.employerBhxh)}</span>

  components/tools/GrossNetCalculator.tsx:457
    <span className="font-mono">{formatVnd(breakdown.employerBhyt)}</span>

  components/tools/GrossNetCalculator.tsx:461
    <span className="font-mono">{formatVnd(breakdown.employerBhtn)}</span>

  components/tools/GrossNetCalculator.tsx:465
    <span className="font-mono">{formatVnd(breakdown.employerBhtnld)}</span>

  components/tools/HouseholdBusinessTax.tsx:52
    <span className="text-xs font-mono text-muted-foreground">

  components/trust/AwardsShowcase.tsx:159
    <div className="inline-flex items-center gap-1 text-[11px] font-mono text-primary font-semibold">

  components/trust/AwardsShowcase.tsx:235
    <span className="text-xs font-mono font-medium text-slate-500">

  components/trust/PartnerMarquee.tsx:91
    <p className="text-xs text-slate-400 mt-2 font-mono">

  components/ui/OfficialAssetSlot.tsx:38
    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-200 text-slate-700 text-[11px] font-bold tracking-wider font-mono border border-slate-300">

  components/ui/OfficialAssetSlot.tsx:54
    <div className="inline-block text-[10px] font-mono text-slate-400 bg-white/80 px-2 py-0.5 rounded border border-slate-200">
```
