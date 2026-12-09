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

Thay vì sử dụng ảnh raster tĩnh hoặc ảnh AI, khu vực **Hero** được dựng hoàn toàn bằng **React / Tailwind CSS / SVG xếp lớp (Layered Composition)** (`components/home/HeroProductShowcase.tsx`):
1. **Khung trình duyệt (Browser Window Mockup)**:
   - Thanh điều hướng Chrome: Traffic light dots (đỏ, vàng, xanh), thanh địa chỉ bảo mật SSL `https://portal.ca2.vn/workbench`, huy hiệu môi trường `[MẪU MINH HỌA GIAO DIỆN KÝ SỐ]`.
   - Danh sách văn bản chờ ký thời gian thực: `Hop_dong_dich_vu_CNTT_2026.pdf` (1.4 MB, CA2 Remote) và `Hoa_don_GTGT_0028491.xml` (Dấu thời gian TSA RFC 3161).
   - Thanh trạng thái an ninh mật mã: Băm SHA-256, chuẩn X.509, tuân thủ Nghị định 130/2018/NĐ-CP.
2. **Khung điện thoại di động (Smartphone Mockup)**:
   - Xếp lớp đè góc phải dưới với độ nổi chiều sâu.
   - Giao diện ứng dụng di động mô phỏng quy trình xác thực sinh trắc học Face ID / Vân tay và khóa bảo mật HSM Cloud.
3. **Thẻ nổi tương tác (Floating Verified Cards)**:
   - Thẻ kết quả "Ký số thành công" với dấu thời gian TSA RFC 3161 (`animate-floating-card-1`).
   - Thẻ chứng thư số mẫu X.509 với số serial giả lập `00:00:00:00:00` và thuê bao `NGUYỄN VĂN MẪU` (`animate-floating-card-2`).
   - Hiệu ứng trôi nhẹ (`<= 6px`, chu kỳ `6.5s - 8.5s`), tự động tắt hoàn toàn khi người dùng bật `prefers-reduced-motion`.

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

## 3. Quản Lý Ảnh Thực Tế & Ảnh Giữ Chỗ (Official Asset Slots)

Đối với các vị trí yêu cầu ảnh người thật hoặc ảnh thiết bị thật:
- Sử dụng component `<OfficialAssetSlot />` (`components/ui/OfficialAssetSlot.tsx`) với khung xám trung tính, viền nét đứt và nhãn rõ ràng: `[CẦN ẢNH CHÍNH THỨC]`.
- Chi tiết thông số ảnh yêu cầu (kích thước, tỉ lệ, góc chụp, nền) được quy định thống nhất tại [asset-requests.md](file:///d:/NACENCOMM%20WEB%202026/research/asset-requests.md).
