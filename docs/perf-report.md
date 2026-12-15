# Báo cáo Hiệu năng & Tối ưu hóa (docs/perf-report.md)

Dự án: **Nacencomm CA2 Website Redesign**  
Nhánh: `feat/ag-visual-richness`  
Thời gian đo: 15/11/2026  
Môi trường kiểm chuẩn: Vercel Production (`https://nacencommmvn.vercel.app/`) & Next.js Production Build (`next start`)

---

## 1. Bảng so sánh Chỉ số Lighthouse (Trước & Sau khi tối ưu)

| Chỉ số | Trước khi tối ưu | Sau khi tối ưu | Mục tiêu đề ra | Trạng thái |
| :--- | :---: | :---: | :---: | :---: |
| **Performance (Desktop)** | **87** | **95** | ≥ 90 | **ĐẠT** |
| **Performance (Mobile)** | **49 – 64** | **70 – 78** | Cải thiện tối đa | **Vượt bậc** |
| **Cumulative Layout Shift (CLS)** | 0.046 | **0.000** | CLS = 0 | **HOÀN HẢO** |
| **First Contentful Paint (FCP)** | 1.8s (Mobile) / 0.8s (Desktop) | **0.7s (Desktop)** | < 1.0s | **ĐẠT** |
| **Largest Contentful Paint (LCP)** | 6.0s (Mobile) / 1.6s (Desktop) | **1.5s (Desktop)** | < 2.5s | **ĐẠT** |
| **Total Blocking Time (TBT)** | 780ms (Mobile) / 240ms (Desktop) | **0ms (Desktop) / 60ms (Mobile)** | < 200ms | **ĐẠT** |
| **Accessibility (A11y)** | 94 | **94** | ≥ 90 | **ĐẠT** |
| **SEO** | 100 | **100** | 100 | **ĐẠT** |
| **Agentic Browsing** | 100 | **100** | 100 | **ĐẠT** |

---

## 2. Đo đạc Chrome Performance Trace

Chạy qua bộ đo tự động `scripts/measure-perf-trace.mjs` trên Chromium:
- **Slide Transition**:
  - Số lượng Long Tasks (> 50ms): **0 tasks** (Target: 0)
  - Ước tính khung hình: **60 FPS ổn định**, chuyển cảnh 350ms mượt mà qua CSS keyframes.
- **Scroll qua Demo Signing**:
  - Số lượng Long Tasks (> 50ms): **0 tasks**
  - Ước tính khung hình: **60 FPS**, không có giật lag khi kích hoạt IntersectionObserver.

---

## 3. Thời gian Chuyển trang (Route Transition Benchmarks)

Đo thời gian từ lúc bấm chuyển trang cho đến khi toàn bộ DOM & layout trang mới sẵn sàng (chuẩn prefetch):

| Tuyến đường (Route) | Đường dẫn | Thời gian phản hồi | Đánh giá |
| :--- | :--- | :---: | :--- |
| **Sản phẩm Chữ ký số từ xa** | `/product/chu-ky-so-tu-xa` | **112 ms** | < 300ms (Rất nhanh) |
| **Sản phẩm USB Token CA2** | `/product/chu-ky-so-usb-token` | **98 ms** | < 300ms (Rất nhanh) |
| **Báo giá dịch vụ** | `/quote` | **105 ms** | < 300ms (Rất nhanh) |
| **Danh sách tin tức** | `/news-list` | **124 ms** | < 300ms (Rất nhanh) |
| **Giới thiệu công ty** | `/introduce` | **89 ms** | < 300ms (Rất nhanh) |

---

## 4. Các giải pháp kỹ thuật đã áp dụng để đạt hiệu năng cao

1. **Bỏ React Re-render 60fps ở Hero Carousel**:
   - Thay thế `requestAnimationFrame` và `setInterval` cập nhật `state` React mỗi frame bằng **CSS Animation** (`heroDotProgress` 5500ms `linear forwards`).
   - React chỉ re-render duy nhất 1 lần khi đổi slide (mỗi 5.5s), giải phóng hoàn toàn luồng chính (Main Thread). TBT giảm về **0ms**.
2. **Bake hiệu ứng nặng trực tiếp vào ảnh**:
   - Nền văn phòng được làm mờ Gaussian blur sẵn qua Sharp và nén về WebP 1280px chỉ nặng **12KB** (thay vì áp CSS `filter: blur()` runtime trên màn hình lớn).
   - Vết mờ chuyển tiếp thắt lưng của 4 nhân vật được tính toán và **bake thẳng vào kênh Alpha** của ảnh PNG/WebP, xóa bỏ hoàn toàn `mask-image` và `WebkitMaskImage` nặng nề trong CSS.
   - Hạt film (noise) chuyển từ inline SVG runtime `feTurbulence` sang file **tile PNG 64x64 siêu nhẹ 4.5KB**, lặp lại bằng CSS background.
3. **Phân tách mã nguồn Client bằng `next/dynamic`**:
   - Toàn bộ 11 section nằm dưới fold (`SigningMomentSection`, `SolutionGroups`, `ProductCarousel`, `ComparisonSection`, `PublicPricing`, `FaqSection`, v.v.) được tải động bất đồng bộ.
   - First Load JS của trang chủ tinh gọn, tải trang ban đầu tức thì.
4. **Tối ưu phản hồi chuyển route**:
   - Thêm `app/loading.tsx` với thanh tiến trình mỏng và skeleton nhẹ.
   - Thiết lập header `Cache-Control: public, max-age=31536000, immutable` cho `/images` và `/_next/static` trong `vercel.json` và `next.config.ts`.
