# Bảng ánh xạ tài sản thiết kế (Design Assets Map)

Tài liệu này ghi lại nguồn gốc, tên file gốc UUID từ thư mục `Design/`, tên chuẩn hóa nghiệp vụ, định dạng xuất bản và vị trí sử dụng trong giao diện Nacencomm CA2.

## 1. Bộ 3 hình minh họa so sánh công nghệ chữ ký số (So sánh 3 loại chữ ký số)

| Tên chuẩn hóa | File gốc (UUID) | Kích thước | Trạng thái nền | Định dạng triển khai | Vị trí sử dụng |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `remote-signing.png` / `.webp` | `ad418aac-0897-4c90-852d-06a2d6013f08.png` | 1200 x 600 (2:1) | Trong suốt (Transparent) | PNG + WebP (Q85) | `components/home/ComparisonSection.tsx` (Cột Remote Signing) |
| `usb-token-ca2.png` / `.webp` | `b18b8ee3-41aa-4fc8-bcbc-af22a4bdfe06.png` | 1200 x 600 (2:1) | Trong suốt (Đã tách nền mạch điện & giảm glow) | PNG + WebP (Q85) | `components/home/ComparisonSection.tsx` (Cột USB Token CA2) |
| `hsm-server.png` / `.webp` | `a6a0ebf0-b26e-4814-acd8-9937e34fe164.png` | 1200 x 600 (2:1) | Trong suốt (Transparent) | PNG + WebP (Q85) | `components/home/ComparisonSection.tsx` (Cột HSM Server) |

### Ghi chú kỹ thuật xử lý ảnh USB Token (`usb-token-ca2.png`):
- **File gốc**: Chứa nền tối kèm đường vân vi mạch điện tử và vầng sáng neon đậm, không đồng nhất với 2 ảnh còn lại (vốn có nền sáng).
- **Phương án lựa chọn**: Phương án (1) - Tách nền (isolation) toàn bộ USB Token CA2 và vòng khóa bảo mật, đưa về nền trong suốt cùng bóng đổ chân thực (soft contact shadow).
- **Đồng bộ khung**: Cả 3 ảnh được chuẩn hóa theo tỉ lệ **2:1 (1200 x 600 px)**, vật thể chiếm **~50% chiều cao**, căn giữa quang học, lề thở thoáng 2 bên. Chữ `CA2` trên thân USB hoàn toàn rõ ràng, sắc nét.
- **Thư mục lưu trữ phục vụ web**: `public/images/solutions/`

---

## 2. Các tài sản bổ trợ từ thư mục Design

| Tên chuẩn hóa | File gốc (UUID) | Nội dung mô tả | Ứng dụng dự kiến |
| :--- | :--- | :--- | :--- |
| `step-01-kyc-verify.png` | `8b27c78d-45f4-440b-8f3e-49b3d0989cab.png` | Kính lúp, tài liệu, thẻ căn cước (KYC) | Bước 1 trong Quy trình đăng ký (`RegistrationSteps.tsx`) |
| `step-02-contract-issue.png` | `43aa2322-b0f4-4551-86aa-2d95770fcbdd.png` | Laptop, văn bản ký duyệt, máy bay giấy | Bước 2 trong Quy trình đăng ký (`RegistrationSteps.tsx`) |
| `step-03-token-package.png` | `9ae64c01-4b0a-4dd4-9a27-8f85bf19eb48.png` | Hộp sản phẩm CA2, USB token phần cứng | Bước 3 trong Quy trình đăng ký (`RegistrationSteps.tsx`) |

---

## 3. Ảnh nhân sự chuyên gia & Khách hàng (People Images)

> [!IMPORTANT]
> Toàn bộ các ảnh bên dưới hiện tại là **ảnh tư liệu minh họa tạm thời (stock placeholder)** được tách nền trong suốt chuẩn hóa. Khi có ảnh chụp thực tế của cán bộ nhân viên Nacencomm, cần thay thế trực tiếp vào cùng đường dẫn file để đảm bảo tính xác thực thương hiệu cao nhất.

| File triển khai | Nguồn gốc / Mô tả | Tách nền | Vị trí sử dụng | Ghi chú |
| :--- | :--- | :--- | :--- | :--- |
| `person-leader-hero.webp` | Nam doanh nhân cầm tablet | Đã tách nền trong suốt | Hero Carousel Slide 1, Role Lãnh đạo | Cần thay bằng ảnh Ban Giám đốc thật |
| `person-accountant-hero.webp` | Nữ chuyên viên kế toán | Đã tách nền trong suốt | Hero Carousel Slide 2, Role Kế toán | Cần thay bằng ảnh Kế toán trưởng/nhân viên thật |
| `person-enterprise-hero.webp` | Nam kỹ sư CNTT với laptop | Đã tách nền trong suốt | Hero Carousel Slide 3, Role Hệ thống lớn | Cần thay bằng ảnh Kỹ sư bảo mật/DevOps thật |
| `person-sme-role.webp` | Nữ chủ doanh nghiệp SME | Đã tách nền trong suốt | Role Doanh nghiệp vừa & nhỏ (SME) | Cần thay bằng ảnh khách hàng thật |
| `person-consultant-form.webp` | Nữ tư vấn viên cầm bảng | Đã tách nền trong suốt | Hero Carousel Slide 4, Form tư vấn cuối trang | Cần thay bằng ảnh chuyên viên CSKH/Tư vấn thật |

---

## 4. Logo thương hiệu chính thức (Official Brand Logo)

- **File gốc chính thức**: `LOGO.jpg` tại thư mục gốc dự án (Biểu tượng chữ N màu xanh dương `#0B5FFF` + chữ Nacencomm nét chuẩn).
- **Quy tắc**: Không tự dựng bằng code, không chồng huy hiệu "CA2" lên logo. Huy hiệu CA2 đặt thành chip độc lập cách logo ≥ 16px.

| File xuất bản | Kích thước / Kiểu | Mục đích sử dụng |
| :--- | :--- | :--- |
| `public/brand/nacencomm-logo.png` / `.webp` / `.svg` | Logo màu (Biểu tượng N xanh + Chữ đen) | Nền sáng (Header sticky, văn bản) |
| `public/brand/nacencomm-logo-white.png` / `.webp` / `.svg` | Logo âm bản (Biểu tượng N xanh + Chữ trắng) | Nền tối (Header transparent trên hero navy, Footer navy) |
| `public/brand/symbol-icon.png` | 64 x 64 px | Biểu tượng icon web |
| `app/icon.svg` & `app/icon.png` | Chuẩn Next.js Metadata Icon | Favicon & Mobile App Icon |
| `public/brand/og-default.png` | 1200 x 630 px | OpenGraph Image khi chia sẻ mạng xã hội |

