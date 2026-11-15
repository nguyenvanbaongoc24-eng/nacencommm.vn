# Bảng Ánh Xạ Tài Nguyên Đồ Họa (Assets Map)

Tài liệu này ghi lại thông tin nhận diện, ánh xạ nguồn file gốc trong thư mục `Design/` sang tên file chuẩn và thư mục đích phục vụ hiển thị trên website nacencomm.vn.

---

## 1. Bộ 3 Ảnh Minh Họa So Sánh Chữ Ký Số (Comparison Section)

Dùng cho bảng đối chiếu 3 giải pháp công nghệ chữ ký số CA2 (`components/home/ComparisonSection.tsx`).

| File gốc (UUID) | Tên chuẩn hóa | Đường dẫn triển khai | Định dạng & Dung lượng | Mô tả nội dung trực quan | Vai trò & Xử lý đồ họa |
|---|---|---|---|---|---|
| `ad418aac-0897-4c90-852d-06a2d6013f08.png` | `remote-signing.png` | `public/images/solutions/remote-signing.png`<br/>`public/images/solutions/remote-signing.webp` | PNG (172 KB)<br/>WebP q85 (44.5 KB)<br/>Kích thước: 1200x600 (2:1) | Điện thoại thông minh hiển thị hợp đồng đã ký thành công + khiên số bảo mật cyan + nút xác nhận xanh | **Remote Signing** (Ký từ xa không cần thiết bị cứng). Đã chuẩn hóa tỉ lệ khung 2:1, vật thể chiếm ~55% chiều cao, nền trong suốt hòa nhập với nền Paper `#F6F8FC`. |
| `b18b8ee3-41aa-4fc8-bcbc-af22a4bdfe06.png` | `usb-token-ca2.png` | `public/images/solutions/usb-token-ca2.png`<br/>`public/images/solutions/usb-token-ca2.webp` | PNG (94.1 KB)<br/>WebP q85 (24.1 KB)<br/>Kích thước: 1200x600 (2:1) | Thiết bị USB Token vỏ đen bóng viền kim loại, in rõ logo **CA2**, nắp mở rời phía trên, biểu tượng ổ khóa số bảo mật | **USB Token CA2** (Ký số phần cứng truyền thống). Đã tách bỏ nền tối và mạch điện dày, giảm độ bão hòa hào quang cyan xuống 40%, bổ sung bóng đổ tiếp xúc mềm, giữ trọn vẹn độ sắc nét của chữ "CA2". |
| `a6a0ebf0-b26e-4814-acd8-9937e34fe164.png` | `hsm-server.png` | `public/images/solutions/hsm-server.png`<br/>`public/images/solutions/hsm-server.webp` | PNG (218.6 KB)<br/>WebP q85 (57.9 KB)<br/>Kích thước: 1200x600 (2:1) | Máy chủ phần cứng tủ rack HSM chuyên dụng, đèn tín hiệu an ninh, khiên bảo mật trung tâm cùng 3 luồng văn bản đã ký số | **HSM Server** (Ký số tập trung tốc độ cao cho hệ thống lớn). Đã chuẩn hóa tỉ lệ khung 2:1, vật thể chiếm ~52% chiều cao, nền trong suốt hòa nhập hoàn hảo. |

---

## 2. Bộ 3 Ảnh Minh Họa Quy Trình Đăng Ký (Process Steps Section)

Dùng cho khối quy trình đăng ký 3 bước chuẩn mực nền Navy `#0A1B3D` (`components/home/RegistrationSteps.tsx`).

| File gốc (UUID) | Tên chuẩn hóa | Đường dẫn triển khai | Định dạng & Dung lượng | Mô tả nội dung trực quan | Vai trò & Xử lý đồ họa |
|---|---|---|---|---|---|
| `43aa2322-b0f4-4551-86aa-2d95770fcbdd.png` | `step-1-submit.png` | `public/images/process/step-1-submit.png`<br/>`public/images/process/step-1-submit.webp` | PNG (641 KB)<br/>WebP q85 (82.7 KB)<br/>Khung: 16:9 (1600x900) | Laptop hiển thị biểu mẫu trực tuyến, tài liệu điện tử đính kèm tick xanh và máy bay giấy xanh gửi đi | **Bước 01: Chọn giải pháp & Gửi hồ sơ**. Nền trong suốt, định dạng chuẩn 16:9, đặt sát đáy thẻ nền Navy. |
| `8b27c78d-45f4-440b-8f3e-49b3d0989cab.png` | `step-2-verify.png` | `public/images/process/step-2-verify.png`<br/>`public/images/process/step-2-verify.webp` | PNG (478 KB)<br/>WebP q85 (59.5 KB)<br/>Khung: 16:9 (1600x900) | Kính lúp soi chiếu tài liệu, thẻ căn cước công dân gắn chip (ID card) và khiên số bảo mật tick xanh | **Bước 02: Thẩm định danh tính số**. Nền trong suốt, định dạng chuẩn 16:9, hòa hợp ánh sáng dịu phía sau. |
| `9ae64c01-4b0a-4dd4-9a27-8f85bf19eb48.png` | `step-3-activate.png` | `public/images/process/step-3-activate.png`<br/>`public/images/process/step-3-activate.webp` | PNG (1.04 MB)<br/>WebP q85 (146 KB)<br/>Khung: 16:9 (1600x900) | Bộ 3 hộp bao bì đóng gói chuẩn thương mại của CA2 Digital Signature, 2 thiết bị USB Token CA2 và khiên 3D tick xanh | **Bước 03: Cấp chứng thư & Kích hoạt**. Khung 16:9, viền thẻ cyan nhẹ thể hiện trạng thái đã kích hoạt thành công. Áp dụng CSS `saturate-[0.88]` để đồng bộ độ bão hòa với 2 bước trước. |

---

## 3. Danh Mục Ảnh Stock & Render Cũ (Không dùng cho so sánh/quy trình)

Các hình ảnh dưới đây là ảnh chụp người mẫu stock hoặc render phòng máy cũ từ kho tư liệu ban đầu. **Không dùng cho phần so sánh công nghệ hay quy trình**.

| File gốc | Định dạng / Kích thước | Mô tả nội dung | Đánh giá & Khuyến nghị |
|---|---|---|---|
| `1368f401-7f79-475c-972f-0c538d2a149e.png` | PNG (1672 x 941) | Phòng máy chủ trung tâm dữ liệu với các tủ rack đèn xanh | Ảnh stock phòng máy cũ. Chỉ lưu trữ tham khảo. |
| `171dcef6-2187-4ae7-9fa0-177f21ad3f34.png` | PNG (1672 x 941) | Doanh nhân nam châu Á đang xem smartphone trong văn phòng kính | Ảnh chụp người mẫu stock. Không dùng. |
| `24b0f1a6-bd69-4cac-b088-d3a12bcf324c.png` | PNG (1672 x 941) | Nhân viên văn phòng làm việc với laptop | Ảnh chụp stock. |
| `ba5e7bf5-d6c3-4c89-a809-07e90867ac5f.png` | PNG (1672 x 941) | Đồ họa trừu tượng công nghệ bảo mật | Render cũ nhiều hạt sáng / pattern dày. Không dùng. |
| `bb5c80fb-329d-49aa-a7d1-17fd4929cab9.png` | PNG (1672 x 941) | Khung giao diện ký số trên tablet | Ảnh cũ. |
| `d36e10a5-ed14-4263-ae5d-d5dee6ebf67e.png` | PNG (1672 x 941) | Cảnh họp công ty với tài liệu số | Ảnh chụp stock. |
| `de1648c4-9325-4fa3-b49e-809634c661e4.png` | PNG (1672 x 941) | Thiết bị phần cứng cũ | Render cũ. |
| `portrait-serious-asian-woman-...jpg` | JPG (6000 x 4000) | Nữ văn phòng cầm tablet chỉ tay | Ảnh stock tải sẵn từ thư viện ảnh thương mại. |
| `portrait-smiling-young-asian-businessman-...jpg` | JPG (7110 x 4745) | Nam doanh nhân cầm laptop màn hình trắng | Ảnh stock tải sẵn từ thư viện ảnh thương mại. |
| `office-girl-holding-white-blank-board.jpg` | JPG (5760 x 3840) | Nhân viên cầm bảng trắng | Ảnh stock. |
| `business-finance-employment-...jpg` | JPG (7955 x 3849) | Họp đàm phán bất động sản / tài chính | Ảnh stock. |
| `smiley-man-with-tablet.jpg` | JPG (4862 x 4862) | Người đàn ông mỉm cười cầm tablet | Ảnh stock. |
| `young-asian-woman-professional-...jpg` | JPG (9988 x 4000) | Nữ chuyên viên công nghệ cầm tablet | Ảnh stock. |
