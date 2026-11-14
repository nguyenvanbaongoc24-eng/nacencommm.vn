# Danh Mục Tài Sản Thị Giác (Visual Assets Register) — nacencomm.vn Redesign
## Hệ Thống Minh Họa SaaS Cao Cấp: Vector 3D & Giao Diện Xếp Lớp (Layered UI Showcase)

> **Dự án**: Redesign Website Doanh nghiệp Nacencomm (`nacencomm.vn`)  
> **Nhánh**: `feat/ag-visual-richness`  
> **Phiên bản chuẩn hóa**: 2.0 (High-End Enterprise SaaS & Code-Driven Layered Visuals)  
> **Giấy phép & Bản quyền**:
> - Toàn bộ biểu tượng và đồ họa 3D được tự dựng (self-authored) bằng mã nguồn SVG Vector và kết xuất WebP tối ưu bởi Antigravity Design System, thuộc bản quyền nội bộ dự án Nacencomm 2026 (MIT/Proprietary).
> - Tuyệt đối không dùng ảnh AI chứa chữ, không logo thương hiệu ngoài luồng, không ảnh bản quyền chưa được cấp phép.
> - Các vị trí cần ảnh chụp thực tế của thiết bị phần cứng, trụ sở hoặc con người được gắn component `<OfficialAssetSlot />` và ghi nhận chi tiết tại [asset-requests.md](file:///d:/NACENCOMM%20WEB%202026/research/asset-requests.md).

---

## 1. Kiến Trúc Thị Giác Hero (Layered SaaS UI Showcase)

Khu vực **Hero** dựng bằng **React / Tailwind CSS / SVG xếp lớp + Ảnh ứng dụng chính thức** (`components/home/HeroProductShowcase.tsx`):
1. **Khung trình duyệt (Browser Window Mockup)**:
   - Thanh điều hướng: Traffic light dots, nhãn trung tính `Cổng ký số (minh họa)` (không dùng tên miền chưa xác nhận), huy hiệu `[Minh họa]`.
   - Danh sách văn bản chờ ký: `Hop_dong_dich_vu_CNTT_2026.pdf` (1.4 MB, CA2 Remote Signing) và `Hoa_don_GTGT_0028491.xml` (Chữ ký số hợp lệ).
   - Thanh trạng thái: Chứng thư số công cộng CA2 • Nghị định 130/2018/NĐ-CP.
2. **Khung điện thoại di động (Smartphone Mockup)**:
   - Hiển thị **ảnh chụp màn hình ứng dụng CA2 Remote Signing chính thức** (`/images/official/ca2-remote-signing-screen.webp`) — đã ẩn ID cá nhân thành `ID: 000000 (Mẫu)`, đã che Dynamic Island.
   - Responsive: 180px trên mobile, 195px trên desktop, object-cover object-top.
3. **Thẻ nổi tương tác (Floating Cards — Chỉ nhãn đã xác thực)**:
   - Thẻ 1: "Ký số thành công" với nhãn `ĐÃ KÝ` và dòng "Trạng thái văn bản (Minh họa)".
   - Thẻ 2: Chứng thư số mẫu (Serial `00:00:00:00:00`, thuê bao `NGUYỄN VĂN MẪU`, nhãn `Minh họa`).
   - Thẻ 3: "Xác thực ứng dụng" — `Đăng nhập Face ID • Mã PIN` (khớp ảnh app thật, đã xác thực).
   - Hiệu ứng trôi nhẹ (≤ 6px, chu kỳ 6.5s - 8.5s), tự động tắt khi `prefers-reduced-motion`.

---

## 2. Bảng Danh Mục Bộ Biểu Tượng & Minh Họa Vector 3D (Đồng Bộ Phong Cách, Nền Trong Suốt)

Tất cả các tài sản đều tuân thủ:
- **Nền trong suốt (Alpha Channel)**, không còn dải gradient đen `bg-slate-950` đè lên ảnh.
- **100% Text-Free**: Không có chữ CA2, không nhãn FIPS 140-2, Cloud SCAL2, 3D Visual.
- **Dung lượng siêu nhẹ**: Mỗi tệp dưới **45 KB** (vượt xa chỉ tiêu < 150KB).

| STT | Tên tài sản | Định dạng gốc | Đường dẫn WebP (1440w) | Dung lượng | Đường dẫn WebP (390w) | Dung lượng | Giấy phép & Nguồn gốc | Vị trí áp dụng |
| :---: | :--- | :---: | :--- | :---: | :--- | :---: | :---: | :--- |
| **1** | **Remote Signing** | SVG Vector | `public/images/products/remote-signing-1440.webp` | **17.0 KB** | `public/images/products/remote-signing-390.webp` | **8.7 KB** | Tự dựng (MIT) | `ComparisonSection.tsx`, `SolutionGroups.tsx` |
| **2** | **USB Token** | SVG Vector | `public/images/products/usb-token-1440.webp` | **26.9 KB** | `public/images/products/usb-token-390.webp` | **13.8 KB** | Tự dựng (MIT) | `ComparisonSection.tsx`, `SolutionGroups.tsx` |
| **3** | **HSM Server** | SVG Vector | `public/images/products/hsm-server-1440.webp` | **22.0 KB** | `public/images/products/hsm-server-390.webp` | **11.5 KB** | Tự dựng (MIT) | `ComparisonSection.tsx`, `SolutionGroups.tsx` |
| **4** | **eInvoice** | SVG Vector | `public/images/products/einvoice-1440.webp` | **10.4 KB** | `public/images/products/einvoice-390.webp` | **5.4 KB** | Tự dựng (MIT) | `SolutionGroups.tsx` |
| **5** | **eContract** | SVG Vector | `public/images/products/econtract-1440.webp` | **20.6 KB** | `public/images/products/econtract-390.webp` | **10.8 KB** | Tự dựng (MIT) | `SolutionGroups.tsx` |
| **6** | **Security Trust** | SVG Vector | `public/images/security/security-trust-1440.webp` | **40.8 KB** | `public/images/security/security-trust-390.webp` | **20.5 KB** | Tự dựng (MIT) | `TrustBadges.tsx` |
| **7** | **Ecosystem Hub** | SVG Vector | `public/images/solutions/ecosystem-hub-1440.webp` | **12.5 KB** | `public/images/solutions/ecosystem-hub-390.webp` | **5.2 KB** | Tự dựng (MIT) | `SolutionGroups.tsx` |
| **8** | **Closing CTA** | SVG Vector | `public/images/campaign/closing-cta-1440.webp` | **11.2 KB** | `public/images/campaign/closing-cta-390.webp` | **4.9 KB** | Tự dựng (MIT) | `ClosingCta.tsx` |

---

## 3. Ảnh Chính Thức Đã Tích Hợp (Official Assets — Integrated)

Các ảnh thực tế đã được xử lý (che dữ liệu cá nhân, cắt gọn, xuất WebP) và tích hợp vào giao diện:

| STT | Tên tài sản | Đường dẫn | Dung lượng | Vị trí áp dụng | Nguồn gốc & Xử lý |
| :---: | :--- | :--- | :---: | :--- | :--- |
| **O1** | **USB Token CA2 (1x)** | `public/images/official/ca2-usb-token.webp` | **8.4 KB** | `/product/chu-ky-so-usb-token`, So sánh | Ảnh do chủ dự án cung cấp. Cắt gọn, nền studio trong suốt, xuất WebP quality 85. |
| **O2** | **USB Token CA2 (2x)** | `public/images/official/ca2-usb-token-2x.webp` | **16.0 KB** | `/product/chu-ky-so-usb-token` (HiDPI) | Bản 2x retina từ cùng ảnh gốc. |
| **O3** | **Hộp sản phẩm Token** | `public/images/official/ca2-token-box-group.webp` | **62.6 KB** | `/product/chu-ky-so-usb-token` | 3 hộp + 3 token, ảnh chủ dự án cung cấp. |
| **O4** | **App CA2 Remote Signing** | `public/images/official/ca2-remote-signing-screen.webp` | **17.3 KB** | Hero (`/`), `/product/chu-ky-so-tu-xa` | Ảnh chụp màn hình iPhone chính thức. Đã che: ID 597471 → `000000 (Mẫu)`, Dynamic Island. |

> **Ghi chú về các tệp ảnh chân dung (`customer-story-b2b-avatar-*.webp`)**:  
> Theo yêu cầu của P0.1, toàn bộ 3 tệp ảnh chân dung này đã được **gỡ bỏ hoàn toàn khỏi dự án và git** (`git rm`). Nguồn gốc ban đầu của các ảnh này là ảnh người mẫu thương mại (stock photo), KHÔNG PHẢI khách hàng thật hay đại diện pháp lý của đối tác Nacencomm. Do đó, việc xóa bỏ và thay bằng khối "Kịch bản ứng dụng" (mô tả quy trình nghiệp vụ thuần túy không ảnh người, không tên khách hàng, không số liệu) bảo đảm tuân thủ nguyên tắc trung thực và bảo vệ thông tin.

## 5. Danh Mục Ảnh Đã Tích Hợp Trong PHẦN G (Ảnh Thật & Ảnh Minh Họa Đồ Họa)

Toàn bộ các tệp ảnh dưới đây đã được xử lý bằng `sharp`, xuất chuẩn định dạng WebP, chia 3 kích thước responsive (1440w, 768w, 390w), dung lượng mỗi tệp đều dưới 75 KB (đạt chỉ tiêu nghiêm ngặt < 150 KB).

| STT | Tên tài sản | Nguồn gốc | Phân nhóm | Giấy phép | Ngày xử lý | Tệp đầu ra (public/images/) | Dung lượng | Vị trí áp dụng & Ghi chú |
| :---: | :--- | :--- | :--- | :--- | :---: | :--- | :---: | :--- |
| **G1** | **Hero Doanh Nhân Ký Số** | `Design/171dcef6-*.png` | Ảnh AI | Dự án Nacencomm 2026 | 13/11/2026 | `hero/hero-person-1440.webp`<br>`hero/hero-person-768.webp`<br>`hero/hero-person-390.webp` | 40.3 KB<br>19.5 KB<br>13.3 KB | `HeroPhotoStage.tsx` trang chủ (`/`).<br>*Ghi chú*: Do AI tạo, không phải người thật, trang trí. Art direction riêng cho 390px đảm bảo người nằm trọn trong khung. |
| **G2** | **Nền Công Nghệ Sóng Xanh** | `Design/ba5e7bf5-*.png` | Ảnh AI đồ họa | Dự án Nacencomm 2026 | 13/11/2026 | `backgrounds/tech-wave-bg-1440.webp`<br>`backgrounds/tech-wave-bg-768.webp`<br>`backgrounds/tech-wave-bg-390.webp` | 21.3 KB<br>8.0 KB<br>3.3 KB | `RegistrationSteps.tsx`, `ClosingCta.tsx`, `uu-dai/[slug]`.<br>*Ghi chú*: Đồ họa trừu tượng không chữ, phủ lớp navy để chữ trắng đạt WCAG AAA. |
| **G3** | **Thẻ Kế Toán & Tài Chính** | `Design/de1648c4-*.png` | Ảnh AI | Dự án Nacencomm 2026 | 13/11/2026 | `audience/audience-ke-toan-1440.webp`<br>`audience/audience-ke-toan-768.webp`<br>`audience/audience-ke-toan-390.webp` | 24.6 KB<br>15.6 KB<br>8.9 KB | `AudienceQuickSelect.tsx` (thẻ Kế toán).<br>*Ghi chú*: Do AI tạo, không phải người thật, trang trí. |
| **G4** | **Thẻ Lãnh Đạo & Phê Duyệt** | `Design/bb5c80fb-*.png` | Ảnh AI | Dự án Nacencomm 2026 | 13/11/2026 | `audience/audience-lanh-dao-1440.webp`<br>`audience/audience-lanh-dao-768.webp`<br>`audience/audience-lanh-dao-390.webp` | 22.7 KB<br>14.9 KB<br>8.6 KB | `AudienceQuickSelect.tsx` (thẻ Lãnh đạo).<br>*Ghi chú*: Do AI tạo, không phải người thật, trang trí. |
| **G5** | **Thẻ Hệ Thống Lớn Datacenter** | `Design/d36e10a5-*.png` | Ảnh AI | Dự án Nacencomm 2026 | 13/11/2026 | `audience/audience-he-thong-1440.webp`<br>`audience/audience-he-thong-768.webp`<br>`audience/audience-he-thong-390.webp` | 42.8 KB<br>25.9 KB<br>13.3 KB | `AudienceQuickSelect.tsx` (thẻ Hệ thống lớn).<br>*Ghi chú*: Do AI tạo, trang trí hạ tầng máy chủ. |
| **G6** | **Thẻ Doanh Nghiệp SME** | `Design/24b0f1a6-*.png` | Ảnh AI | Dự án Nacencomm 2026 | 13/11/2026 | `audience/audience-sme-1440.webp`<br>`audience/audience-sme-768.webp`<br>`audience/audience-sme-390.webp` | 25.8 KB<br>16.4 KB<br>9.3 KB | `AudienceQuickSelect.tsx` (thẻ SME).<br>*Ghi chú*: Do AI tạo, không phải người thật, trang trí. |
| **G7** | **Bộ Hộp & Token Thật (Real Studio)** | `Design/23f91f1e-*.jpg` | Ảnh thật Nacencomm | Bản quyền Nacencomm | 13/11/2026 | `official/ca2-token-box-real-1440.webp`<br>`official/ca2-token-box-real-768.webp`<br>`official/ca2-token-box-real-390.webp` | 61.0 KB<br>30.9 KB<br>11.7 KB | `RegistrationSteps.tsx` (bước 3), `app/product/[slug]`.<br>*Ghi chú*: Ảnh chụp thật của công ty, đã kiểm tra không chứa serial hay thông tin nhạy cảm. |
| **G8** | **Cận Cảnh Token Thật (Real Studio)** | `Design/f5ebf275-*.jpg` | Ảnh thật Nacencomm | Bản quyền Nacencomm | 13/11/2026 | `official/ca2-token-closeup-real-1440.webp`<br>`official/ca2-token-closeup-real-768.webp`<br>`official/ca2-token-closeup-real-390.webp` | 71.0 KB<br>36.5 KB<br>16.4 KB | Trang sản phẩm USB Token.<br>*Ghi chú*: Ảnh chụp thật của công ty, góc chéo cận cảnh. |

---

## 6. Ảnh Chưa Có — Vẫn Giữ `<OfficialAssetSlot />` (Pending)

Các vị trí sau vẫn hiển thị khung giữ chỗ, chờ phòng thương hiệu bàn giao:

| Tên tài sản | Vị trí | Trạng thái |
| :--- | :--- | :--- |
| Máy chủ HSM Server | `/product/chu-ky-so-hsm-*`, Bảng so sánh trang chủ | Chờ ảnh chụp thiết bị tại datacenter |
| Trụ sở Nacencomm | `/introduce` | Chờ ảnh chụp tòa nhà văn phòng |
| Chứng chỉ ISO 27001 scan | `/introduce`, `/policy` | Chờ bản scan còn hiệu lực |
| Ảnh chân dung người tách nền (nền trắng) | Bổ sung khi có yêu cầu mới | Ghi trong [asset-requests.md](file:///d:/NACENCOMM%20WEB%202026/research/asset-requests.md) để người dùng tạo thêm |
