# Design System Master File — Nacencomm CA2

> **Dự án**: Nacencomm Website Redesign (Chữ ký số, Hóa đơn điện tử, An ninh mật mã & Bảo mật B2B)  
> **Nhóm phân loại**: Cybersecurity Platform & Enterprise B2B SaaS  
> **Phiên bản**: 2.0 (ui-ux-pro-max + MISA patterns benchmark)

---

## 1. Hệ thống Bảng màu Nhận diện (Color System)

| Vai trò (Role) | Mã Hex | Biến CSS | Ứng dụng & Độ tương phản WCAG AA |
| :--- | :--- | :--- | :--- |
| **Primary (Chủ đạo)** | `#0055E6` | `--color-primary` | Nút CTA chính, liên kết trọng tâm, tiêu điểm focus, huy hiệu chính thức. Đạt tỉ lệ **4.56:1** trên nền trắng (Đạt chuẩn WCAG 2.1 AA). |
| **Primary Hover** | `#0046BF` | `--color-primary-hover` | Trạng thái hover cho nút bấm chính (tương phản 5.8:1 trên nền trắng). |
| **Primary Soft** | `#EEF4FF` | `--color-primary-soft` | Nền icon, badge trạng thái, thẻ highlight, bảng tính năng khuyên dùng. |
| **Dark Navy** | `#0A1B3D` | `--color-navy` | Khối Hero tối / chân trang Footer, thẻ nhận diện bảo mật uy tín. Đạt **15.6:1** với chữ trắng (Đạt chuẩn WCAG 2.1 AAA). |
| **Dark Navy Deep** | `#060E1F` | `--color-navy-deep` | Nền sâu cho hero gradient và hiệu ứng mật mã bảo vệ. |
| **Accent Cyan** | `#5CE1E6` | `--color-accent-cyan` | Đường line viền công nghệ, chỉ số số liệu nổi bật, tia quét bảo mật trên nền Dark Navy (**12.8:1** trên nền Navy). |
| **Background (Nền sáng)**| `#FFFFFF` | `--color-background` | Nền trang tổng thể, các khối nội dung đọc bài. |
| **Surface (Nền phụ)** | `#F5F8FC` | `--color-surface` | Nền phân cách giữa các section, bảng giá dịch vụ, nền form biểu mẫu. |
| **Text Primary** | `#0A1B3D` | `--color-text` | Văn bản tiêu đề và thân bài chính (tương phản 15.6:1 trên trắng). |
| **Text Muted** | `#4B5565` | `--color-text-muted` | Văn bản phụ chú, mô tả ngắn, overline (tương phản 4.62:1 trên trắng - Đạt AA). |
| **Border / Stroke** | `#E2E8F0` | `--color-border` | Đường kẻ viền thẻ, phân tách hàng bảng giá, input viền ngoài. |
| **Success** | `#16A34A` | `--color-success` | Biểu tượng checkmark tuân thủ pháp lý, chứng thư còn hiệu lực. |
| **Warning / Demo** | `#D97706` | `--color-warning` | Nhãn cảnh báo môi trường demo, bản nháp giao diện. |

---

## 2. Hệ Thống Typography (Đầy đủ Dấu Tiếng Việt)

- **Heading Font**: `Plus Jakarta Sans` (Sans-serif, hình khối học hiện đại, phong cách Enterprise SaaS quốc tế, hỗ trợ đầy đủ subset `vietnamese` và `latin-ext`).
- **Body Font**: `Be Vietnam Pro` (Sans-serif, được thiết kế tối ưu riêng biệt cho dấu thanh tiếng Việt: các dấu hỏi, ngã, nặng, sắc không bị dính nét, khoảng cách dòng thoáng đãng).
- **Monospace Font**: `JetBrains Mono` (Hiển thị Mã số thuế, Số serial chứng thư số công cộng, Thuật toán băm SHA-256, RSA 2048-bit).

```css
@import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');
```

| Cấp bậc (Hierarchy) | Font Family | Size / Line-height | Weight | Ứng dụng |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Hero H1**| Plus Jakarta Sans | `48px - 56px` / 1.15 | 800 (Extrabold) | Thông điệp duy nhất tại Hero |
| **Section H2** | Plus Jakarta Sans | `32px - 38px` / 1.25 | 700 (Bold) | Tiêu đề các khối section chính |
| **Card / Item H3** | Plus Jakarta Sans | `20px - 24px` / 1.35 | 700 (Bold) | Tiêu đề sản phẩm, thẻ giải pháp, bảng giá |
| **Sub-heading H4** | Plus Jakarta Sans | `16px - 18px` / 1.4 | 600 (Semibold) | Tiêu đề nhóm tính năng, FAQ |
| **Body Large** | Be Vietnam Pro | `16px - 18px` / 1.6 | 400 / 500 | Đoạn văn mở đầu hero, giới thiệu giải pháp |
| **Body Normal** | Be Vietnam Pro | `14px - 15px` / 1.6 | 400 (Regular) | Toàn bộ nội dung mô tả, bảng biểu |
| **Small / Caption** | Be Vietnam Pro | `12px - 13px` / 1.5 | 500 / 600 | Nhãn badge, breadcrumb, footnote pháp lý |
| **Code / Data** | JetBrains Mono | `13px - 14px` / 1.5 | 500 (Medium) | MST, Số hiệu giấy phép, Serial X.509 |

---

## 3. Khoảng cách & Lưới Bố cục (Spacing & Grid)

- **Container Max-width**: `1280px` (`max-w-7xl`), căn giữa với padding lề `px-4 sm:px-6 lg:px-8`.
- **Hệ số Spacing**:
  - `space-xs`: `4px` (Khoảng cách giữa icon và nhãn nhỏ)
  - `space-sm`: `8px` (Khoảng cách trong tag/badge, inline text)
  - `space-md`: `16px` (Padding thẻ nhỏ, gap danh sách)
  - `space-lg`: `24px` (Padding thẻ card sản phẩm, khoảng cách form)
  - `space-xl`: `32px` (Khoảng cách giữa các cột trong grid)
  - `space-2xl`: `48px - 64px` (Khoảng cách giữa các section trên mobile/tablet)
  - `space-3xl`: `80px - 96px` (Khoảng cách chuẩn giữa các section trên desktop)

---

## 4. Hiệu ứng Thị giác (Visual Effects & Glassmorphism)

- **Nguyên tắc tiết chế**: **Chỉ áp dụng Glassmorphism ở Hero và Thẻ số liệu/tài liệu ký số**, không lạm dụng trên toàn trang để đảm bảo tốc độ tải và tính uy tín của cơ quan chứng thực CA.
- **Glassmorphism Dark (Hero / Data Card trên nền tối)**:
  ```css
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.3);
  ```
- **Glassmorphism Light (Thẻ số liệu trên nền sáng)**:
  ```css
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: 0 4px 20px -2px rgba(0, 85, 230, 0.06);
  ```

---

## 5. Quy chuẩn Thành phần Giao diện (Components)

### 5.1. Nút bấm (Buttons)
- **Primary Button (CTA chính)**: Nền `#0055E6`, chữ trắng `#FFFFFF`, bo góc `8px`, padding `12px 24px`, font weight 600, hiệu ứng hover đổi màu `#0046BF` và nâng nhẹ `translateY(-1px)`, bóng đổ `shadow-md shadow-primary/20`.
- **Secondary Button (CTA phụ)**: Nền trong suốt hoặc trắng, viền `1.5px solid #0055E6` (trên nền sáng) hoặc viền trắng mờ (trên nền tối), chữ `#0055E6` hoặc trắng, bo góc `8px`.
- **Focus Ring**: `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2` bắt buộc cho tất cả phần tử tương tác bàn phím.

### 5.2. Thẻ Dịch vụ & Bảng giá (Cards & Pricing)
- Thẻ tiêu chuẩn: Nền trắng `#FFFFFF`, viền mờ `#E2E8F0`, bo góc `16px`, shadow nhẹ.
- Thẻ Khuyên dùng (Popular Package): Viền đôi hoặc viền `#0055E6`, dải ruy-băng `GÓI KHUYÊN DÙNG`, bóng đổ xanh thương hiệu `shadow-xl shadow-primary/10`.

---

## 6. Danh sách Điều Cấm (Anti-patterns & Negative Guidelines)

1. **Tuyệt đối KHÔNG dùng màu gradient AI tím/hồng (Purple/Pink AI Slop)**: Doanh nghiệp an ninh mạng và chữ ký số CA2 cần sự trang trọng, pháp lý và bảo mật cao độ; giữ bảng màu nhất quán giữa Xanh dương `#0055E6`, Cyan và Dark Navy.
2. **KHÔNG dùng icon emoji làm biểu tượng tính năng**: Bắt buộc dùng icon vector đơn sắc từ Lucide React / Heroicons với kích thước và nét viền đồng nhất (`1.5px` - `2px`).
3. **KHÔNG giấu thông tin pháp lý**: Giấy phép Bộ TT&TT số 414/GP-BTTTT, chứng chỉ tiêu chuẩn và quy chế CP/CPS phải được hiển thị rõ ràng tại chân trang và dải huy hiệu tin cậy.
4. **KHÔNG để chữ tương phản dưới 4.5:1**: Mọi chữ thường trên website bắt buộc vượt qua bài test WCAG 2.1 AA.
5. **KHÔNG lạm dụng hiệu ứng animation chuyển động quá mức**: Giữ chuyển động nhẹ nhàng (150ms - 300ms cubic-bezier), tôn trọng thuộc tính `prefers-reduced-motion`.
6. **KHÔNG sao chép văn bản, hình ảnh nhận diện của MISA**: Chỉ học hỏi cấu trúc luồng chuyển đổi (2 CTA, dải số liệu, bảng giá theo thời hạn) nhưng toàn bộ ngôn từ, mockup và phong cách hình ảnh thuộc bản quyền thương hiệu Nacencomm CA2.
