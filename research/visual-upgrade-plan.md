# Kế Hoạch Nâng Cấp Hệ Thống Thị Giác & Hình Ảnh (Visual Upgrade Plan)
## Nacencomm Web 2026 — "Premium Enterprise Technology & Digital Ecosystem"

> **Dự án**: Thiết kế lại website Nacencomm (`nacencomm.vn`)  
> **Giai đoạn**: AG-08 Visual Richness & Image System Upgrade  
> **Nhánh thực hiện**: `feat/ag-visual-richness`  
> **Tác giả**: Senior Creative Frontend Engineer & Art Director  
> **Mục tiêu**: Xóa bỏ sự đơn điệu, biến các section thuần card/text thành trải nghiệm thị giác công nghệ cao cấp (High-Trust Enterprise SaaS), sinh động, có chiều sâu và thúc đẩy chuyển đổi B2B.

---

## 1. Kết Quả Nghiên Cứu & Đánh Giá Hiện Trạng (Visual Audit)

### 1.1. Khảo sát Website đang vận hành (`https://nacencomm.vn`)
- **Điểm mạnh**:
  - Sở hữu thương hiệu CA2 uy tín quốc gia, giấy phép Bộ TT&TT, chuẩn châu Âu ETSI eIDAS.
  - Hero slider có sự xuất hiện của ảnh chụp doanh nghiệp thực tế (người dùng tablet ký số, văn phòng, phòng server).
  - Có các mockup thiết bị (3 smartphone xếp lớp cho Remote Signing, laptop hiển thị cổng ký số).
- **Hạn chế lớn**:
  - **Thiếu hình ảnh phần cứng vật lý**: Các sản phẩm như Chữ ký số USB Token và Server HSM chỉ là các mảng màu bo tròn (color blob) trừu tượng, không hề có ảnh chụp hoặc 3D render thiết bị thật.
  - **Sơ đồ hệ sinh thái dạng ảnh Canva tĩnh**: Tệp `Thiet_ke_chua_co_ten_6b27072fa6.png` độ phân giải thấp, không responsive, vỡ hạt trên màn hình retina.
  - **Khách hàng đối tác bị khóa trong ảnh banner đơn**: `Doi_tac_nacencomm_b1357f89b9.png` là một ảnh ghép tĩnh, không thể tương tác hay đọc mã trợ năng.

### 1.2. Khảo sát Website Redesign mới (D:\NACENCOMM WEB 2026)
Website redesign đã đạt cấu trúc mã nguồn tối ưu (27 routes PPR, chuẩn A11y AA, lint/build sạch, không tràn layout), nhưng **tồn tại khoảng trống thị giác lớn**:
- **Hero**: Đang dùng một thẻ CSS HTML thuần (`signedDocMock`) chứa thông tin text, thiếu hẳn sự hiện diện của thiết bị công nghệ (Laptop, Smartphone) và chiều sâu 3D.
- **Section Giải pháp (Ecosystem)**: Chỉ là 4 ô card phẳng chứa icon vector Lucide (`Smartphone`, `KeyRound`, `Server`, `Receipt`), tạo cảm giác "nhiều chữ, thiếu năng lượng công nghệ".
- **Section Bảng so sánh (Comparison/Showcase)**: 3 cột chứa checklist chữ, không có hình ảnh minh họa cụ thể cho từng loại thiết bị ký số.
- **Section Khách hàng & Tin tức**: Các khối trích dẫn và bài viết chưa có ảnh minh họa bối cảnh văn phòng kế toán / doanh nghiệp Việt Nam.

---

## 2. Định Hướng Nghệ Thuật (Creative Art Direction)

> **Tuyên ngôn thẩm mỹ**: `"PREMIUM ENTERPRISE TECHNOLOGY — NACENCOMM DIGITAL ECOSYSTEM"`

Sự hòa quyện giữa **Microsoft Fluent 3D**, **Apple Enterprise Aesthetic** và **Photorealistic Corporate Photography**:
1. **Realistic 3D Product Visualization**: Render phần cứng (USB Token CA2, Cloud HSM dedicated appliance, Smartphone FaceID) với chất liệu kim loại phay xước (brushed metal), kính bán trong suốt và ánh sáng phản chiếu chân thực.
2. **Soft Glassmorphism**: Nền kính mờ kỹ thuật (`backdrop-blur-md`, viền `border-white/20`, đổ bóng đa tầng) tạo độ nổi khối, phân tầng không gian.
3. **Clean Corporate Palette**:
   - **Technology Blue** (`#0055E6` - Nền tảng mật mã, niềm tin, bản quyền CA2)
   - **Light Tint Blue** (`#EAF4FF` - Bề mặt mềm mại, tách lớp nội dung)
   - **Dark Navy** (`#0A1B3D` / `#102A56` - Sức mạnh bảo mật hạ tầng)
   - **Warm Accent** (`#FF8A24` - Điểm nhấn nghiệp vụ hóa đơn / thông báo ưu đãi)
   - **Pure White** (`#FFFFFF` - Khoảng trắng thị giác đắt giá)
4. **Bối cảnh Doanh nghiệp Việt Nam chân thực**: Nhân sự công sở, kế toán trưởng, giám đốc điều hành trong trang phục chuyên nghiệp, thao tác trên giao diện tiếng Việt chuẩn mực.

---

## 3. Kế Hoạch Hình Ảnh Cho Toàn Bộ Các Section

| STT | Vị trí Section | Tên Asset dự kiến | Định dạng & Tỷ lệ | Phong cách thể hiện | Nguồn / Bản quyền | Mức ưu tiên |
| :---: | :--- | :--- | :---: | :--- | :--- | :---: |
| **A** | **Hero Section** | `hero-digital-trust-3d.png` | PNG/WebP (16:10 / 1200x750) | Laptop ultrabook + Smartphone FaceID hiển thị cổng ký số CA2, tài liệu 3D nổi và khiên bảo mật | Render 3D chuyên biệt độc quyền | **P0 (Demo)** |
| **B** | **Digital Ecosystem** | `ecosystem-hub-3d.png` + 4 cards | SVG + PNG (1:1 / 400x400) | 4 huy hiệu 3D isometric cho Remote Signing, USB Token, Server HSM, eInvoice | Render 3D Fluent | **P0 (Demo)** |
| **C** | **Product Showcase** | `ca2-usb-token-3d.png`<br>`ca2-remote-signing-3d.png`<br>`ca2-hsm-server-3d.png`<br>`ca2-einvoice-mockup.png` | PNG trong suốt (4:3 / 800x600) | Sản phẩm phần cứng và màn hình ứng dụng chuyên nghiệp, ánh sáng studio | Render 3D studio độc quyền | **P0 (Demo)** |
| **D** | **Business Scenarios** | `scenario-accountant.jpg`<br>`scenario-ceo-approval.jpg`<br>`scenario-hr-contract.jpg` | WebP/JPG (16:9 / 960x540) | Ảnh chụp chân thực kế toán kê khai thuế, lãnh đạo phê duyệt từ xa, phòng nhân sự ký HĐLĐ điện tử | Ảnh bản quyền có giấy phép thương mại | **P1** |
| **E** | **Trust & Security** | `etsi-eidas-certified.svg`<br>`root-ca-seal.png`<br>`fips-140-2-badge.svg` | SVG Vector / PNG 512px | Huy hiệu chuẩn hóa tuân thủ pháp lý (Bộ TT&TT, ETSI, FIPS 140-2) | Vector pháp lý chính thức | **P1** |
| **F** | **Closing CTA Banner** | `cta-consultant-expert.png` | PNG trong suốt (1:1 / 600x600) | Chuyên viên tư vấn an ninh số cầm tablet hiển thị báo giá ưu đãi 2026 | Nhiếp ảnh thương mại tối ưu | **P1** |

---

## 4. Cấu Trúc Thư Mục Lưu Trữ Tài Sản (`public/images/`)

```
public/images/
├── hero/
│   ├── hero-digital-trust-3d.png
│   └── hero-mobile-crop.png
├── products/
│   ├── ca2-usb-token-3d.png
│   ├── ca2-remote-signing-3d.png
│   ├── ca2-hsm-server-3d.png
│   └── ca2-smart-invoice-mockup.png
├── solutions/
│   ├── ecosystem-hub-3d.png
│   ├── remote-signing-pill.png
│   ├── usb-token-pill.png
│   ├── hsm-server-pill.png
│   └── einvoice-pill.png
├── use-cases/
│   ├── scenario-accountant-tax.jpg
│   ├── scenario-ceo-remote-sign.jpg
│   └── scenario-hr-contracts.jpg
├── security/
│   ├── etsi-seal.svg
│   ├── root-ca-shield.svg
│   └── fips-badge.svg
├── illustrations/
│   └── security-mesh-network.svg
└── campaign/
    └── cta-consultant-support.png
```

---

## 5. Quy Chuẩn Kỹ Thuật (Technical Guidelines)

1. **Hiệu năng & Tối ưu hóa**:
   - Mọi hình ảnh hiển thị trên giao diện người dùng sử dụng component `next/image` với `sizes`, `width`, `height` cố định để triệt tiêu hiện tượng giật cục bố cục (CLS = 0).
   - Ảnh Hero nằm trong khung nhìn đầu tiên (Above the Fold) được thiết lập thuộc tính `priority`.
   - Các ảnh thuộc Section B, C, D, E sử dụng `loading="lazy"` tự động.
2. **Khả năng tiếp cận (Accessibility - A11y)**:
   - 100% thuộc tính `alt` được viết bằng tiếng Việt rõ ràng, mô tả đúng công năng (VD: `alt="Minh họa USB Token bảo mật CA2 và cổng ký số từ xa"`).
   - Tuyệt đối không nhúng chữ quan trọng vào file ảnh; mọi tiêu đề, giá cước, số liệu đều là văn bản HTML để máy tìm kiếm (SEO) và trình đọc màn hình dễ dàng thu thập.
3. **Responsive đa độ phân giải**:
   - Kiểm tra hiển thị chuẩn xác tại **1440px, 1024px, 768px, 390px**.
   - Trên màn hình 390px, các khối hình ảnh được sắp xếp theo chiều dọc với tỷ lệ co giãn linh hoạt (`w-full h-auto`), không gây tràn màn hình ngang.
