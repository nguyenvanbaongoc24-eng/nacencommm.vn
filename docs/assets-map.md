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

## 3. Ảnh tư liệu cũ / Stock Photography (Không sử dụng cho phần so sánh)

Các file ảnh nhân sự và phòng máy ảnh stock trong `Design/` được lưu trữ nội bộ làm tư liệu tham khảo, **không đưa vào phần so sánh sản phẩm** để tránh cảm giác template giả lập:
- `business-finance-employment-female-successful-entrepreneurs-concept-professional-businesswoman-r.jpg`
- `office-girl-holding-white-blank-board.jpg`
- `portrait-smiling-young-asian-businessman-showing-laptop-with-white-screen-display.jpg`
- `young-beautiful-girl-holding-book-while-smiling-white-background-high-quality-photo.jpg`
- `23f91f1e-9ab3-4304-9d4b-1da6c58dcd2d.jpg`, `f5ebf275-9393-4b48-8f9d-f1bce39ddb52.jpg`...
