# Sổ Kiểm chứng Khẳng định Thực tế (Claims Register) — nacencomm.vn Redesign

Tài liệu này ghi nhận và theo dõi tính xác thực của **mọi khẳng định thực tế** xuất hiện trong cấu trúc mã nguồn, dữ liệu giả lập (`data/mock/*.json`) và các trang giao diện của website Nacencomm.

---

## 1. Nguyên tắc Phân loại & Trạng thái

- **Xác thực (Verified)**: Có văn bản scan gốc hoặc dữ liệu đối chiếu trực tiếp trên cổng thông tin cơ quan nhà nước / website chính thức `nacencomm.vn`. Được phép hiển thị công khai.
- **TODO xác nhận (Unverified / Hidden)**: Chưa tìm thấy tài liệu chứng minh công khai; số liệu được ẩn hoàn toàn khỏi giao diện người dùng và gán cờ `TODO xác nhận` trong mã nguồn.
- **Nội dung mẫu (Mock Sample / Labeled)**: Dữ liệu giả định phục vụ kiểm thử thiết kế giao diện (UI layout demo). Phải được gắn nhãn `[NỘI DUNG MẪU]` hoặc `[MẪU MINH HỌA]` rõ ràng, tuyệt đối không dùng dữ liệu giống như thật gây hiểu lầm.

---

## 2. Bảng Đăng ký Kiểm chứng Khẳng định Thực tế

| STT | Nội dung khẳng định / Con số / Tuyên bố | File chứa | Nguồn đối chiếu chính thức | Trạng thái hiển thị | Ghi chú & Xử lý |
| :---: | :--- | :--- | :--- | :---: | :--- |
| **1** | Giấy phép cung cấp dịch vụ chứng thực CKS công cộng số 414/GP-BTTTT do Thứ trưởng Nguyễn Thành Hưng ký ngày 31/08/2020 | `data/mock/certificates.json`<br>`data/mock/homepage.json`<br>`app/policy/page.tsx` | [PDF Scan Giấy phép 414](https://strapi.nacencomm.vn/uploads/2_GIAY_PHEP_CUNG_CAP_DICH_VU_CKS_2020_6b4ddc3dca.pdf) | **Hiển thị** | Có bản scan gốc, hiệu lực đến 31/08/2030. |
| **2** | Quy chế chứng thực chữ ký số CA2 (CP/CPS v1.6) | `app/policy/page.tsx` | [PDF CP/CPS v1.5/1.6](https://strapi.nacencomm.vn/uploads/CP_CPS_CA_2_V1_5_47730273ce.pdf) | **Hiển thị** | Văn bản pháp lý chính thức lưu trên hệ thống Nacencomm. |
| **3** | Quy chế vận hành Dịch vụ CKS từ xa CA2 Remote Signing | `app/policy/page.tsx` | [PDF Quy chế Remote Signing](https://strapi.nacencomm.vn/uploads/Quy_che_van_hanh_Dich_vu_CKS_tu_xa_CA_2_Remote_Signing_28c63db630.pdf) | **Hiển thị** | Quy định theo Thông tư 16/2019/TT-BTTTT. |
| **4** | Điều kiện chung cung ứng dịch vụ chứng thực CKS v4.1 | `app/policy/page.tsx` | [PDF Điều kiện chung v4.1](https://strapi.nacencomm.vn/uploads/DIEU_KIEN_CHUNG_V4_1_d863f28e71.pdf) | **Hiển thị** | Văn bản ban hành áp dụng cho mọi thuê bao CA2. |
| **5** | Chính sách bảo vệ dữ liệu cá nhân NCM | `app/policy/page.tsx` | [PDF Chính sách BVDLCN](https://strapi.nacencomm.vn/uploads/CHINH_SACH_BAO_VE_DU_LIEU_CA_NHAN_NCM_b6211d9700.pdf) | **Hiển thị** | Ban hành tuân thủ Nghị định 13/2023/NĐ-CP. |
| **6** | "1996" (Tiền thân từ Trung tâm Ứng dụng Công nghệ Nacencomm thuộc Bộ Khoa học và Công nghệ) | `app/introduce/page.tsx`<br>`data/mock/homepage.json` | `https://nacencomm.vn/introduce` (Mục lịch sử) | **Hiển thị** | Trích xuất từ phần giới thiệu lịch sử doanh nghiệp. |
| **7** | "25+ năm lịch sử xây dựng & phát triển" | `data/mock/homepage.json`<br>`app/introduce/page.tsx` | Tính toán từ mốc thành lập 1996 | **Hiển thị** | Được dùng làm mốc kinh nghiệm trong ngành thẻ. |
| **8** | "63 tỉnh thành phố có mạng lưới dịch vụ" | `data/mock/homepage.json` | `https://nacencomm.vn` (Mạng lưới đại lý) | **Hiển thị** | Dịch vụ chữ ký số công cộng phủ sóng toàn quốc. |
| **9** | Tổng đài Hotline `1900 54 54 07` | `components/layout/Header.tsx`<br>`components/layout/Footer.tsx`<br>`app/support/page.tsx` | `https://nacencomm.vn` & Hợp đồng dịch vụ CA2 | **Hiển thị** | Kênh liên hệ và hỗ trợ kỹ thuật chính thức. Hộp thư `support@cavn.vn` đã đưa vào mục cần người dùng đối chiếu, không hiển thị chân trang khi chưa có văn bản chính thức. |
| **10** | "200.000+ doanh nghiệp" hoặc "280.000+ khách hàng" | `data/mock/homepage.json` | **Chưa có nguồn kiểm toán** | **ĐÃ ẨN** | Ghi nhận cờ `TODO xác nhận`, ẩn khỏi giao diện khách hàng. |
| **11** | "50 triệu lượt ký/năm" | `data/mock/homepage.json` | **Chưa có nguồn kiểm toán** | **ĐÃ ẨN** | Ghi nhận cờ `TODO xác nhận`, ẩn khỏi giao diện khách hàng. |
| **12** | "99.98% uptime hạ tầng" | `data/mock/homepage.json` | **Chưa có nguồn kiểm toán** | **ĐÃ ẨN** | Ghi nhận cờ `TODO xác nhận`, ẩn khỏi giao diện khách hàng. |
| **13** | "Nhận chứng thư sau 15 phút" | `data/mock/homepage.json` | **Chưa có nguồn cam kết SLA** | **ĐÃ ẨN** | Ghi nhận cờ `TODO xác nhận`, ẩn khỏi giao diện khách hàng. |
| **14** | Hệ thống Quản lý An toàn Thông tin ISO/IEC 27001:2013 | `data/mock/certificates.json`<br>`data/mock/homepage.json` | **Chưa có bản scan chứng chỉ** | **TODO xác nhận** | Website cũ ghi Tayllorcox UK nhưng chưa có giấy chứng nhận công bố. |
| **15** | Tiêu chuẩn Châu Âu eIDAS SCAL2 (Sole Control Assurance Level 2) | `data/mock/certificates.json`<br>`data/mock/homepage.json` | **Chưa có bản scan chứng nhận** | **TODO xác nhận** | Tiêu chuẩn áp dụng cho giải pháp ký số từ xa. |
| **16** | Thẻ tài liệu đã ký tại Hero: Serial, Tên người ký, Tổ chức | `components/home/Hero.tsx`<br>`data/mock/homepage.json` | Không áp dụng (Mẫu giả lập) | **Hiển thị kèm nhãn DEMO rõ ràng** | Đã chuyển sang giá trị giả lập: Serial `00:00:00:00:00:00:00:00`, tên `NGUYỄN VĂN MẪU`, nhãn `MẪU MINH HỌA GIAO DIỆN KÝ SỐ`. |
| **17** | Thân bài & Tiêu đề 3 bài tin tức kiến thức | `data/mock/posts.json`<br>`app/news/[slug]/page.tsx` | Do AI soạn thảo làm khung bố cục (Chưa có nguồn) | **Gắn nhãn [NỘI DUNG MẪU]** | Đã đổi tiêu đề thành `[MẪU]...`, thêm khung cảnh báo màu hổ phách `BẢN TIN MINH HỌA (NỘI DUNG MẪU)` ở đầu thân bài. |
| **18** | Tên doanh nghiệp & số liệu trong Case Study | `data/mock/solutions.json`<br>`app/solution/[slug]/page.tsx` | Không áp dụng | **Không sử dụng** | Bỏ trống `caseStudySnippet`, không đưa tên khách hàng giả vào giao diện. |
| **19** | Danh sách Lead trong Hộp thư Studio | `data/mock/studio-leads.json`<br>`components/studio/StudioApp.tsx` | Dữ liệu giả lập nội bộ | **Chỉ trong /studio (Có nhãn DEMO)** | Dữ liệu kiểm thử nội bộ cho bàn làm việc quản trị. |
| **20** | eKYC CCCD trong luồng ký số di động | Trước đây hiển thị trong thẻ nổi Hero (`HeroProductShowcase.tsx`), nay đã gỡ | **Chưa có nguồn xác nhận** | **TODO xác nhận** | Không xuất hiện trong ảnh chụp ứng dụng thật CA2 Remote Signing. Cần bộ phận sản phẩm xác nhận luồng eKYC CCCD trên app. |
| **21** | Khóa HSM bảo mật trên ứng dụng di động | Trước đây hiển thị trong thẻ nổi Hero, nay đã đổi nhãn trung tính | **Chưa có nguồn xác nhận trên UI app** | **TODO xác nhận** | Ảnh app thật chỉ có "Nhập mã PIN" và "Đăng nhập bằng Face ID", không nhắc HSM. Cần bộ phận sản phẩm xác nhận khóa HSM có hiện trên giao diện người dùng di động hay không. |
| **22** | Dấu thời gian TSA RFC 3161 trong luồng ký di động | Trước đây hiển thị trong thẻ nổi Hero, nay đã gỡ khỏi thẻ nổi | **Chưa có nguồn xác nhận trên UI app** | **TODO xác nhận** | TSA RFC 3161 là tiêu chuẩn kỹ thuật hợp lệ nhưng không xuất hiện trên ảnh chụp ứng dụng di động. Đã gỡ khỏi thẻ nổi Hero; vẫn giữ trong dòng tài liệu desktop vì dấu thời gian là tính năng kỹ thuật nền tảng. Cần bộ phận sản phẩm xác nhận TSA hiện trên giao diện nào. |
| **23** | Đăng nhập bằng Face ID | `components/home/HeroProductShowcase.tsx` thẻ nổi #3 | Ảnh chụp ứng dụng CA2 Remote Signing chính thức: hiển thị "Đăng nhập bằng Face ID" | **Hiển thị** | Khớp 100% với giao diện app thật trong ảnh do chủ dự án cung cấp. |
| **24** | Nhập mã PIN để đăng nhập | `components/home/HeroProductShowcase.tsx` thẻ nổi #3 | Ảnh chụp ứng dụng CA2 Remote Signing chính thức: hiển thị "Nhập mã PIN để đăng nhập" | **Hiển thị** | Khớp 100% với giao diện app thật trong ảnh do chủ dự án cung cấp. |

---

## 3. Mục Cần Người Dùng Đối Chiếu Với Giấy Tờ Chính Thức

Bao gồm các thông tin pháp nhân và kênh liên hệ được người dùng yêu cầu đối chiếu với hồ sơ đăng ký kinh doanh và giấy phép gốc trước khi ban hành chính thức:

| Khoản mục | Giá trị hiển thị hiện thời trên giao diện | Hiện trạng & Căn cứ đối chiếu | Hướng xử lý |
| :--- | :--- | :--- | :--- |
| **Địa chỉ trụ sở chính (Hà Nội)** | Tầng 5, Tòa nhà Báo Sinh Viên, Đường Phạm Văn Bạch, P. Yên Hòa, Q. Cầu Giấy, Hà Nội | Trích xuất từ website hiện thời và tài liệu giới thiệu cũ. Cần đối chiếu với Giấy chứng nhận Đăng ký Doanh nghiệp mới nhất. | Hiển thị đúng dữ liệu đã có. Gắn cờ chờ chủ dự án kiểm tra. |
| **Địa chỉ Văn phòng Chi nhánh (TP.HCM)** | Tầng 2, Tòa nhà C&T, 22B Phan Đăng Lưu, P. 6, Q. Bình Thạnh, TP. Hồ Chí Minh | Trích xuất từ website hiện thời và hợp đồng đại lý. Cần đối chiếu giấy đăng ký hoạt động chi nhánh. | Hiển thị đúng dữ liệu đã có. Gắn cờ chờ chủ dự án kiểm tra. |
| **Ngày hiệu lực Giấy phép 414/GP-BTTTT** | Cấp ngày 31/08/2020, có hiệu lực đến ngày 31/08/2030 (10 năm) | Trích xuất từ bản scan Giấy phép số 414/GP-BTTTT do Bộ Thông tin và Truyền thông cấp. | Hiển thị chính xác như trên bản scan giấy phép; đã bỏ mã giấy phép khỏi các thẻ minh họa trang trí để tránh nhầm lẫn. |
| **Hộp thư hỗ trợ kỹ thuật (`support@cavn.vn`)** | Đã gỡ khỏi Footer website; thay thế bằng Hotline 1900 54 54 07 và biểu mẫu gửi yêu cầu trực tuyến | Chưa có quyết định công bố hộp thư tiếp nhận chính thức trong hồ sơ pháp lý. | Tạm thời không hiển thị ở chân trang cho đến khi chủ dự án xác nhận bằng văn bản. |

---

## 4. Hành động Tiếp theo cho Đội ngũ Nội bộ Nacencomm

1. **Số liệu khách hàng**: Đề nghị Ban Giám đốc và Phòng Kinh doanh cung cấp báo cáo thống kê chính xác số lượng thuê bao hoạt động tại thời điểm nghiệm thu để thay thế cho cờ `TODO xác nhận`.
2. **Chứng chỉ ISO 27001 & eIDAS**: Đề nghị Trung tâm An toàn Thông tin cung cấp file scan chứng chỉ còn hiệu lực để cập nhật vào `data/mock/certificates.json` và đưa link tải lên `/policy`.
3. **Bài viết chính thức**: Đề nghị Ban Biên tập / Marketing soạn thảo 3 bài viết chuyên môn đầu tiên để thay thế nội dung mẫu tại `data/mock/posts.json`.
