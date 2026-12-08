# Bảng theo dõi bản quyền & giấy phép hình ảnh (Assets License Registry)

Tài liệu này ghi nhận tình trạng bản quyền, nguồn gốc và hiện trạng cấp phép của toàn bộ hình ảnh con người và tài sản đồ họa sử dụng trên website Nacencomm CA2 (nhánh `feat/ag-visual-richness`).

---

## 1. Hình ảnh nhân sự & Khách hàng (People Images)

| Tên file triển khai | File gốc trong `Design/` | Nội dung mô tả | Nguồn gốc / Đơn vị cấp phép | Tình trạng giấy phép | Ghi chú xử lý |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `person-leader-phone.webp` | `aa62a103-4017-4c74-9b00-081633125e82.png` | Nam doanh nhân cầm điện thoại thông minh | Tư liệu nội bộ Nacencomm cung cấp | **Được phép sử dụng trong dự án** | Bản PNG đã cắt nền sẵn, xuất WebP Q85 |
| `person-accountant-laptop.webp` | `b9160d57-a056-4bb1-ae94-043e4a44e29d.png` | Nữ chuyên viên kế toán làm việc bên laptop | Tư liệu nội bộ Nacencomm cung cấp | **Được phép sử dụng trong dự án** | Bản PNG đã cắt nền sẵn, xuất WebP Q85 |
| `team-three-people.webp` | `07abaa96-52ec-4c15-ad96-92db964f2010.png` | Nhóm 3 nhân sự chuyên nghiệp đại diện doanh nghiệp | Tư liệu nội bộ Nacencomm cung cấp | **Được phép sử dụng trong dự án** | Bản PNG đã cắt nền sẵn, xuất WebP Q85 |
| `person-consultant-headset.webp` | `33136a35-8a9d-41b3-a73e-0a76ba9966b6.png` | Nữ chuyên viên tư vấn đeo tai nghe headset | Tư liệu nội bộ Nacencomm cung cấp | **Được phép sử dụng trong dự án** | Bản PNG đã cắt nền sẵn, xuất WebP Q85 |
| `person-it-engineer.webp` | `smiley-man-with-tablet.jpg` | Nam kỹ sư bảo mật / quản trị hệ thống cầm tablet | Ảnh Stock thư viện thương mại | **ĐÃ GỠ KHỎI GIAO DIỆN (chờ giấy phép)** | Thay bằng `team-three-people.webp` (đã cấp phép) |
| `person-accountant-role.webp` | `smiling-portrait-young-businesswoman-standing-desk-against-white-wall.jpg` | Nữ chuyên viên kế toán đứng bên bàn làm việc | Ảnh Stock thư viện thương mại | **ĐÃ GỠ KHỎI GIAO DIỆN (chờ giấy phép)** | Thay bằng `person-accountant-laptop.webp` (đã cấp phép) |
| `person-woman-dashboard.webp` | `d1421cf6-f943-4fc8-ab49-8e5c42443b8a.png` | Nữ nhân sự bên giao diện dashboard | Tư liệu tham khảo bố cục | **Chỉ dùng tham chiếu bố cục** | Không đưa trực tiếp vào production |

---

## 2. Hình ảnh thiết bị, giải pháp & UI Mockup

| Tên file triển khai | File gốc trong `Design/` | Định dạng | Tình trạng bản quyền | Ứng dụng trên giao diện |
| :--- | :--- | :--- | :--- | :--- |
| `usb-clean.webp` | `5a8b58d5-fe79-4bc4-991f-0c65b9e3eaef.jpg` | WebP (2:1, Trong suốt) | **Sở hữu bản quyền Nacencomm** | Khối So sánh 3 loại CKS & Hero Slide 2 |
| `ui-remote-signing-form.webp` | `a0fadda2-3182-4936-925b-a76033b7fff0.jpg` | WebP | **Giao diện app thật của Nacencomm CA2** | Mockup điện thoại trong Hero Slide 1 |
| `remote-signing.webp` | `ad418aac-0897-4c90-852d-06a2d6013f08.png` | WebP (2:1, Trong suốt) | **Sở hữu bản quyền Nacencomm** | Khối So sánh 3 loại CKS |
| `hsm-server.webp` | `a6a0ebf0-b26e-4814-acd8-9937e34fe164.png` | WebP (2:1, Trong suốt) | **Sở hữu bản quyền Nacencomm** | Khối So sánh 3 loại CKS & Hero Slide 3 |
| `step-01-kyc-verify.webp` | `8b27c78d-45f4-440b-8f3e-49b3d0989cab.png` | WebP (16:9) | **Sở hữu bản quyền Nacencomm** | Quy trình đăng ký - Bước 1 |
| `step-02-contract-issue.webp` | `43aa2322-b0f4-4551-86aa-2d95770fcbdd.png` | WebP (16:9) | **Sở hữu bản quyền Nacencomm** | Quy trình đăng ký - Bước 2 |
| `step-03-token-package.webp` | `9ae64c01-4b0a-4dd4-9a27-8f85bf19eb48.png` | WebP (16:9) | **Sở hữu bản quyền Nacencomm** | Quy trình đăng ký - Bước 3 |

---

## 3. Danh sách ảnh tư liệu LOẠI KHỎI GIAO DIỆN (Không sử dụng)

Theo yêu cầu nghiêm ngặt nhằm tránh cảm giác "template giả lập" và trùng lặp nhân vật:
1. `office-girl-holding-white-blank-board.jpg` & `office-girl-holding-white-blank-board (1).jpg`: Loại bỏ, thay bằng ảnh tư vấn viên `person-consultant-headset.webp`.
2. `young-beautiful-girl-holding-book-while-smiling-white-background-high-quality-photo.jpg`: Loại bỏ.
3. Các ảnh phòng máy / stock văn phòng cũ (`1368f401`, `d36e10a5`, `24b0f1a6`, `171dcef6`, `bb5c80fb`, `de1648c4`): Loại bỏ toàn bộ.
4. `ba5e7bf5-d6c3-4c89-a809-07e90867ac5f.png`: Loại bỏ (nền sóng xanh không phù hợp quy tắc phẳng yên tĩnh).
