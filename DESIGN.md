# DESIGN.md — Nacencomm Design System

> Nguồn chân lý duy nhất cho màu sắc, kiểu chữ (typography), khoảng cách, bo góc và hiệu ứng.
> Mọi token ở đây được ánh xạ trực tiếp vào `app/globals.css` (`@theme` Tailwind v4 + biến theme shadcn/ui).
> Trạng thái: **Đã chốt & áp dụng** (Hướng Hero A: "Tài liệu đã ký").

---

## 1. Thương hiệu & Định vị
- **Tên thương hiệu:** Nacencomm (CA2 - Nhà cung cấp dịch vụ chứng thực chữ ký số công cộng)
- **Lĩnh vực cốt lõi:** Chữ ký số (Remote Signing, USB Token, HSM), Hóa đơn điện tử, Giải pháp bảo mật & xác thực doanh nghiệp.
- **Phong cách thị giác (Design Style):** **Trust & Authority** kết hợp chi tiết kỹ thuật an ninh mạng (lưới kỹ thuật mờ, mã hash, font mono cho số liệu chứng thư, huy hiệu tuân thủ eIDAS / ISO 27001).
- **Màu chủ đạo:** Electric Blue `#0055E6` (Đồng nhất với biểu tượng chữ N và logo CA2).
- **Logo:** `LOGO.jpg` / `/brand/nacencomm-logo.jpg`.

---

## 2. Hệ màu (Color Tokens & WCAG 2.1 AA Compliance)

Tất cả các cặp màu văn bản / nền đã được kiểm tra đạt chuẩn độ tương phản tối thiểu WCAG AA (văn bản thường ≥ 4.5:1, giao diện & văn bản lớn ≥ 3:1):

| Token CSS | Hex Value | Vai trò & Mục đích sử dụng | Tương phản thực tế |
|---|---|---|---|
| `--primary` | `#0055E6` | Màu thương hiệu chính, nút CTA chính, liên kết, điểm nhấn | Chữ trắng: 6.10:1 (Đạt AA) |
| `--primary-hover` | `#0046BF` | Trạng thái hover của nút chính | Chữ trắng: 7.99:1 (Đạt AA) |
| `--primary-700` | `#003A9E` | Chữ nhấn trên nền tint hoặc viền đậm | Trên nền tint: 9.06:1 (Đạt AAA) |
| `--primary-50` | `#EEF4FF` | Nền tint nhẹ cho badge, thẻ nổi bật, dải so sánh | Tương phản với primary: 5.53:1 |
| `--primary-300` | `#7FA8FF` | Điểm nhấn chữ / viền sáng trên nền tối (Navy) | Trên nền Navy: 7.23:1 (Đạt AA) |
| `--foreground` (`--ink`) | `#0B1A33` | Màu chữ chính (Deep Ink Navy) | Trên nền trắng: 17.36:1 (Đạt AAA) |
| `--muted-foreground` | `#4A5877` | Màu chữ phụ, mô tả ngắn, meta data | Trên trắng: 7.11:1, Surface: 6.68:1 |
| `--background` | `#FFFFFF` | Nền trang chính | |
| `--surface` | `#F5F8FC` | Nền các section xen kẽ (so sánh, quy trình, tin tức) | |
| `--navy` | `#0A1B3D` | Nền banner CTA cuối trang & Footer | Chữ trắng: 16.98:1 (Đạt AAA) |
| `--navy-muted` | `#B4C3DE` | Chữ mô tả phụ trên nền Navy | Trên nền Navy: 9.54:1 (Đạt AAA) |
| `--accent-cyan` | `#5CE1E6` | Điểm nhấn "Đã xác thực" / bảo mật trên nền tối | Trên nền Navy: 10.81:1 (Đạt AAA) |
| `--border` | `#DCE3EE` | Viền ngăn cách thẻ, bảng biểu | Viền trang trí |
| `--input` | `#76849C` | Viền ô nhập liệu (Form input border) | Trên nền trắng: 3.78:1 (Đạt 3:1 UI) |
| `--ring` | `#0055E6` | Viền focus trạng thái bàn phím | 6.10:1 |
| `--success` | `#0B7A4B` | Trạng thái "Hợp lệ", dấu tick an toàn | Trên trắng: 5.39:1 (Đạt AA) |
| `--warning` | `#8A4B00` | Cảnh báo thời hạn chứng thư | Trên nền cam nhạt: 6.24:1 |
| `--destructive` | `#C8102E` | Trạng thái thu hồi / lỗi bảo mật | Trên trắng: 5.88:1 (Đạt AA) |

---

## 3. Hệ thống Typography (Hỗ trợ 100% tiếng Việt)

Ba font chữ Google Fonts tối ưu hóa dấu tiếng Việt (subset `vietnamese`):
1. **Tiêu đề (Headings):** `Plus Jakarta Sans` — Hình học, hiện đại, uy quyền, nét chữ vững chắc cho tổ chức B2B.
2. **Nội dung (Body):** `Be Vietnam Pro` — Thiết kế bản địa hóa chuyên sâu cho dấu tiếng Việt (ẩ, ỗ, ự… không bị cấn dòng).
3. **Kỹ thuật / Mã số (Monospace):** `JetBrains Mono` — Dành cho số serial chứng thư số, mã định danh, SHA-256, dấu thời gian TSA.

### Thang đo tỷ lệ (Type Scale)
- **Display / Hero H1:** `text-4xl sm:text-5xl lg:text-6xl` (36px - 60px), `font-extrabold`, `leading-[1.15]`
- **Section Heading H2:** `text-3xl sm:text-4xl` (30px - 36px), `font-bold`, `leading-tight`
- **Sub-heading H3:** `text-xl sm:text-2xl` (20px - 24px), `font-semibold`
- **Card Title H4:** `text-lg sm:text-xl` (18px - 20px), `font-semibold`
- **Lead Text:** `text-lg sm:text-xl` (18px - 20px), `font-normal`, `leading-relaxed`
- **Body Text:** `text-base` (16px), `font-normal`, `leading-[1.65]`
- **Small / Metadata:** `text-sm` (14px), `font-normal`, `leading-normal`
- **Overline / Technical Tag:** `text-xs font-mono uppercase tracking-wider` (12px)

---

## 4. Bố cục, Lưới & Responsive Breakpoints

- **Max Container:** `max-w-7xl` (1280px) hoặc `max-w-6xl` (1152px) căn giữa (`mx-auto`).
- **Padding an toàn:** `px-4 sm:px-6 lg:px-8`.
- **Thiết bị kiểm thử chuẩn:**
  - `390px` (Mobile)
  - `768px` (Tablet)
  - `1024px` (Laptop / Small Desktop)
  - `1440px` (Large Desktop)

---

## 5. Bo góc, Đổ bóng & Tương tác

- **Bo góc (Border Radius):**
  - Nút & Ô nhập: `rounded-lg` (8px)
  - Thẻ tính năng & Card so sánh: `rounded-xl` (12px)
  - Cụm Hero Mockup & Section lớn: `rounded-2xl` (16px - 20px)
- **Đổ bóng (Box Shadow):**
  - Card tiêu chuẩn: `shadow-sm` kết hợp viền `border border-border`
  - Hover Card: `hover:shadow-md hover:-translate-y-0.5 transition-all duration-200`
- **Tương tác:**
  - `cursor-pointer` cho mọi thành phần tương tác được
  - Trạng thái hover dùng màu chuyển động mượt mà (150ms–200ms)
  - Tuân thủ `prefers-reduced-motion`

---

## 6. Hướng Hero Đã Chọn: Hướng A ("Tài liệu đã ký")
- **Bố cục:** 2 cột (Cột trái: Thông điệp cốt lõi, 2 CTA, cam kết pháp lý; Cột phải: Bản thể hiện thẻ tài liệu điện tử đã ký số chuẩn xác thực HTML/SVG với dấu kiểm xanh, dấu thời gian TSA, thông tin chứng thư CA2).
- **CTA:**
  - Primary CTA: "Đăng ký chữ ký số" (Nút nền xanh đậm `#0055E6`, chữ trắng)
  - Secondary CTA: "Nhận tư vấn giải pháp" (Nút viền bo)
- **Dải bảo chứng:** Đạt chuẩn eIDAS & Nghị định 130/2018/NĐ-CP, Bộ TT&TT cấp phép.
