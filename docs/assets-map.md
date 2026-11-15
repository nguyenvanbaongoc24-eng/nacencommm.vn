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

## 3. Bộ hình minh họa Sản phẩm & Quy trình (Đã xử lý Sharp Trim & Pad 5%)

Toàn bộ ảnh minh họa đã được xử lý tự động bằng thư viện `sharp` với lệnh `.trim()` để loại bỏ hoàn toàn phần lề trong suốt rỗng (nguyên nhân khiến vật thể bị nhỏ và lọt thỏm), sau đó bù lại 5% đệm viền đều nhau để không bị cấn mép:

| Tên tài sản | Kích thước trước xử lý | Kích thước vùng vật thể thực tế | Kích thước xuất bản cuối (Pad 5%) | Tỷ lệ tối ưu trong khung |
| :--- | :--- | :--- | :--- | :--- |
| `remote-signing.webp` | 1200 × 600 px | 365 × 323 px | **401 × 355 px** | Khung 4:3 / 16:10, vật thể chiếm ~78% chiều cao |
| `hsm-server.webp` | 1200 × 600 px | 434 × 318 px | **478 × 350 px** | Khung 4:3 / 16:10, vật thể chiếm ~78% chiều cao |
| `usb-token-ca2-horizontal.webp` / `.png` | 1200 × 899 px (`5a8b58d5...jpg`) | 1015 × 240 px | **1015 × 240 px** | Khung ngang 0° (`sharp.rotate(90)` + `.trim()`), 1 đầu cắm hướng phải, 1 nắp rời bên phải, chữ "CA2" đọc xuôi từ trái sang phải |
| `usb-token-ca2-horizontal-tilted.webp` / `.png` | 1200 × 899 px (`5a8b58d5...jpg`) | 1022 × 369 px | **1022 × 369 px** | Xoay nghiêng nhẹ -8° (`sharp.rotate(82)` + `.trim()`), chữ "CA2" đọc xuôi từ trái sang phải |
| `einvoice-ui.webp` | 1540 × 720 px | 1538 × 720 px | **1692 × 792 px** | Khung trình duyệt CSS 16:10 / 16:9 |
| `step-01-kyc-verify.webp` | 1200 × 675 px | 787 × 523 px | **865 × 575 px** | Khung 16:9 bước 1 quy trình |
| `step-02-contract-issue.webp` | 1200 × 675 px | 816 × 524 px | **898 × 576 px** | Khung 16:9 bước 2 quy trình |
| `step-03-token-package.webp` | 1200 × 675 px | 887 × 617 px | **975 × 679 px** | Khung 16:9 bước 3 quy trình |

> **Kiểm định tự động tài sản USB ngang (`usb-token-ca2-horizontal.png`)**:
> - **Nguồn gốc**: File gốc `Design/5a8b58d5-fe79-4bc4-991f-0c65b9e3eaef.jpg` tách nền trắng ngoài, chỉ áp dụng `sharp.rotate(90)` (xoay 90° theo chiều kim đồng hồ) và `.trim()`, tuyệt đối không mirror/flip/composite.
> - **Test (a) Độ tương quan đối xứng ngang (Mirror Symmetry Correlation)**: `r = 0.0016` (ngưỡng `< 0.9` → **PASS**, xác nhận 1 thân đen bên trái, 1 đầu cắm kim loại + 1 nắp bên phải, không bị lật gương/ghép đôi).
> - **Test (b) Kiểm tra nhãn chữ "CA2"**: Crop vùng nhãn lưu tại `research/screenshots/usb-check.png` hiển thị rõ chữ **"CA2"** đọc xuôi từ trái sang phải, phương ngang 0°.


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

---

## 6. Bộ ảnh Sản phẩm Phụ (Thư mục `Design/BỘ SP Phụ` -> `public/images/products/`)

Toàn bộ 9 ảnh đã được chuẩn hóa kích thước 800 × 500 px (tỉ lệ 16:10), tách nền bằng `rembg` để vật thể nằm trên nền trong suốt đồng nhất, cắt lề trống bằng sharp `.trim()`, vật thể chiếm 75–80% chiều cao khung hình:

| File gốc (`Design/BỘ SP Phụ/`) | Tên xuất bản (`public/images/products/`) | Kích thước khung | Kích thước vật thể | Tỉ lệ vật thể / Khung | Dung lượng WebP | Trạng thái nền |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| `Bitdefender.png` | `bitdefender.webp` / `.png` | 800 × 500 | 720 × 376 | 75.2% | 45.0 KB | Tách nền rembg sạch, nền trong suốt |
| `ebh.png` | `ke-khai-bhxh.webp` / `.png` | 800 × 500 | 468 × 390 | 78.0% | 25.8 KB | Nền trong suốt gốc, trim lề |
| `Kế Toán.png` | `ke-toan.webp` / `.png` | 800 × 500 | 557 × 390 | 78.0% | 41.7 KB | Nền trong suốt gốc, trim lề |
| `Sign Platform.png` | `sign-platform.webp` / `.png` | 800 × 500 | 487 × 390 | 78.0% | 27.6 KB | Nền trong suốt gốc, trim lề |
| `SSL.png` | `ssl.webp` / `.png` | 800 × 500 | 659 × 390 | 78.0% | 36.2 KB | Nền trong suốt gốc, trim lề |
| `TPPOS.png` | `tppos.webp` / `.png` | 800 × 500 | 585 × 390 | 78.0% | 45.7 KB | Nền trong suốt gốc, trim lề |
| `TSA.png` | `tsa.webp` / `.png` | 800 × 500 | 451 × 390 | 78.0% | 35.2 KB | Tách nền rembg sạch, nền trong suốt |
| `einvoice-ui.png` (Gốc sản phẩm) | `hoa-don-dien-tu.webp` / `.png` | 800 × 500 | 720 × 337 | 78.0% | 38.4 KB | Khung 16:10 giao diện hóa đơn |
| Chưa có file ảnh gốc | `ca2-co-van.webp` / `.png` | 800 × 500 | 440 × 390 | 78.0% | 18.2 KB | Khung gradient + icon vector tàu hàng/tờ khai đồng bộ |

