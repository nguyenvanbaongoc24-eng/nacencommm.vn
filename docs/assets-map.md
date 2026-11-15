# Bảng ánh xạ tài sản thiết kế (Design Assets Map)

Tài liệu này ghi lại nguồn gốc, tên file gốc UUID từ thư mục `Design/`, tên chuẩn hóa nghiệp vụ, định dạng xuất bản và vị trí sử dụng trong giao diện Nacencomm CA2 (nhánh `feat/ag-visual-richness`).

---

## 1. Logo thương hiệu chính thức (Official Brand Logo)

- **File gốc chính thức**: `LOGO.jpg` tại thư mục gốc dự án & `Design/0898031df0c6709829d7.jpg` (Biểu tượng chữ N màu xanh dương `#084DE6` / `#0B50E6` + chữ Nacencomm nét chuẩn, tỉ lệ 4.64:1).
- **Quy tắc**: Không tự dựng bằng code, không chồng huy hiệu "CA2" lên logo. Huy hiệu CA2 đặt thành chip độc lập cách logo ≥ 16px.

| File xuất bản | Kích thước / Kiểu | Mục đích sử dụng |
| :--- | :--- | :--- |
| `public/brand/nacencomm-logo.webp` / `.png` / `.svg` | Logo màu (Biểu tượng N xanh + Chữ đen) | Nền sáng (Header sticky, văn bản) |
| `public/brand/nacencomm-logo-white.webp` / `.png` / `.svg` | Logo âm bản (Biểu tượng N xanh `#3B7BFF` + Chữ trắng) | Nền tối (Header transparent trên hero navy, Footer navy) |
| `public/brand/nacencomm-symbol.webp` / `.png` | Biểu tượng chữ N đơn lập (512x512) | Favicon, avatar, mobile header hẹp |
| `app/icon.svg` & `app/icon.png` | Chuẩn Next.js Metadata Icon | Favicon & Mobile App Icon |
| `public/brand/og-default.png` | 1200 x 630 px | OpenGraph Image khi chia sẻ mạng xã hội |

---

## 2. Bảng ánh xạ các file ảnh người & giao diện (UUID Mapping)

| Tên chuẩn hóa | File gốc trong `Design/` | Định dạng | Trạng thái nền | Vị trí sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| `person-leader-phone.webp` | `aa62a103-4017-4c74-9b00-081633125e82.png` | WebP (Q85) | Trong suốt (Gốc có sẵn) | Hero Slide 1 (Ký số từ xa) & Role Lãnh đạo |
| `person-accountant-laptop.webp` | `b9160d57-a056-4bb1-ae94-043e4a44e29d.png` | WebP (Q85) | Trong suốt (Gốc có sẵn) | Hero Slide 2 (USB Token) |
| `person-it-engineer.webp` | `smiley-man-with-tablet.jpg` | WebP (Q85) | Trong suốt (Tách bằng rembg) | Hero Slide 3 (Ký số HSM) & Role Hệ thống lớn |
| `team-three-people.webp` | `07abaa96-52ec-4c15-ad96-92db964f2010.png` | WebP (Q85) | Trong suốt (Gốc có sẵn) | Hero Slide 4 (Combo ưu đãi) & Role SME |
| `person-consultant-headset.webp` | `33136a35-8a9d-41b3-a73e-0a76ba9966b6.png` | WebP (Q85) | Trong suốt (Gốc có sẵn) | Form tư vấn & Hotline cuối trang |
| `person-accountant-role.webp` | `smiling-portrait-young-businesswoman...jpg` | WebP (Q85) | Trong suốt (Tách bằng rembg) | Khối Role Kế toán & Tài chính |
| `ui-remote-signing-form.webp` | `a0fadda2-3182-4936-925b-a76033b7fff0.jpg` | WebP | Màn hình app di động | Mockup điện thoại trong Hero Slide 1 |
| `ui-phone-purple.jpg` | `551575d1-1b40-4b0a-a56a-ceb0a0f05c5b.jpg` | JPG | Mockup điện thoại | Tư liệu tham chiếu layout |
| `usb-clean.webp` | `5a8b58d5-fe79-4bc4-991f-0c65b9e3eaef.jpg` | WebP (2:1) | Trong suốt (Tách bằng rembg) | Khối So sánh 3 loại CKS & Hero Slide 2 |

---

## 3. Bộ 3 hình minh họa So sánh công nghệ chữ ký số

| Tên chuẩn hóa | File gốc | Tỉ lệ / Kích thước | Trạng thái | Vị trí sử dụng |
| :--- | :--- | :--- | :--- | :--- |
| `remote-signing.webp` | `ad418aac-0897-4c90-852d-06a2d6013f08.png` | 2:1 (1200 x 600) | Trong suốt | Cột 1: Chữ ký số từ xa (Remote) |
| `usb-clean.webp` | `5a8b58d5-fe79-4bc4-991f-0c65b9e3eaef.jpg` | 2:1 (1200 x 600) | Trong suốt | Cột 2: USB Token CA2 (Thay cho bản cũ có mạch điện) |
| `hsm-server.webp` | `a6a0ebf0-b26e-4814-acd8-9937e34fe164.png` | 2:1 (1200 x 600) | Trong suốt | Cột 3: Ký số HSM Server |

> **Lý do lựa chọn `usb-clean.webp` thay `usb-token-ca2.webp`**:
> Bản `usb-token-ca2.webp` trước đây có nền vi mạch điện tử và hiệu ứng phát sáng neon glow đậm ("pattern công nghệ" dày). Bản `usb-clean.webp` được tách nền chuẩn xác từ ảnh chụp phần cứng sạch, đưa về tỉ lệ 2:1 đồng nhất với 2 cột còn lại, không còn pattern mạch điện và glow rực rỡ, tuân thủ đúng định hướng yên tĩnh kỷ luật.

---

## 4. Bộ 3 ảnh Quy trình đăng ký (Tỉ lệ 16:9 đồng nhất)

| Tên chuẩn hóa | File gốc | Tỉ lệ | Vị trí sử dụng |
| :--- | :--- | :--- | :--- |
| `step-01-kyc-verify.webp` | `8b27c78d-45f4-440b-8f3e-49b3d0989cab.png` | 16:9 (1200 x 675) | Bước 01: Chọn giải pháp & Gửi hồ sơ |
| `step-02-contract-issue.webp` | `43aa2322-b0f4-4551-86aa-2d95770fcbdd.png` | 16:9 (1200 x 675) | Bước 02: Thẩm định danh tính số |
| `step-03-token-package.webp` | `9ae64c01-4b0a-4dd4-9a27-8f85bf19eb48.png` | 16:9 (1200 x 675) | Bước 03: Cấp chứng thư & Kích hoạt |

---

## 5. Danh sách tài sản LOẠI KHỎI GIAO DIỆN (Đã xác minh)

- `office-girl-holding-white-blank-board.jpg` & `office-girl-holding-white-blank-board (1).jpg`
- `young-beautiful-girl-holding-book-while-smiling-white-background-high-quality-photo.jpg`
- Ảnh phòng máy / văn phòng stock cũ: `1368f401`, `d36e10a5`, `24b0f1a6`, `171dcef6`, `bb5c80fb`, `de1648c4`
- `ba5e7bf5-d6c3-4c89-a809-07e90867ac5f.png`
