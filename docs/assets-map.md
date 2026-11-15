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

### Lựa chọn phương án hiển thị (Design Decision)
- **Phương án lựa chọn**: **Phương án 1 (Nền sáng Paper `#F6F8FC` đồng nhất)**.
- **Lý do**:
  1. Đáp ứng triệt để yêu cầu BƯỚC B: loại bỏ hoa văn mạch điện, lưới chấm và các khối neon tương phản quá mạnh làm phân tán thị giác; trả lại không gian yên tĩnh, kỷ luật theo phong cách Enterprise Cyber Security.
  2. Toàn bộ 3 hình minh họa cùng chia sẻ một ngôn ngữ thị giác: góc nhìn 3D đồng nhất, vật thể nổi bật ở mức 50–55% chiều cao khung hình, không có bất kỳ viền hộp trắng cục bộ nào, các bóng đổ tiếp xúc mềm mại tự nhiên.
  3. Duy trì "Khoảnh khắc ký" tại Hero là điểm nhấn chuyển động và thị giác độc tôn của toàn trang chủ.

---

## 2. Danh Mục Ảnh Stock & Render Cũ (Không dùng cho so sánh)

Các hình ảnh dưới đây là ảnh chụp người mẫu stock hoặc render phòng máy cũ từ kho tư liệu ban đầu. **Không dùng cho phần so sánh công nghệ** nhằm đảm bảo tính đồng nhất thị giác và tránh cảm giác trang web "AI-made / stock template".

| File gốc | Định dạng / Kích thước | Mô tả nội dung | Đánh giá & Khuyến nghị |
|---|---|---|---|
| `1368f401-7f79-475c-972f-0c538d2a149e.png` | PNG (1672 x 941) | Phòng máy chủ trung tâm dữ liệu với các tủ rack đèn xanh | Ảnh stock phòng máy cũ. Chỉ lưu trữ tham khảo, không dùng trong component so sánh. |
| `171dcef6-2187-4ae7-9fa0-177f21ad3f34.png` | PNG (1672 x 941) | Doanh nhân nam châu Á đang xem smartphone trong văn phòng kính | Ảnh chụp người mẫu stock. Không dùng cho so sánh kỹ thuật. |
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

---

## 3. Tiêu Chuẩn Hiển Thị Khung Ảnh (Display Framing Rules)

- **Tỉ lệ khung (Aspect Ratio)**: `2:1` (sử dụng container `aspect-[2/1] relative overflow-hidden rounded-xl bg-surface`).
- **Tỉ lệ chiếm dụng (Object Scale)**: Vật thể chiếm ~50–55% chiều cao khung hình (`relative h-full w-full object-contain p-2 sm:p-3`).
- **Nền & Biên**: Cả 3 ảnh cùng chung một nền màu đồng nhất (`#F6F8FC`), không tạo viền hộp trắng cục bộ quanh bất kỳ ảnh nào.
- **Tiêu chuẩn WebP & Next.js Image**: Phục vụ ảnh `.webp` nén chất lượng 85 kèm `alt` tiếng Việt chuẩn xác cho khả năng truy cập (Accessibility / SEO).
