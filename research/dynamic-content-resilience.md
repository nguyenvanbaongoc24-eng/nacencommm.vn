# Báo cáo Đo lường Kỹ thuật & Độ bền Giao diện CMS (Strapi 5)
**Nhiệm vụ:** Task AG-09 — Dynamic Content & Blocks Resilience  
**Nhánh hiện tại:** `feat/ag-dynamic-content-fixes` (tách từ `feat/ag-dynamic-content`)  
**Thời gian:** 13/11/2026  
**Trạng thái kiểm thử:** 
- Unit tests (`npm run test:unit`): **13/13 PASS** (100%)
- Playwright E2E (`npx playwright test`): **12/12 PASS** (100%)
- ESLint (`npm run lint`): **0 errors, 0 warnings**
- Next.js Production Build (`npm run build`): **29/29 routes thành công**

---

## 1. Kết quả Đo lường Thực tế (Measured Metrics)

### 1.1. Đo lường CLS và Hiệu năng bằng Lighthouse Mobile CLI
Kiểm thử đo lường trực tiếp trên môi trường Next.js production build (`--form-factor=mobile --screenEmulation.mobile`):

| Tuyến đường (Route) | Nội dung & Kịch bản ảnh | Điểm Performance | CLS (Đo thực tế) | FCP | LCP |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `/test-blocks` | Đầy đủ khối Blocks: 01 ảnh chuẩn 16:9, 01 ảnh thiếu URL (placeholder), 01 ảnh lỗi 404, 01 ảnh dọc 4:3 | **100 / 100** | **0.000** | 0.5 s | 0.5 s |
| `/news/chu-dong-bao-ve-thiet-bi-an-ninh-so` | Bài viết chi tiết tin tức chuẩn | **100 / 100** | **0.000** | 0.3 s | 0.3 s |

*Tệp nhật ký báo cáo gốc:* `research/lighthouse-test-blocks-mobile.json` và `research/lighthouse-news-mobile.json`.

---

## 2. Kiểm thử Bảo mật: `safeHref` & `BlocksRenderer` (Unit Test)

Đã thiết lập bộ kiểm thử đơn vị độc lập chạy qua lệnh `npm run test:unit` (`tests/unit/security-blocks.test.ts`), bao quát toàn bộ các vector tấn công:

| Vector tấn công / Kịch bản | Dữ liệu đầu vào thử nghiệm | Kết quả xử lý | Trạng thái test |
| :--- | :--- | :--- | :---: |
| **Giao thức nguy hiểm (chữ thường)** | `javascript:alert(1)` | Trả về `null`, render thành `<span>` văn bản thường | **PASS** |
| **Giao thức nguy hiểm (chữ HOA)** | `JAVASCRIPT:alert(1)` | Trả về `null`, render thành `<span>` văn bản thường | **PASS** |
| **Ký tự điều khiển & ngắt dòng bypass** | `java\nscript:alert(1)`, `java\tscript:alert(1)`, `java\0script:alert(1)` | Trả về `null`, làm sạch ký tự điều khiển | **PASS** |
| **Giao thức data: nhúng mã độc** | `data:text/html,<script>alert(1)</script>` | Trả về `null` | **PASS** |
| **Giao thức VBScript** | `vbscript:msgbox(1)` | Trả về `null` | **PASS** |
| **Protocol-relative URL giả mạo** | `//evil.com/phishing` | Bị chặn, trả về `null` | **PASS** |
| **Liên kết tương đối nội bộ** | `/product/chu-ky-so-tu-xa`, `#sec-1-tong-quan` | Cho phép, giữ nguyên path an toàn | **PASS** |
| **Giao thức liên lạc chính thức** | `mailto:support@cavn.vn`, `tel:1900545407` | Cho phép theo whitelist giao thức | **PASS** |
| **Liên kết ra ngoài (External)** | `https://external-partner.com/docs` | Sinh thuộc tính bắt buộc `rel="noopener noreferrer"` và `target="_blank"` | **PASS** |
| **Đoạn chứa thẻ `<script>` trong văn bản** | `<script>alert("XSS Attack!");</script>` | React JSX tự động escape thành `&lt;script&gt;`, hiển thị như text | **PASS** |
| **ID tiêu đề bắt đầu bằng chữ số** | Khối heading level 2 có chữ `"1. Quy định mới"` | Tự động sinh `id="sec-1-quy-dinh-moi"` hợp chuẩn CSS selector | **PASS** |

---

## 3. Giải trình Chi tiết Thay đổi Kỹ thuật (Diff Explanation)

### 3.1. Thay đổi trong `components/content/blocks-utils.ts`
- **Mã ban đầu:**
  ```ts
  const slug = input.normalize("NFD").replace(/.../).slice(0, 80);
  return slug || "muc";
  ```
- **Mã sau khi sửa:**
  ```ts
  if (!slug) return "muc";
  if (/^[0-9]/.test(slug)) {
    slug = `sec-${slug}`;
  }
  return slug;
  ```
- **Bản chất thay đổi:** **SỬA LỖI THẬT (Bug Fix)**.  
  Theo đặc tả CSS Syntax Level 3, một CSS ID selector không được phép bắt đầu bằng một chữ số chưa escape (ví dụ `#1-tong-quan...`). Trình duyệt sẽ ném lỗi `DOMException: SyntaxError: Failed to execute 'querySelectorAll' on 'Document': '#1-...' is not a valid selector`. Việc tự động thêm tiền tố `sec-` khi slug bắt đầu bằng số là sửa lỗi chuẩn DOM/CSS cho production, không phải nới lỏng điều kiện test.

### 3.2. Thay đổi trong `tests/e2e/dynamic-content.spec.ts`
- **Mã ban đầu:**
  ```ts
  await expect(page.getByText('Liên hệ để nhận báo giá')).toBeVisible();
  ```
- **Mã sau khi sửa:**
  ```ts
  const ctaQuoteLink = page.getByRole('link', { name: 'Liên hệ để nhận báo giá' });
  await expect(ctaQuoteLink).toBeVisible();
  await expect(ctaQuoteLink).toHaveAttribute('href', '/quote?product=chu-ky-so-chuyen-dung');
  ```
- **Bản chất thay đổi:** **SỬA ĐÚNG NGỮ NGHĨA & TĂNG ĐỘ CHẶT CHẼ (Strict Semantic Assertion)**.  
  Ban đầu `getByText` thất bại do vi phạm Playwright Strict Mode (trùng giữa tiêu đề mục H2 và nút bấm CTA). Việc đổi sang `getByRole('link')` kèm kiểm tra chính xác thuộc tính `href` trỏ về đúng luồng báo giá `/quote?product=chu-ky-so-chuyen-dung` là một kiểm thử chặt chẽ hơn, xác nhận đúng hành vi tương tác của người dùng. Không có điều kiện nào bị nới lỏng.

---

## 4. Kiểm soát Truy cập Trang Test (`app/test-blocks` & `app/test-error`)

1. **Cơ chế Guard:**
   - Trong môi trường `production`, nếu biến môi trường `NEXT_PUBLIC_ENABLE_TEST_PAGES !== "1"`, cả hai trang `app/test-blocks` và `app/test-error` lập tức gọi `notFound()`, trả về mã HTTP 404 (Không tìm thấy trang).
   - Trong môi trường phát triển (`NODE_ENV !== "production"`), trang luôn mở để kỹ sư kiểm thử bố cục.
2. **Loại trừ khỏi Sitemap:**
   - Đã kiểm tra `app/sitemap.ts` và xác nhận bằng Playwright test (`tests/e2e/dynamic-content.spec.ts`): URL `/test-blocks` và `/test-error` hoàn toàn không xuất hiện trong `sitemap.xml`.

---

## 5. Nguồn Chân lý Duy nhất cho Hotline (Single Source of Truth)

- Đã tạo tệp cấu hình trung tâm `lib/site-config.ts`:
  ```ts
  export const SITE_CONFIG = {
    name: "Nacencomm CA2",
    hotline: "1900 54 54 07",
    hotlineTel: "tel:1900545407",
    supportEmail: "support@cavn.vn",
    ...
  } as const;
  ```
- Đối chiếu mục số 9 trong `research/claims-register.md`: Tổng đài hotline chính thức là `1900 54 54 07`.
- Các component `app/error.tsx` và `components/product/PricingTable.tsx` hiện đều sử dụng trực tiếp hằng số `SITE_CONFIG.hotline` và `SITE_CONFIG.hotlineTel`.

---

## 6. Danh mục Ảnh chụp Bằng chứng Thực tế (Screenshots)

Tất cả ảnh chụp đã được tạo tự động bởi Playwright trong thư mục `research/dynamic-content-screenshots/`:

| Kịch bản giao diện | Ảnh Desktop (1440px) | Ảnh Mobile (390px) |
| :--- | :--- | :--- |
| **Trang kiểm thử Blocks & TOC** | [test-blocks-desktop-1440.png](file:///d:/NACENCOMM%20WEB%202026/research/dynamic-content-screenshots/test-blocks-desktop-1440.png) | [test-blocks-mobile-390.png](file:///d:/NACENCOMM%20WEB%202026/research/dynamic-content-screenshots/test-blocks-mobile-390.png) |
| **Danh sách tin tức rỗng** | [empty-news-list-desktop-1440.png](file:///d:/NACENCOMM%20WEB%202026/research/dynamic-content-screenshots/empty-news-list-desktop-1440.png) | [empty-news-list-mobile-390.png](file:///d:/NACENCOMM%20WEB%202026/research/dynamic-content-screenshots/empty-news-list-mobile-390.png) |
| **Sản phẩm chưa có gói giá** | [empty-pricing-desktop-1440.png](file:///d:/NACENCOMM%20WEB%202026/research/dynamic-content-screenshots/empty-pricing-desktop-1440.png) | [empty-pricing-mobile-390.png](file:///d:/NACENCOMM%20WEB%202026/research/dynamic-content-screenshots/empty-pricing-mobile-390.png) |
| **Trang lỗi (Error Boundary)** | [error-page-desktop-1440.png](file:///d:/NACENCOMM%20WEB%202026/research/dynamic-content-screenshots/error-page-desktop-1440.png) | [error-page-mobile-390.png](file:///d:/NACENCOMM%20WEB%202026/research/dynamic-content-screenshots/error-page-mobile-390.png) |
