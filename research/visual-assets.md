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
| **O1** | **USB Token CA2 (1x)** | `public/images/official/ca2-usb-token.webp` | **8.4 KB** | `/product/chu-ky-so-usb-token` | Ảnh do chủ dự án cung cấp. Cắt gọn, nền studio, xuất WebP quality 85. |
| **O2** | **USB Token CA2 (2x)** | `public/images/official/ca2-usb-token-2x.webp` | **16.0 KB** | `/product/chu-ky-so-usb-token` (HiDPI) | Bản 2x retina từ cùng ảnh gốc. |
| **O3** | **Hộp sản phẩm Token** | `public/images/official/ca2-token-box-group.webp` | **62.6 KB** | `/product/chu-ky-so-usb-token` | 3 hộp + 3 token, ảnh chủ dự án cung cấp. |
| **O4** | **App CA2 Remote Signing** | `public/images/official/ca2-remote-signing-screen.webp` | **17.3 KB** | Hero (`/`), `/product/chu-ky-so-tu-xa` | Ảnh chụp màn hình iPhone chính thức. Đã che: ID 597471 → `000000 (Mẫu)`, Dynamic Island. |
| **O5** | **Chân dung B2B #1** | `public/images/official/customer-story-b2b-avatar-1.webp` | **11.8 KB** | Section câu chuyện khách hàng (trang chủ) | Stock portrait, chủ dự án cung cấp. Crop vuông, position attention. |
| **O6** | **Chân dung B2B #2** | `public/images/official/customer-story-b2b-avatar-2.webp` | **13.8 KB** | Section câu chuyện khách hàng (trang chủ) | Stock portrait, chủ dự án cung cấp. Crop vuông. |
| **O7** | **Chân dung B2B #3** | `public/images/official/customer-story-b2b-avatar-3.webp` | **14.9 KB** | Section câu chuyện khách hàng (trang chủ) | Stock portrait, chủ dự án cung cấp. Crop vuông, position attention. |

## 4. Ảnh Chưa Có — Vẫn Giữ `<OfficialAssetSlot />` (Pending)

Các vị trí sau vẫn hiển thị khung giữ chỗ, chờ phòng thương hiệu bàn giao:

| Tên tài sản | Vị trí | Trạng thái |
| :--- | :--- | :--- |
| Máy chủ HSM Server | `/product/chu-ky-so-hsm-*`, Bảng so sánh trang chủ | Chờ ảnh chụp thiết bị tại datacenter |
| Trụ sở Nacencomm | `/introduce` | Chờ ảnh chụp tòa nhà văn phòng |
| Chứng chỉ ISO 27001 scan | `/introduce`, `/policy` | Chờ bản scan còn hiệu lực |

Chi tiết thông số yêu cầu: [asset-requests.md](file:///d:/NACENCOMM%20WEB%202026/research/asset-requests.md).
