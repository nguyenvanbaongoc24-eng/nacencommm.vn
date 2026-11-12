# Audit nacencomm.vn (hiện trạng)

- Ngày kiểm tra: 12/11/2026
- Phương thức: trình duyệt tích hợp, chỉ đọc (không đăng nhập, không gửi form). Viewport 1440×900 và 390×844.
- Ảnh chụp: [`research/screenshots/nacencomm/`](./screenshots/nacencomm/)

> [!NOTE]
> Số liệu tốc độ lấy từ log mạng của phiên trình duyệt + Navigation Timing (không chạy Lighthouse). Cột "số request" bị giới hạn ở 50 mục log nên chỉ mang tính tham khảo. Nên chạy lại PageSpeed Insights / Lighthouse khi có điều kiện để có LCP/CLS/INP chuẩn.
> Ảnh "*-full.png" thực tế chỉ chụp được phần đầu trang (site dùng hiệu ứng fade-in khi cuộn, nội dung phía dưới chưa hiện).

---

## 1. Danh sách trang

| # | Trang | URL | `<title>` |
|---|---|---|---|
| 1 | Trang chủ | `/` | Chữ ký số - Hóa đơn điện tử \| Nacencomm.vn |
| 2 | Chữ ký số từ xa (Ca2 Remote Signing) | `/product/chu-ky-so-tu-xa` | Chữ ký số từ xa |
| 3 | Nền tảng ký số (Ca2 Sign Platform) | `/product/nen-tang-ky-so` | Nền tảng ký số |
| 4 | Chữ ký số USB Token | `/product/chu-ky-so-usb-token` | Chữ ký số USB Token |
| 5 | Hóa đơn điện tử | `/product/hoa-don-dien-tu` | Hóa đơn điện tử |
| 6 | Kê khai BHXH | `/product/ke-khai-bao-hiem-xa-hoi` | Kê khai bảo hiểm xã hội |
| 7 | Ca2 CO-VAN | `/product/ca2-co-van` | Ca2 CO-VAN |
| 8 | Phần mềm kế toán | `/product/phan-mem-ke-toan` | Phần mềm kế toán |
| 9 | Chữ ký số HSM | `/product/chu-ky-so-hsm-1` | Chữ ký số HSM |
| 10 | Chữ ký số cho Website (SSL) | `/product/chu-ky-so-cho-website` | Chữ ký số cho Website |
| 11 | Dịch vụ dấu thời gian | `/product/dich-vu-dau-thoi-gian` | Dịch vụ dấu thời gian |
| 12 | Giải pháp | `/solution` | Giải pháp |
| 13 | Hỗ trợ — tra cứu chứng thư số | `/support` | Hỗ trợ \| Tra cứu chứng thư số |
| 14 | Hỗ trợ — danh sách đại lý | `/support?tab=agents-list` | Hỗ trợ \| Danh sách đại lý |
| 15 | Tin tức | `/news-list` | Tin tức |
| 16 | Chi tiết tin (mẫu) | `/news/bitdefender-bao-mat-uu-dai-nacencomm` | (tiêu đề bài viết, VIẾT HOA) |
| 17 | Giới thiệu | `/introduce` | **trùng trang chủ** |
| 18 | Rủi ro thu hồi chia sẻ thông tin VNEID | `/risk-of-information` | **trùng trang chủ** |

Ghi chú: slug `chu-ky-so-hsm-1` có hậu tố `-1` (dấu hiệu tạo trùng trong CMS) — nên đặt redirect 301 khi đổi slug.

**Menu hiện tại**: Sản phẩm · Hỗ trợ · Giải pháp · nút "Ứng dụng" · tìm kiếm · chuyển ngữ. Không có mục Giới thiệu / Tin tức trên menu chính (chỉ ở footer). Không có CTA chính (đăng ký / mua) trên header.

---

## 2. Cấu trúc section từng trang

### 2.1 Trang chủ `/`
1. Header: logo, Sản phẩm / Hỗ trợ / Giải pháp, nút "Ứng dụng", tìm kiếm, ngôn ngữ.
2. Hero: carousel ~8 slide, mỗi slide là **một ảnh banner có chữ in sẵn trong ảnh** (USB Token, Remote Signing, TimeStamp, HĐĐT, BHXH…), 1 nút "Tìm hiểu thêm".
3. "Sản phẩm": lưới 2 cột, 10 thẻ sản phẩm (logo Ca2 + tên + mockup), CTA "Liên hệ".
4. Widget nổi: form/đăng ký, hotline, Messenger, Zalo.
5. Footer: thông tin công ty (Hà Nội, TP.HCM), giấy phép CA, chứng nhận, mạng xã hội, ©2022.

Vấn đề:
- Trang chủ **chỉ có hero + lưới sản phẩm**: thiếu lý do chọn, giấy phép/chứng nhận nổi bật, số liệu khách hàng, quy trình đăng ký, tin/kiến thức, CTA cuối.
- Thông điệp hero nằm trong ảnh → không đọc được bởi máy tìm kiếm / trình đọc màn hình; ở 390px chữ trong banner quá nhỏ, không đọc được (xem `home-390.png`).
- Carousel 8 slide làm loãng thông điệp; không có một giá trị cốt lõi rõ ràng.
- Ở mobile, nội dung dưới hero hiển thị mờ (opacity thấp do animation fade-in) → tương phản kém khi chụp/khi cuộn nhanh.
- Console có lỗi hydration React (#418, #423, #425).
- Nút hamburger mobile có `aria-label="account of current user"` (sai nhãn).
- Copyright 2022 chưa cập nhật.

### 2.2 Trang sản phẩm `/product/*` (khuôn chung)
1. Header + breadcrumb (Trang chủ › Sản phẩm › tên SP).
2. Hero 2 cột trong khung bo góc: tên SP (thẻ `h2`), slogan, 2 gạch đầu dòng tuân thủ pháp lý, mockup bên phải.
3. Thân bài 2 cột: mô tả dài bên trái; hộp dính bên phải "Gửi thông tin liên hệ" + 4 lợi ích (thủ tục nhanh, bảo hiểm CKS, hỗ trợ đa kênh, hotline).
4. Bảng giá (dạng **ảnh**) gói 12/24/36 tháng.
5. FAQ dạng accordion / hành lang pháp lý.
6. Footer.

Vấn đề:
- Bảng giá là ảnh (`Bange giá RS.jpg` — sai chính tả tên file) → không đọc/không SEO/không responsive.
- Không có `h1`; breadcrumb `ke-khai-bao-hiem-xa-hoi` có `h6` rỗng.
- Ảnh nền `product_header_background.png` 482 KB không nén.
- Không có so sánh giữa các loại chữ ký số (từ xa / USB Token / HSM) — người dùng phải tự mở 3 trang.
- CTA duy nhất là "liên hệ"; không có luồng "đăng ký / mua" rõ ràng.

### 2.3 Giải pháp `/solution`
1. Header.
2. Hero nền xám đậm, `h1` "Giải pháp mới – Công nghệ mới – Vươn tầm thương hiệu doanh nghiệp", 2 CTA ("Liên hệ tư vấn", "Download Brochure"), 3 dòng tính năng có icon tròn.
3. Phần dưới hero gần như không có nội dung; không thấy footer trong phiên kiểm tra.

Vấn đề: trang giống bản nháp; không mô tả giải pháp theo ngành/nhu cầu; meta description rò ký tự `}` ở cuối; hero nền xám phẳng thiếu thương hiệu.

### 2.4 Hỗ trợ `/support`
1. Header, banner `h1` "Hỗ trợ".
2. Tab: Tra cứu chứng thư số · Tra cứu hóa đơn điện tử · Tải về (CA2 Token Manager, app Remote Signing, driver) · Mẫu đăng ký & đề nghị · Văn bản pháp luật · Danh sách đại lý (bảng + tìm kiếm) · Hướng dẫn sử dụng.
3. Footer.

Vấn đề: ảnh nền `solution_bg.png` **995 KB**; 20/47 ảnh thiếu `alt`. Nội dung hữu ích nhưng mỗi tab không có URL riêng rõ ràng (trừ `?tab=agents-list`).

### 2.5 Tin tức `/news-list`
1. Header + breadcrumb.
2. Tab lọc: Tất cả · Thông báo · Hóa đơn điện tử · Remote Signing · Chữ ký số · Case study.
3. Lưới >100 bài (thumbnail, tag, ngày) — không phân trang.
4. Footer.

Vấn đề: không có `h1`; tải ~121 ảnh một lần (DOMContentLoaded ~1,96 s); tiêu đề bài VIẾT HOA khó đọc.

### 2.6 Giới thiệu `/introduce`
1. Header + breadcrumb.
2. Hero ảnh tập thể, `h1` "Nền tảng cho doanh nghiệp số".
3. Tab: Về chúng tôi / Lịch sử phát triển.
4. Giá trị cốt lõi: An toàn nhất · Dễ sử dụng · Hỗ trợ tốt nhất.
5. Sứ mệnh (`h1`), Tầm nhìn (`h1`).
6. Giải thưởng & chứng nhận (`h1`): ISO 27001, VNCERT, Sao Khuê…
7. Footer.

Vấn đề: **4 thẻ `h1`**; title trùng trang chủ; dùng chung ảnh nền 995 KB. Đây là nguồn tốt cho dải "giấy phép & chứng nhận" ở trang chủ mới.

### 2.7 `/risk-of-information`
Header, breadcrumb, banner ảnh (chữ in trong ảnh), **vùng nội dung rỗng**, footer. Có link ở footer → trang rỗng công khai.

---

## 3. Lỗi metadata / SEO

| URL | Title | H1 | Description | Canonical | og:image | Ảnh thiếu alt |
|---|---|---|---|---|---|---|
| `/` | OK | 1 nhưng **rỗng** | chung | ❌ | ❌ | 17/55 |
| `/product/*` (10 trang) | OK (ngắn, thiếu thương hiệu) | **0** | **trùng trang chủ** | ❌ | ✅ | ~7/23–25 |
| `/solution` | "Giải pháp" | 1 | **rò `}` cuối chuỗi** | ❌ | ❌ | 13/27 |
| `/support` | OK | 1 | riêng | ❌ | ❌ | 20/47 |
| `/news-list` | "Tin tức" | **0** | riêng | ❌ | ❌ | 7/121 |
| `/introduce` | **trùng trang chủ** | **4** | trùng trang chủ | ❌ | ❌ | 19/47 |
| `/risk-of-information` | **trùng trang chủ** | 1 | trùng trang chủ | ❌ | ❌ | 7/21 |

Tổng hợp:
1. Không trang nào có `<link rel="canonical">`.
2. `h1`: rỗng ở trang chủ, thiếu ở 10 trang SP + tin tức, thừa (4) ở giới thiệu.
3. Description trùng lặp ở ≥12 trang; lỗi template `}` ở `/solution`.
4. Thiếu `og:image` ở các trang chính (chia sẻ Zalo/Facebook không có ảnh).
5. Title trang con không có hậu tố thương hiệu, một số trùng nhau.
6. 15–40% ảnh thiếu `alt`; thông điệp quan trọng nằm trong ảnh.
7. Nhãn ARIA sai (hamburger).

Đề xuất cho bản mới: `metadata` riêng cho từng route (template `%s | Nacencomm`), `alternates.canonical`, `openGraph.images` mặc định, đúng 1 `h1`/trang, mọi `<Image>` có `alt`, JSON-LD `Organization` + `Product`/`FAQPage`, `sitemap.ts` + `robots.ts`.

---

## 4. Tốc độ

| Trang | Thời gian điều hướng | Dung lượng ghi nhận | Tài nguyên nặng nhất |
|---|---|---|---|
| `/` | ~1 221 ms | ~1 047 KB | banner carousel `w=3840` ~130–150 KB/ảnh |
| `/product/chu-ky-so-tu-xa` | ~290 ms | ~514 KB | `product_header_background.png` 482 KB |
| `/product/nen-tang-ky-so` | ~681 ms | ~533 KB | như trên |
| `/product/ca2-co-van` | ~829 ms | ~546 KB | như trên |
| `/product/chu-ky-so-usb-token`, `/hoa-don-dien-tu`, `/ke-khai-…` | 350–440 ms | ~48–49 KB* | (ảnh đã cache) |
| `/solution` | ~277 ms | ~52 KB | — |
| `/support` | ~129 ms | ~1 030 KB | `solution_bg.png` 995 KB |
| `/introduce` | ~476 ms | ~1 032 KB | `solution_bg.png` 995 KB |
| `/news-list` | ~1 955 ms | ~690 KB | ~120 thumbnail |

\* Số nhỏ do ảnh đã nằm trong cache từ trang trước.

Vấn đề chính:
1. PNG nền ~0,5–1 MB không nén → chuyển AVIF/WebP, hoặc thay bằng CSS gradient/SVG.
2. `next/image` tải bản `w=3840` cho banner kể cả trên mobile → thiếu `sizes` đúng.
3. Carousel 8 ảnh lớn ở hero → LCP nặng; bản mới dùng hero chữ HTML + 1 hình minh họa nhẹ.
4. Tin tức tải toàn bộ danh sách → cần phân trang/lazy-load.
5. Lỗi hydration khiến React render lại phía client.

---

## 5. Kết luận cho thiết kế mới
- **Một thông điệp hero bằng chữ HTML**, 2 CTA (đăng ký / tư vấn), thay cho carousel ảnh.
- Trang chủ cần kể đủ câu chuyện: niềm tin (giấy phép CA, ISO 27001, chứng nhận) → nhóm giải pháp → so sánh 3 loại CKS → quy trình 3 bước → số liệu → kiến thức → CTA cuối.
- Thêm Giới thiệu, Tin tức, CTA "Đăng ký" vào header.
- Bảng giá và so sánh dạng HTML responsive, không dùng ảnh.
- Giữ hệ thống nhận diện: xanh thương hiệu (logo ≈ `#0055E6`), font không chân hình học.
- Sửa toàn bộ lỗi SEO ở mục 3 ngay từ khung `metadata` của App Router.

## 6. Ảnh chụp

| Trang | 1440 | 390 |
|---|---|---|
| Trang chủ | `home-1440.png`, `home-1440-full.png` | `home-390.png` |
| Chữ ký số từ xa | `product-remote-signing-1440.png`, `…-1440-full.png` | `product-remote-signing-390.png` |
| Giải pháp | `solution-1440.png`, `solution-1440-full.png` | `solution-390.png` |
| Tin tức | `news-list-1440.png`, `news-list-1440-full.png` | `news-list-390.png` |
