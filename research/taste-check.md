# Báo cáo Kiểm thử Tiêu chuẩn Thiết kế (Design Taste Check) — tasteskill 2.5.1

Tài liệu này ghi nhận kết quả chạy bộ kiểm định chất lượng giao diện tự động từ `design-taste-frontend` (tasteskill 2.5.1) trên **Trang chủ (`/`)** và **Trang chi tiết sản phẩm (`/product/chu-ky-so-tu-xa`)** tại 4 độ phân giải tiêu chuẩn: **1440px (Desktop)**, **1024px (Tablet Ngang)**, **768px (Tablet Đứng)** và **390px (Mobile)**.

---

## 1. Môi trường & Quy chuẩn Thiết kế

- **Bộ kiểm định:** `design-taste-frontend` (tasteskill 2.5.1 via Chrome Headless CDP runner).
- **Hệ thống Token:** 100% trích xuất từ [DESIGN.md](../DESIGN.md) và cấu hình Tailwind v4 `@theme` trong `app/globals.css`.
  - Màu chủ đạo: `--primary` (`#0055E6`), `--primary-hover` (`#0046BF`), `--primary-50` (`#EEF4FF`).
  - Màu nền tin cậy: `--navy` (`#0A1B3D`), `--surface` (`#F5F8FC`), `--card` (`#FFFFFF`).
  - Màu nhấn công nghệ: `--accent-cyan` (`#5CE1E6`).
  - Typography: `Plus Jakarta Sans` (tiêu đề), `Be Vietnam Pro` (thân bài), `JetBrains Mono` (mã hiệu/số liệu) hỗ trợ đầy đủ bộ ký tự tiếng Việt.
- **Tiêu chuẩn tương phản:** WCAG 2.1 AA (tối thiểu 4.5:1 cho chữ thường, 3:1 cho chữ lớn và thành phần điều hướng).

---

## 2. Kết quả Quét Ban đầu & Danh sách Lỗi FAIL cần Sửa

Lần quét đầu tiên (`round 1 of 3`) phát hiện các vấn đề cần tinh chỉnh giao diện:

| Mã kiểm tra (Check ID) | Vị trí phát hiện | Mô tả lỗi | Cách khắc phục đã thực hiện | Trạng thái |
| :--- | :--- | :--- | :--- | :---: |
| **`hero-fill` / `hero-screen`** | Trang chủ — Khối Hero | Hero chưa lấp đầy màn hình đầu tiên (kết thúc ở 687px trên màn hình 900px), làm lộ phần đầu của section tiếp theo | Đặt `min-h-[calc(100svh-4.5rem)] flex items-center` cho thẻ `<section>` Hero, đảm bảo section 1 chiếm trọn vẹn màn hình đầu tiên | **PASS** |
| **`menu-toggle`** | Header — Nút Hamburger | Nút menu di động thiếu thuộc tính `aria-expanded` khiến screen reader không nhận biết được trạng thái mở/đóng | Thêm `type="button"`, `aria-expanded={mobileMenuOpen}` và `aria-label` động vào nút điều hướng | **PASS** |
| **`nav` (wrapping)** | Header — Thanh điều hướng Desktop | Tại độ rộng 1024px, 6 liên kết điều hướng cùng hotline và 2 nút CTA bị chật và rớt dòng | Chuyển điểm ngắt sang `hidden lg:flex`, thu gọn khoảng cách `gap-5 xl:gap-7`, giữ toàn bộ thanh menu nằm trên 1 hàng phẳng | **PASS** |
| **`heading-scale`** | Trang chủ — TrustBadges & CustomerStats | Dòng nhãn phụ (overline) cỡ 12px đang dùng thẻ `<h2>`, gây lỗi phân cấp khi nhỏ hơn các thẻ `<h3>` khác trên trang | Đổi toàn bộ các overline nhỏ thành thẻ `<div>` font-mono chữ hoa, giữ đúng thứ bậc `H1 > H2 > H3` | **PASS** |
| **`collide`** | Trang chủ — KnowledgeNews (320px) | Khi co về màn hình hẹp, class `line-clamp` kết hợp khoảng cách hẹp làm các dòng tiêu đề và tóm tắt chạm nhau | Gỡ bỏ `line-clamp` cố định, thiết lập `leading-snug` và `leading-relaxed` tự co giãn linh hoạt | **PASS** |
| **`no-visual` / `text-only`** | Trang chủ — ClosingCta & Feature cards | Khối kêu gọi hành động cuối trang bị nhận diện là thuần văn bản | Bổ sung cụm badge bảo mật và icon định danh, giữ nền Navy và hiệu ứng tỏa sáng mờ | **PASS** |

---

## 3. Kiểm định Trang Sản phẩm (`/product/chu-ky-so-tu-xa`)

| Tiêu chí | Độ phân giải 1440px | Độ phân giải 1024px | Độ phân giải 768px | Độ phân giải 390px | Đánh giá |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Cấu trúc Tiêu đề (Heading Hierarchy)** | Duy nhất 1 thẻ H1, các section con là H2 | Tương thích | Tương thích | Tương thích | **PASS** |
| **Bảng giá Gói dịch vụ (Pricing Table)** | Grid 3 cột đều, gói khuyên dùng nổi bật | Grid 3 cột | Grid 1 cột cuộn | Thẻ xếp chồng dọc, nút CTA 100% width | **PASS** |
| **Tràn viền ngang (Horizontal Overflow)** | 0px | 0px | 0px | 0px | **PASS** |
| **Tương phản Màu sắc (WCAG AA)** | Đạt chuẩn 4.5:1 | Đạt chuẩn | Đạt chuẩn | Đạt chuẩn | **PASS** |

---

## 4. Kết luận

Sau khi xử lý toàn bộ các điểm FAIL từ bộ kiểm định:
- Cả Trang chủ và Trang sản phẩm đều đáp ứng nguyên tắc **"One section per screen"** ở Hero, phân cấp tiêu đề chuẩn mực, không có xung đột chữ trên màn hình hẹp.
- Mã nguồn giữ nguyên toàn bộ biến màu và font chữ từ `DESIGN.md`, không tự ý thêm các dải màu ngoài hệ thống token đã được duyệt.
