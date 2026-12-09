# DESIGN.md — Nacencomm Design System

> **Dự án**: Thiết kế lại website Nacencomm (`nacencomm.vn`)  
> **Định vị**: Nhà cung cấp dịch vụ chứng thực chữ ký số công cộng (CA2), hóa đơn điện tử và an ninh mật mã doanh nghiệp  
> **Nhóm giải pháp**: Cybersecurity Platform & Enterprise B2B SaaS  
> **Nguồn chân lý**: Nguồn chân lý duy nhất cho màu sắc, kiểu chữ (typography), khoảng cách, thành phần giao diện và danh sách điều cấm.  
> **Ánh xạ kỹ thuật**: Mọi token được ánh xạ trực tiếp vào `app/globals.css` (`@theme` Tailwind v4 + biến theme shadcn/ui) và bộ font Next.js Google Fonts tại `app/layout.tsx`.  
> **Hướng Hero chính thức**: **Hướng 1 — "Tài liệu đã ký & Bằng chứng Toàn vẹn"** (Document Proof & High-Trust Mockup).

---

## 1. Thương hiệu & Định vị (Brand & Positioning)

- **Tên thương hiệu**: Nacencomm (CA2 — Tổ chức cung cấp dịch vụ chứng thực chữ ký số công cộng).
- **Lĩnh vực cốt lõi**: Chữ ký số từ xa (Remote Signing), USB Token, HSM ký số tập trung, Hóa đơn điện tử và Dịch vụ chứng thực văn bản điện tử an toàn.
- **Phong cách thị giác (Design Aesthetic)**: **Enterprise Security & High Trust** — Giao diện tinh gọn, sắc sảo, đĩnh đạc; kết hợp yếu tố công nghệ an ninh mạng (lưới kỹ thuật mờ, mã băm SHA-256, số serial X.509, huy hiệu tuân thủ pháp lý theo chuẩn eIDAS / Nghị định 130/2018/NĐ-CP).
- **Màu chủ đạo**: Electric Blue `#0055E6` (tượng trưng cho tính bảo mật, tin cậy và sự chính trực của tổ chức chứng thực chữ ký số).
- **Nguyên tắc cốt lõi**:
  1. *Trust First*: Mọi con số, giấy phép và thông tin pháp lý phải minh bạch, có cơ sở xác thực.
  2. *Performance & Contrast*: Tương phản đạt tối thiểu chuẩn WCAG 2.1 AA; điểm Lighthouse hiệu năng và trợ năng cao.
  3. *Zero AI-Slop*: Không dùng hiệu ứng màu gradient hồng/tím vô nghĩa, không nhồi nhét popup làm phiền người dùng.

---

## 2. Hệ Màu & Bảng Độ Tương Phản (Color System & WCAG 2.1 AA)

Mọi cặp màu văn bản / nền đều được đối chiếu theo tiêu chuẩn WCAG 2.1 AA (chữ thường ≥ 4.5:1, chữ lớn ≥ 3:1, thành phần điều khiển UI ≥ 3:1).

### 2.1. Bảng mã màu & Biến CSS

| Vai trò (Role) | Token CSS / Tailwind | Hex Code | Ứng dụng cụ thể | Độ tương phản thực tế |
| :--- | :--- | :--- | :--- | :--- |
| **Primary (Chủ đạo)** | `--primary` / `bg-primary` | `#0B5FFF` | Nút CTA chính, liên kết trọng tâm, huy hiệu bản quyền | Trên trắng: **5.13:1** (Đạt AA) |
| **Primary Hover** | `--primary-hover` | `#004FE6` | Trạng thái hover của nút bấm chính | Trên trắng: **6.85:1** (Đạt AA) |
| **Primary 700** | `--primary-700` | `#0847C2` | Chữ nhấn trên nền sáng hoặc tint, viền nút phụ | Trên nền tint `#EEF4FF`: **8.20:1** (AAA) |
| **Primary Soft** | `--primary-50` | `#EEF4FF` | Nền tag, badge trạng thái, thẻ highlight, hàng so sánh | Tương phản với `--primary`: **5.13:1** |
| **Primary 300** | `--primary-300` | `#7FA8FF` | Chữ nhấn / viền sáng trên nền tối (Dark Navy) | Trên nền Dark Navy: **7.23:1** (Đạt AA) |
| **Dark Navy** | `--navy` | `#0A1B3D` | Nền banner CTA cuối trang, khối Footer, thanh trạng thái an ninh | Chữ trắng trên Navy: **16.98:1** (Đạt AAA) |
| **Accent Cyan** | `--accent-cyan` | `#19C2D8` | Điểm nhấn "Đã xác thực", đường quét FaceID/PIN | Trên nền Dark Navy: **7.88:1** (Đạt AAA) |
| **Accent Green** | `--success` / `--accent-green` | `#12A56B` | Dấu "ĐÃ KÝ SỐ" hợp lệ, con dấu niêm phong | Trên trắng: **3.17:1** (UI Badge / Large Text) |
| **Accent Violet** | `--accent-violet` | `#6C4DFF` | Điểm nhấn vi mô (rất ít) | Tỷ lệ dùng < 2% |
| **Paper / Surface** | `--surface` / `--paper` | `#F6F8FC` | Nền các section xen kẽ, thẻ phụ | Tách biệt section không gây chói mắt |
| **Border** | `--border` | `#DBE4F0` | Đường kẻ viền thẻ, phân cách hàng bảng giá | Tách bạch thị giác |
| **Input Border** | `--input` | `#64748B` | Viền ô nhập form biểu mẫu (Form input border) | Trên nền trắng: **4.68:1** (Đạt chuẩn WCAG AA) |
| **Focus Ring** | `--ring` | `#0B5FFF` | Viền focus trạng thái bàn phím (`focus-visible`) | **5.13:1** |
| **Success** | `--success` | `#0B7A4B` | Dấu niêm phong hợp lệ, checkmark tuân thủ pháp luật | Trên trắng: **5.39:1** (Đạt AA) |
| **Warning / Demo** | `--warning` | `#8A4B00` | Nhãn cảnh báo, thông báo môi trường demo minh họa | Trên nền cam nhạt `#FEF3C7`: **6.24:1** |
| **Destructive** | `--destructive` | `#C8102E` | Trạng thái lỗi bảo mật, chứng thư bị thu hồi | Trên trắng: **5.88:1** (Đạt AA) |

---

## 3. Hệ Thống Kiểu Chữ (Typography & 100% Vietnamese Support)

Bộ 3 font chữ được tích hợp trực tiếp qua `next/font/google`, tối ưu hóa phân đoạn ký tự `vietnamese` và `latin-ext`, đảm bảo không lỗi font, không vỡ dấu hay cấn dòng:

1. **Font Tiêu Đề (Headings)**: `Be Vietnam Pro` (Weights 600, 700, 800) — Đảm bảo 100% hiển thị hoàn hảo dấu tiếng Việt (hỏi, ngã, sắc, huyền, nặng) không lỗi cấn dấu hay lỗi glyph font hiển thị.
2. **Font Thân Bài (Body)**: `Be Vietnam Pro` (Weights 400, 500, 600) — Bản địa hóa chuyên sâu cho tiếng Việt; dấu căn chỉnh chuẩn chỉ, dễ đọc trên mọi độ phân giải màn hình.
3. **Font Kỹ Thuật (Monospace)**: `JetBrains Mono` — Dành riêng cho Mã số thuế (MST), Số serial chứng thư số công cộng X.509, Thuật toán băm SHA-256, Dấu thời gian TSA RFC 3161.

### Thang đo tỷ lệ (Type Scale Hierarchy)

```
Display H1:   36px - 60px (leading 1.15) — Plus Jakarta Sans 800 (Extrabold)
Section H2:   30px - 38px (leading 1.25) — Plus Jakarta Sans 700 (Bold)
Card H3:      20px - 24px (leading 1.35) — Plus Jakarta Sans 700 (Bold)
Sub H4:       16px - 18px (leading 1.40) — Plus Jakarta Sans 600 (Semibold)
Body Large:   16px - 18px (leading 1.60) — Be Vietnam Pro 400/500
Body Normal:  14px - 16px (leading 1.65) — Be Vietnam Pro 400 (Regular)
Caption:      12px - 13px (leading 1.50) — Be Vietnam Pro 500/600
Code / Data:  12px - 14px (leading 1.50) — JetBrains Mono 500 (Medium)
```

| Cấp bậc | Lớp CSS (Tailwind) | Cỡ chữ / Line-height | Độ đậm | Ứng dụng |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Hero H1** | `text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15]` | `36px - 60px` | 800 | Tiêu đề chính độc nhất tại Hero |
| **Section H2** | `text-3xl sm:text-4xl font-bold leading-tight` | `30px - 38px` | 700 | Tiêu đề các khối nội dung lớn |
| **Card Title H3** | `text-xl sm:text-2xl font-bold leading-snug` | `20px - 24px` | 700 | Tiêu đề gói cước, giải pháp, bài viết |
| **Sub-heading H4** | `text-base sm:text-lg font-semibold` | `16px - 18px` | 600 | Tiêu đề nhóm tính năng, FAQ |
| **Body Large** | `text-lg sm:text-xl font-normal leading-relaxed` | `18px - 20px` | 400 | Đoạn văn mở đầu hero, lead quote |
| **Body Standard** | `text-base font-normal leading-[1.65]` | `16px` | 400 | Toàn bộ văn bản mô tả, giải thích |
| **Small / Metadata** | `text-sm font-normal leading-normal` | `14px` | 400 | Ngày đăng, tác giả, ghi chú phụ |
| **Overline Badge** | `text-xs font-mono uppercase tracking-wider` | `12px` | 600 | Nhãn định danh ("CA2", "GIẤY PHÉP 414") |
| **Code / Serial** | `font-mono text-xs sm:text-sm font-medium` | `12px - 14px` | 500 | Chuỗi SHA-256, Serial X.509, MST |

---

## 4. Khoảng Cách & Lưới Bố Cục (Spacing & Grid Layout)

- **Container chuẩn**: `max-w-7xl` (1280px), căn giữa tự động với `mx-auto`.
- **Lề an toàn (Padding an toàn)**: `px-4 sm:px-6 lg:px-8`.
- **Thang đo khoảng cách (Spacing Scale)**:
  - `space-xs`: `4px` — Khoảng cách giữa icon và chữ nhỏ
  - `space-sm`: `8px` — Khoảng cách nội bộ trong badge, pill, tag
  - `space-md`: `16px` — Padding thẻ con, gap danh sách rút gọn
  - `space-lg`: `24px` — Padding thẻ card dịch vụ, khoảng cách form nhập liệu
  - `space-xl`: `32px` — Khoảng cách giữa các cột trong lưới 2-3 cột
  - `space-2xl`: `48px - 64px` — Khoảng cách giữa các section trên mobile/tablet
  - `space-3xl`: `80px - 96px` — Khoảng cách chuẩn giữa các section trên desktop
- **4 Viewport kiểm thử chuẩn bắt buộc**:
  - `390px` — Mobile tiêu chuẩn (iPhone 12/13/14)
  - `768px` — Tablet dọc (iPad Mini)
  - `1024px` — Laptop nhỏ / Tablet ngang
  - `1440px` — Desktop tiêu chuẩn

---

## 5. Quy Chuẩn Thành Phần & Hiệu Ứng (Components & Effects)

### 5.1. Nút bấm (Buttons)
- **Primary Button (CTA chính)**:
  - Nền `#0055E6`, chữ trắng `#FFFFFF`, bo góc `rounded-lg` (8px).
  - Hover: nền `#0046BF`, nâng nhẹ `-translate-y-0.5`, bóng đổ `shadow-md shadow-primary/20`.
  - Phím Tab: `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`.
- **Secondary Button (CTA phụ)**:
  - Nền trong suốt hoặc trắng, viền `1.5px solid #0055E6`, chữ `#0055E6`.
  - Trên nền tối Dark Navy: viền trắng mờ `border-white/30`, chữ trắng.
  - Hover: nền `#EEF4FF` (trên nền sáng) hoặc `bg-white/10` (trên nền tối).

### 5.2. Thẻ Dịch Vụ & Bảng Giá (Cards & Pricing)
- **Thẻ tiêu chuẩn**: Nền trắng `#FFFFFF`, viền `border border-border`, bo góc `rounded-xl` (12px), `shadow-sm`.
- **Thẻ khuyên dùng (Featured / Popular)**: Viền đậm `border-2 border-primary`, gắn nhãn `GÓI KHUYÊN DÙNG` ở đầu thẻ, đổ bóng nổi bật `shadow-lg shadow-primary/10`.
- **Bo góc**:
  - Nút, Input: `rounded-lg` (8px)
  - Thẻ card, Bảng giá: `rounded-xl` (12px)
  - Hero Mockup, Modal lớn: `rounded-2xl` (16px - 20px)

### 5.3. Hiệu ứng Kính Mờ Kỹ Thuật (Glassmorphism Rules)
> [!IMPORTANT]
> **Nguyên tắc tiết chế**: Chỉ áp dụng Glassmorphism ở **Hero và Thẻ số liệu/tài liệu ký số**, tuyệt đối không phủ kính mờ toàn trang làm giảm khả năng đọc và làm nặng DOM.

- **Dark Glass (Khối tài liệu ký số / thẻ kỹ thuật trên nền Navy)**:
  ```css
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.35);
  ```
- **Light Glass (Thẻ số liệu trên nền sáng)**:
  ```css
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(220, 227, 238, 0.8);
  box-shadow: 0 4px 20px -2px rgba(0, 85, 230, 0.06);
  ```

---

## 6. Hướng Hero Đã Chọn: Hướng 1 ("Tài liệu đã ký & Bằng chứng Toàn vẹn")

Hướng 1 tập trung tối đa vào **sự tin cậy (Trust & Proof)** bằng cách trực quan hóa ngay lập tức thành phẩm của dịch vụ: Một tài liệu số đã được ký số hợp pháp với đầy đủ bằng chứng pháp lý và mật mã học.

```
+-------------------------------------------------------------------------------+
| [Hero Hướng 1: Bố cục 2 cột Desktop / Xếp dọc Mobile]                         |
|                                                                               |
| COT TRAI (Thông điệp & Chuyển đổi)       COT PHAI (Mockup Tài liệu đã ký)    |
| +--------------------------------------+ +----------------------------------+ |
| | [Badge: CA2 - CẤP PHÉP BỞI BỘ TT&TT] | | [THE TAI LIEU GIAO DICH SO]      | |
| |                                      | | Hóa đơn / Hợp đồng kinh tế       | |
| | H1: Chữ ký số hợp pháp, an toàn      | | -------------------------------- | |
| |     cho mọi giao dịch số doanh nghiệp| | [CON DAU DIEN TU CA2]            | |
| |                                      | | [x] ĐÃ KÝ SỐ HỢP LỆ              | |
| | Body: Ký số từ xa (Remote Signing),  | | Người ký: CÔNG TY TNHH ABC       | |
| | USB Token & HSM chuẩn Nghị định 130  | | MST: 0100000000                  | |
| | và eIDAS. Tích hợp ERP/hóa đơn trong | | Dấu thời gian TSA: RFC 3161      | |
| | 15 phút.                             | | Serial: 00 00 00 ... (Minh họa)  | |
| |                                      | | Thuật toán: SHA-256 with RSA     | |
| | [CTA 1: Đăng ký chữ ký số] (Primary) | | -------------------------------- | |
| | [CTA 2: Xem bảng so sánh] (Outline)  | | [Nhãn: MẪU MINH HỌA GIAO DIỆN]   | |
| |                                      | +----------------------------------+ |
| | Trust Strip: Giấy phép 414/GP-BTTTT  |                                      |
| | ISO 27001 | Hỗ trợ 24/7 | 100% Pháp lý|                                     |
| +--------------------------------------+                                      |
+-------------------------------------------------------------------------------+
```

### 6.1. Bố cục chi tiết
- **Desktop (1440px / 1024px)**: Lưới 2 cột bất đối xứng (`lg:grid-cols-12`), Cột trái chiếm 7 phần (nội dung & CTA), Cột phải chiếm 5 phần (Mockup tài liệu nổi bật).
- **Mobile (390px) & Tablet (768px)**: Xếp dọc theo thứ tự: Overline Badge -> Tiêu đề H1 -> Đoạn dẫn -> Cụm 2 CTA ngang hàng -> Dải vi bằng pháp lý -> Khối Mockup thẻ tài liệu.

### 6.2. Cấu trúc Cột Trái (Content & Action)
1. **Overline Badge**: `inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-mono uppercase tracking-wider font-semibold` với nội dung `"DỊCH VỤ CHỨNG THỰC CHỮ KÝ SỐ CÔNG CỘNG CA2"`.
2. **Tiêu đề H1**: Font `Plus Jakarta Sans`, extrabold, nhấn màu xanh `#0055E6` ở cụm từ trọng tâm `"mọi giao dịch số"`.
3. **Đoạn dẫn (Body Lead)**: Giới thiệu rõ ràng năng lực Remote Signing, USB Token, HSM và tính sẵn sàng tích hợp với hóa đơn điện tử, hải quan, thuế, bảo hiểm xã hội.
4. **Cụm 2 CTA phân vai rõ ràng**:
   - CTA chính: Nút "Đăng ký chữ ký số" (dẫn đến luồng báo giá/tư vấn).
   - CTA phụ: Nút "Xem bảng so sánh gói cước" (cuộn mượt xuống bảng so sánh công nghệ).
5. **Dải bảo chứng micro-trust**: Biểu tượng tick xanh kèm các cam kết: *"Giấy phép 414/GP-BTTTT"*, *"Chuẩn eIDAS & NĐ 130"*, *"Hỗ trợ kỹ thuật 24/7"*.

### 6.3. Cấu trúc Cột Phải (Interactive Signed Document Mockup)
1. Thẻ tài liệu giả lập nền trắng sắc nét với góc gập tài liệu kỹ thuật số, viền mờ `border-border` và bóng đổ đa tầng.
2. Dấu niêm phong điện tử màu xanh lá (`#0B7A4B`) với biểu tượng khiên bảo mật (`ShieldCheck`), nhãn `"CHỨNG THƯ SỐ HỢP LỆ"`.
3. Bảng dữ liệu chứng thực bằng font `JetBrains Mono`:
   - Tổ chức chứng thực: `Nacencomm CA2 Root CA`
   - Thuật toán băm: `SHA-256 with RSA 2048-bit`
   - Dấu thời gian TSA: `RFC 3161 Compliant`
   - Số Serial: `00:00:00:00:00:00:00:00` (giá trị giả lập hiển nhiên)
4. Nhãn đính kèm bắt buộc: `"MẪU MINH HỌA GIAO DIỆN KÝ SỐ"` nhằm minh bạch tuyệt đối, tránh hiểu nhầm với chứng thư thật.

---

## 7. Danh Sách Điều Cấm (Anti-Patterns & Prohibitions)

Đây là các quy tắc bắt buộc mọi lập trình viên và AI agent phải tuân thủ nghiêm ngặt trong toàn bộ dự án:

1. 🚫 **TUYỆT ĐỐI KHÔNG dùng dải màu gradient tím/hồng vô nghĩa (AI Slop Gradients)**:
   - Nacencomm là dịch vụ an ninh mạng và chữ ký số được Bộ Thông tin & Truyền thông cấp phép. Giao diện phải toát lên sự đĩnh đạc, vững chắc.
   - Bảng màu chỉ xoay quanh: Xanh dương `#0055E6`, Dark Navy `#0A1B3D`, Accent Cyan `#5CE1E6` và nền sáng `#FFFFFF`/`#F5F8FC`.
2. 🚫 **KHÔNG dùng icon emoji (😀, 🚀, 💡, 🔥, ⭐...)**:
   - Mọi icon trên toàn trang bắt buộc dùng icon vector chuẩn từ thư viện `lucide-react`.
   - Độ dày nét (stroke width) phải đồng nhất (`1.5px` hoặc `2px`), kích thước chuẩn (`16px`, `20px`, `24px`).
3. 🚫 **KHÔNG để chữ có độ tương phản dưới chuẩn WCAG 2.1 AA (4.5:1)**:
   - Nghiêm cấm dùng chữ xám nhạt (`#9CA3AF`, `#CBD5E1`) trên nền trắng.
   - Mọi văn bản phụ phải dùng tối thiểu `--muted-foreground` (`#4A5877`), đạt tương phản trên `6.5:1`.
4. 🚫 **KHÔNG nhồi nhét form dài trực tiếp vào Hero**:
   - Học tập kinh nghiệm từ MISA meInvoice: nhúng form dài vào Hero khiến trang bị kéo dài quá mức và làm giảm điểm LCP di động.
   - Form báo giá 3 bước được đặt tại trang riêng (`/quote`) hoặc khối liên hệ chuyên biệt.
5. 🚫 **KHÔNG dùng widget nổi chồng chéo che màn hình Mobile (390px)**:
   - Không đặt quá nhiều nút nổi (Zalo, Chat, Call, Banner) cùng lúc che khuất nội dung đọc trên điện thoại.
   - Thanh dock hỗ trợ phải gọn gàng, có nút thu nhỏ hoặc chỉ hiện hotline cố định.
6. 🚫 **KHÔNG tự ý bịa đặt số liệu hoặc giả mạo con số thực tế**:
   - Mọi con số (số khách hàng, số lượt ký, uptime) phải được lấy từ nguồn chính thức tại `research/claims-register.md`.
   - Bất kỳ thông số nào chưa có nguồn chính thức phải ghi nhãn `TODO xác nhận` trong mã nguồn và ẩn khỏi giao diện khách hàng.
7. 🚫 **KHÔNG commit file chứa bí mật (.env, .env.local, API keys, tokens)**:
   - Tuân thủ quy định bảo mật trong `AGENTS.md`. Chỉ sử dụng `.env.example` với các giá trị mẫu rỗng.
8. 🚫 **KHÔNG sao chép nguyên bản nội dung, hình ảnh của MISA hay bên thứ ba**:
   - Chỉ tham khảo mô hình tổ chức thông tin (2 CTA, dải bảo chứng, bảng giá phân tầng). Toàn bộ nội dung, hình ảnh, văn phong thuộc bản quyền Nacencomm.

---

## 8. Khối Khách hàng, Đối tác & Giải thưởng (Trust Ecosystem & Awards)

- **Phong cách thị giác**: Enterprise SaaS + Cyber Security, nền sáng (`bg-gradient-to-b from-white via-surface/40 to-white`), thẻ logo viền mảnh (`border border-slate-200/90`), shadow siêu nhẹ (`shadow-2xs`), tối giản cao cấp, không dùng hiệu ứng glassmorphism nặng gây giảm hiệu năng.
- **Quy tắc số liệu & minh bạch thương hiệu**:
  - Không tự thêm số liệu không xác thực như "hơn X khách hàng", "hàng đầu Việt Nam".
  - Chỉ render đối tác có `publicVisible: true`, `consentStatus: "confirmed"`, `needsReview: false`.
  - Mọi đối tác/giải thưởng kế thừa chưa có văn bản xác nhận chính thức bắt buộc gắn nhãn `[TODO xác nhận]` và đặt `needsReview: true` trong mock data.
- **Quy cách PartnerMarquee**:
  - Khi danh sách đối tác `< 6` hoặc khi người dùng bật `prefers-reduced-motion`: Tự động chuyển thành lưới tĩnh (static grid) căn giữa, không cuộn lặp thiếu chuyên nghiệp.
  - Khi danh sách `≥ 6`: Cuộn vô hạn 2 hàng ngược chiều trên Desktop (34s/chu kỳ), 1 hàng trên Mobile (42s/chu kỳ).
  - Tạm dừng chuyển động ngay khi hover hoặc focus bàn phím (`marquee-pause`).
  - Viền mờ hai đầu bằng CSS mask gradient (`mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent)`).
  - Thẻ logo kích thước đồng nhất, `object-contain`, logo xám nhẹ (`grayscale opacity-75`) chuyển thành màu nguyên bản khi hover.
- **Quy cách AwardsShowcase & Lightbox**:
  - Thẻ có ảnh: hiển thị khung visual + nút phóng to xem ảnh lớn.
  - Thẻ chữ: dành cho giấy phép/tiêu chuẩn chưa có ảnh quét độ phân giải cao; hiển thị icon an ninh `ShieldCheck`, tên chứng nhận, cơ quan ban hành và năm công nhận.
  - Lightbox: mở modal `role="dialog" aria-modal="true"`, bẫy tiêu điểm bàn phím (focus trap), hỗ trợ phím `Escape` để đóng và hoàn trả tiêu điểm về nút kích hoạt.
- **Hệ thống Tab chuẩn ARIA**:
  - Nhóm tab: `[Khách hàng]`, `[Đối tác]`, `[Giải thưởng & Chứng nhận]`.
  - Tuân thủ WAI-ARIA Tabs Pattern: điều hướng bàn phím bằng các phím `ArrowLeft`, `ArrowRight`, `Home`, `End`.
