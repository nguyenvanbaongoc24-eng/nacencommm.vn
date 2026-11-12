# Báo Cáo Kiểm Định Hồi Quy Giao Diện Frontend (Frontend Regression Report)

> **Dự án**: Thiết kế lại website Nacencomm (`nacencomm.vn`)  
> **Giai đoạn**: AG-07 Frontend Stabilization & Regression  
> **Nhánh Git**: `feat/ag-frontend-stabilization`  
> **Baseline Commit**: `395057a` (Motion Audit & Reduced-Motion)  
> **Thời điểm kiểm định**: 12/11/2026  
> **Phạm vi**: 100% Lớp giao diện người dùng (App Router, Components, CSS, A11y, Mock Submission, Responsive, E2E)  

---

## 1. Danh Sách Routes Đã Kiểm Định Thực Tế

Toàn bộ 17 route hiện hữu trong ứng dụng đã được kiểm định tự động bằng Playwright Chromium trên 4 độ phân giải tiêu chuẩn: **1440px** (Desktop), **1024px** (Laptop/Tablet ngang), **768px** (Tablet dọc), và **390px** (Mobile iPhone tiêu chuẩn).

| STT | Tuyến đường (Route) | Phân loại | HTTP 1440 | HTTP 390 | Tràn ngang (Overflow) | Broken Links | Console Errors | Hydration Warnings |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | `/` | Trang chủ chính thức | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 2 | `/introduce` | Giới thiệu doanh nghiệp | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 3 | `/news-list` | Danh mục tin tức & tri thức | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 4 | `/news/[slug]` (Bài viết mẫu) | Chi tiết bài viết bảo mật | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 5 | `/partner` | Đăng ký đại lý phân phối | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 6 | `/policy` | Chính sách & Văn bản pháp lý | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 7 | `/product/chu-ky-so-tu-xa` | Chi tiết Remote Signing | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 8 | `/product/chu-ky-so-usb-token` | Chi tiết USB Token CA2 | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 9 | `/product/hoa-don-dien-tu` | Chi tiết Hóa đơn điện tử | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 10 | `/product/chung-thu-so-hsm` | Chi tiết Server HSM | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 11 | `/quote` | Form báo giá 3 bước (Wizard) | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 12 | `/solution` | Tổng quan hệ sinh thái giải pháp | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 13 | `/solution/doanh-nghiep-sme` | Giải pháp SME | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 14 | `/solution/tap-doan-tai-chinh` | Giải pháp Tập đoàn Tài chính | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 15 | `/support` | Tra cứu chứng thư & Hỗ trợ | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 16 | `/studio` | Content Studio (Internal Demo) | 200 | 200 | 0px (Không) | 0 | 0 | 0 |
| 17 | `/_not-found` (404 page) | Trang lỗi 404 thân thiện | 404 | 404 | 0px (Không) | 0 | 0 (Dự kiến) | 0 |

---

## 2. Các Lỗi & Rủi Ro Phát Hiện Được

1. **Liên kết hỏng (Broken Link 404) tại Trang 404 (`app/not-found.tsx`)**:
   - *Phát hiện*: Nút điều hướng "Dịch vụ Chữ ký số" trỏ tới `/product/chu-ky-so-ca2`. Vì slug trong dữ liệu là `/product/chu-ky-so-tu-xa`, liên kết này trả về mã lỗi HTTP 404 Not Found.
2. **Nguy cơ hiểu nhầm dữ liệu gửi tại Form Báo giá (`QuoteWizard.tsx`)**:
   - *Phát hiện*: Khi khách hàng hoàn tất Bước 3 và bấm "Gửi yêu cầu nhận báo giá", màn hình thành công hiển thị: *"Tiếp nhận Yêu cầu Thành công! Chuyên viên Nacencomm CA2 sẽ liên hệ tư vấn trong thời gian sớm nhất"*. Vì chưa có backend thật, thông báo này có thể khiến khách hàng tin rằng hồ sơ đã vào CRM Nacencomm thật.
3. **Nguy cơ hiểu nhầm dữ liệu khách hàng thật tại `/studio`**:
   - *Phát hiện*: Tab "Hộp thư Lead Báo giá" liệt kê danh sách các doanh nghiệp và mã số thuế giả lập nhưng không có cảnh báo phân biệt rõ rệt, dễ bị nhầm là danh sách khách hàng bí mật thật.
4. **Thiếu trạng thái rỗng (Empty States) trong các tab Studio**:
   - *Phát hiện*: Tab Quản lý bài viết và Chiến dịch Banner chưa có fallback UI khi danh sách rỗng (`length === 0`).
5. **Trợ năng Form (`aria-invalid`, `aria-describedby`)**:
   - *Phát hiện*: Các ô nhập liệu công ty, MST, người liên hệ, số điện thoại, email thiếu các thuộc tính hỗ trợ đọc màn hình (screen reader) khi có thông báo lỗi hiển thị.
6. **Thuộc tính ảnh Footer**:
   - *Phát hiện*: `alt="Nacencomm Logo"` chưa đồng bộ với chuẩn nhận diện `alt="Nacencomm CA2 Logo"`.

---

## 3. Những Điểm Đã Sửa Chữa (Fixed)

1. **Sửa liên kết hỏng & Bổ sung Redirect an toàn**:
   - Đã sửa liên kết tại [app/not-found.tsx](file:///d:/NACENCOMM%20WEB%202026/app/not-found.tsx) thành `/product/chu-ky-so-tu-xa`.
   - Bổ sung cấu hình redirect 308 trong [next.config.ts](file:///d:/NACENCOMM%20WEB%202026/next.config.ts) cho `/product/chu-ky-so-ca2 -> /product/chu-ky-so-tu-xa`.
   - Cập nhật bộ test [scripts/test-redirects.mjs](file:///d:/NACENCOMM%20WEB%202026/scripts/test-redirects.mjs) đạt **15/15 PASS**.
2. **Minh bạch hóa chế độ Mock Mode tại `QuoteWizard.tsx`**:
   - Thêm nhãn danh dự: `Môi trường thử nghiệm giao diện (Mock Mode)`.
   - Bổ sung hộp cảnh báo màu hổ phách giải thích rõ: Yêu cầu vừa tạo là dữ liệu giả lập phục vụ kiểm thử, chưa kết nối trực tiếp vào CRM kinh doanh.
   - Hướng dẫn hotline chính thức: `1900 54 54 07` và email `contact@nacencomm.vn` để nhận báo giá thật.
   - Đồng bộ thông điệp trả về từ [lib/mock-submission.ts](file:///d:/NACENCOMM%20WEB%202026/lib/mock-submission.ts).
   - Tương tự, đã minh bạch hóa trạng thái gửi thành công tại [components/home/ClosingCta.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/ClosingCta.tsx) và [components/partner/PartnerForm.tsx](file:///d:/NACENCOMM%20WEB%202026/components/partner/PartnerForm.tsx).
3. **Minh bạch hóa Dữ liệu Studio (`/studio`)**:
   - Thêm banner cảnh báo màu hổ phách tại đầu danh sách Lead: *"Dữ liệu mẫu giả định (Synthetic Mock Leads): Toàn bộ thông tin doanh nghiệp, số điện thoại và mã số thuế hiển thị trong danh sách này là dữ liệu giả lập phục vụ kiểm thử giao diện Studio, hoàn toàn không phải thông tin khách hàng thực tế của Nacencomm"*.
   - Thêm nhãn `Demo Mock` trực tiếp trong Modal xem chi tiết Lead.
4. **Bổ sung Empty States trong Content Studio**:
   - Thêm fallback khi danh mục bài viết không có dữ liệu: *"Chưa có bài viết nào trong hệ thống"*.
   - Thêm fallback khi danh mục banner rỗng: *"Chưa có chiến dịch banner nào"*.
5. **Nâng cấp toàn diện Trợ năng (Accessibility) trên Form Báo giá**:
   - Thêm `aria-invalid` và `aria-describedby` liên kết trực tiếp tới ID thông báo lỗi có `role="alert"`.
   - Duy trì cuộn thông minh tôn trọng `prefers-reduced-motion`.
6. **Đồng bộ Thẻ Nhận Diện**:
   - Cập nhật `alt="Nacencomm CA2 Logo"` trong [components/layout/Footer.tsx](file:///d:/NACENCOMM%20WEB%202026/components/layout/Footer.tsx).

---

## 4. Những Điểm Chưa Sửa (Dành cho Codex / Backend Triển Khai)

Theo quy định nghiêm ngặt tại `AGENTS.md`, các hạng mục sau **thuộc phạm vi backend của Codex** và không được can thiệp ở lớp giao diện này:
1. **Kết nối API `POST /api/leads` thực tế**: Chưa có database hoặc webhook CRM; hiện đang sử dụng `mockSubmitLead` client-side theo hợp đồng tài liệu [docs/codex-handoff.md](file:///d:/NACENCOMM%20WEB%202026/docs/codex-handoff.md).
2. **Hệ thống xác thực thực tế cho `/studio`**: Đăng nhập thật, JWT token, phân quyền RBAC đa vai trò (Admin, Editor, Sales, Viewer) với cơ sở dữ liệu Strapi.
3. **Lưu trữ bài viết & Chiến dịch Banner vào CMS Strapi**.
4. **Tra cứu chứng thư số thời gian thực**: Hiện đang sử dụng liên kết và hướng dẫn chính thức tới cổng tra cứu gốc của Nacencomm tại `/support`.

---

## 5. Kết Quả Kiểm Thử (Validation Results)

- **`npm run lint`**: 0 errors, 0 warnings.
- **`npm run build`**: 27/27 pages và partial prerenders biên dịch tối ưu thành công.
- **`npm run test:redirects`**: 15/15 chuyển hướng SEO 308 đạt 100%.
- **`npm run test:e2e` (Playwright)**: 5/5 tests vượt qua (Keyboard Navigation, Mobile Drawer 390px, QuoteWizard 3-step E2E, Studio Guard).
- **Kiểm định tràn ngang (Layout Overflow)**: 17/17 routes không có tràn ngang ở cả 390px, 768px, 1024px và 1440px (`scrollWidth === clientWidth`).
- **Liên kết nội bộ (Internal Links)**: 31 liên kết nội bộ duy nhất được kiểm tra thực tế, **0 liên kết bị hỏng (0 Broken Links)**.

---

## 6. Minh Chứng Ảnh Chụp Giao Diện (Visual Evidence)

Toàn bộ ảnh chụp kiểm định độ phân giải cao được lưu trữ tại `research/screenshots/regression/`:

| Hạng mục kiểm định | Ảnh chụp Desktop 1440px | Ảnh chụp Mobile 390px |
| :--- | :--- | :--- |
| **Trang chủ chính thức** | [homepage-1440.png](file:///d:/NACENCOMM%20WEB%202026/research/screenshots/regression/homepage-1440.png) | [homepage-390.png](file:///d:/NACENCOMM%20WEB%202026/research/screenshots/regression/homepage-390.png) |
| **Trang sản phẩm Remote Signing** | [product-1440.png](file:///d:/NACENCOMM%20WEB%202026/research/screenshots/regression/product-1440.png) | [product-390.png](file:///d:/NACENCOMM%20WEB%202026/research/screenshots/regression/product-390.png) |
| **QuoteWizard Mock Disclaimer** | [quote-success-disclaimer-1440.png](file:///d:/NACENCOMM%20WEB%202026/research/screenshots/regression/quote-success-disclaimer-1440.png) | [quote-success-disclaimer-390.png](file:///d:/NACENCOMM%20WEB%202026/research/screenshots/regression/quote-success-disclaimer-390.png) |
| **Studio Synthetic Data Warning** | [studio-leads-synthetic-warning-1440.png](file:///d:/NACENCOMM%20WEB%202026/research/screenshots/regression/studio-leads-synthetic-warning-1440.png) | [studio-leads-synthetic-warning-390.png](file:///d:/NACENCOMM%20WEB%202026/research/screenshots/regression/studio-leads-synthetic-warning-390.png) |
| **Trang 404 (Đã sửa link sản phẩm)** | [404-page-fixed-link-1440.png](file:///d:/NACENCOMM%20WEB%202026/research/screenshots/regression/404-page-fixed-link-1440.png) | [404-page-fixed-link-390.png](file:///d:/NACENCOMM%20WEB%202026/research/screenshots/regression/404-page-fixed-link-390.png) |
