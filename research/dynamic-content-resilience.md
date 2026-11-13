# Báo cáo Kiểm thử Độ bền Giao diện với Dữ liệu Động CMS (Strapi 5)
**Nhiệm vụ:** Task AG-09 — Dynamic Content & Blocks Resilience  
**Nhánh:** `feat/ag-dynamic-content`  
**Thời gian:** 13/11/2026  
**Trạng thái:** HOÀN THÀNH (8/8 Playwright tests pass, Lint sạch 0 lỗi, Build 28/28 routes tĩnh)

---

## 1. Mục tiêu & Phạm vi Thực hiện

Đảm bảo khi website Nacencomm kết nối với Headless CMS thật (Strapi 5), giao diện hoàn toàn không bị vỡ bố cục, không crash runtime, không giật layout (CLS: 0), không lộ thông tin kỹ thuật nhạy cảm và ngăn chặn triệt để các rủi ro XSS.

### Phạm vi tuân thủ nghiêm ngặt:
- **Chỉ sửa:** `components/**`, `app/**`, `types/content.ts`, trang kiểm thử `app/test-blocks/page.tsx` (`robots: noindex`), `tests/e2e/dynamic-content.spec.ts`.
- **Không chạm vào:** `lib/content`, `cms`, `middleware`, `tests/integration`.
- **Git:** Thực hiện trên nhánh riêng `feat/ag-dynamic-content`, không merge vào `main` và không push remote.

---

## 2. Các Thành phần Đã Xây dựng

### 2.1. `components/content/BlocksRenderer.tsx` & `blocks-utils.ts`
- **Mục đích:** Hiển thị trực tiếp dữ liệu dạng Abstract Syntax Tree (AST) từ trình soạn thảo Blocks của Strapi 5 (`paragraph`, `heading`, `list`, `quote`, `code`, `image`).
- **Xử lý an toàn (Zero Dangerous HTML):** Không sử dụng `dangerouslySetInnerHTML`. Mọi thẻ `link` được lọc qua hàm `safeHref()` — chỉ chấp nhận giao thức an toàn (`http:`, `https:`, `mailto:`, `tel:`, hoặc relative path). Các liên kết độc hại như `javascript:` hoặc `data:` được chuyển đổi thành văn bản thuần, ngăn chặn hoàn toàn tấn công XSS.
- **Tự động sinh ID tiêu đề:** Tiêu đề (h2–h4) tự động được chuyển thành slug tiếng Việt chuẩn mực (sử dụng `slugifyVi`) và tự động thêm tiền tố an toàn `sec-` nếu bắt đầu bằng chữ số (tránh lỗi `SyntaxError` của CSS querySelector).
- **Mục lục đồng bộ (`TableOfContents.tsx`):** Trích xuất danh sách headings tự động, có IntersectionObserver làm nổi bật mục đang đọc theo thời gian thực.

### 2.2. `components/content/CmsImage.tsx`
- **Chống giật bố cục (Zero Cumulative Layout Shift):** Đóng gói thẻ `next/image` bên trong container tỉ lệ cố định (`16/9`, `4/3`, `1/1`, `3/2` hoặc `auto`).
- **Xử lý ảnh thiếu hoặc lỗi liên kết:** Khi `media.url` bị null/undefined hoặc liên kết ảnh bị lỗi 404 (`onError`), component tự động chuyển sang khung giữ chỗ (placeholder) trung tính với icon `ImageOff`, nhãn thông báo thân thiện và giữ nguyên chiều cao khung hình.
- **Alt text từ CMS:** Ưu tiên `media.alternativeText`, hỗ trợ `alt=""` khi ảnh chỉ mang tính trang trí.

### 2.3. `components/content/PreviewBanner.tsx`
- **Chế độ xem trước:** Hiển thị banner cảnh báo cố định ở đầu trang khi xem bản nháp (`isPreview={true}`): *"Đang xem bản nháp, chưa xuất bản (Nội dung CMS có thể chưa được kiểm duyệt)"*.
- **Nút thoát thân thiện:** Cho phép đóng banner hoặc gỡ tham số preview khỏi URL.

### 2.4. Trạng thái Hệ thống & Rỗng (UI States)
- **`app/loading.tsx`:** Khung xương (skeleton animation) mô phỏng cấu trúc header, hero và danh sách thẻ, tôn trọng `prefers-reduced-motion`.
- **`app/error.tsx`:** Error Boundary phía client thông báo lịch sự *"Không thể tải nội dung"*, kèm nút *"Thử lại"* và hotline kỹ thuật; không để lộ stack trace hay địa chỉ API máy chủ.
- **Danh sách bài viết rỗng (`app/news-list/page.tsx`):** Hiển thị khối *"Chưa có bài viết"* với icon hộp thư và liên kết quay lại trang chủ.
- **Sản phẩm chưa có gói giá (`components/product/PricingTable.tsx`):** Khi `plans` rỗng, hiển thị khối thông báo chính sách báo giá linh hoạt với nút CTA *"Liên hệ để nhận báo giá"* dẫn đến luồng `/quote`.
- **Phòng vệ trường tùy chọn (Optional Fields Guard):** Cập nhật `app/product/[slug]/page.tsx` và `app/solution/[slug]/page.tsx` kiểm tra chặt chẽ `Array.isArray()` đối với `highlights`, `targetAudience`, `challenges`, `solutionBenefits`, `faq`, ngăn ngừa lỗi khi CMS chỉ trả về bản ghi bán phần.

---

## 3. Trang Kiểm thử Độc lập `app/test-blocks/page.tsx`

Được cấu hình `robots: { index: false, follow: false }` để đảm bảo an toàn SEO.
Bao gồm các bài kiểm thử:
1. **Kiểm thử chuỗi tiếng Việt 80 ký tự:** *"Giải pháp Chứng thực Chữ ký số Từ xa CA2 Remote Signing Tuân thủ Chuẩn SCAL2 Doanh nghiệp"* và chuỗi mã kỹ thuật dài không ngắt dòng.
2. **Hiển thị Blocks & TOC:** Đầy đủ heading h2-h4, danh sách có thứ tự và không thứ tự, trích dẫn, mã nguồn TypeScript, liên kết ngoài và bộ lọc làm sạch link `javascript:`.
3. **Kiểm thử 3 trạng thái ảnh CmsImage:** Ảnh không có URL, ảnh link 404, ảnh dọc tỉ lệ 4/3.
4. **Kiểm thử Empty state:** Bảng giá sản phẩm khi không có dữ liệu gói cước.

---

## 4. Kết quả Xác thực Kỹ thuật

| Tiêu chí | Kết quả | Chi tiết |
|---|---|---|
| **ESLint (`npm run lint`)** | PASS | 0 errors, 0 warnings |
| **Build tĩnh (`npm run build`)** | PASS | 28/28 routes prerender thành công (bao gồm `/test-blocks` tĩnh) |
| **Playwright E2E (`npx playwright test`)** | 8/8 PASS | 5 bài kiểm thử hồi quy cũ + 3 bài kiểm thử nội dung động mới |
| **Responsive 390px (Mobile)** | PASS | `scrollWidth === clientWidth`, hoàn toàn không tràn ngang |
| **Responsive 1440px (Desktop)** | PASS | Bố cục 2 cột (TOC cố định + Nội dung Blocks) hiển thị cân đối |

---

## 5. Danh mục Ảnh chụp Bằng chứng (Screenshots)

1. [Desktop 1440px: test-blocks-desktop-1440.png](file:///d:/NACENCOMM%20WEB%202026/research/dynamic-content-screenshots/test-blocks-desktop-1440.png)
2. [Mobile 390px: test-blocks-mobile-390.png](file:///d:/NACENCOMM%20WEB%202026/research/dynamic-content-screenshots/test-blocks-mobile-390.png)
