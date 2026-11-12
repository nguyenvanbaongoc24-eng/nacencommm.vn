# Danh Mục Tài Sản Thị Giác (Visual Assets Register) — nacencomm.vn Redesign
## Hệ Thống Minh Họa 3D Chuẩn WebP (< 150KB) & Đa Độ Phân Giải (1440 / 390)

> **Dự án**: Redesign Website Doanh nghiệp Nacencomm (`nacencomm.vn`)  
> **Nhánh**: `feat/ag-visual-richness`  
> **Tiêu chuẩn tuân thủ**:
> 1. **Tuyệt đối Text-Free**: Không chứa chữ, không logo thương hiệu, không chữ ký, không con dấu.
> 2. **Không sao chép thiết bị / chứng nhận thật**: Sử dụng ẩn dụ công nghệ 3D (3D technology metaphor), hiện đại, thanh lịch.
> 3. **Bảng so sánh, tiêu đề & CTA**: Dựng 100% bằng HTML/CSS semantic và Tailwind tokens từ `DESIGN.md`.
> 4. **Định dạng & Dung lượng**: 100% định dạng **WebP**, mỗi tệp đều **dưới 150KB** (thực tế từ 2.9 KB đến 15.1 KB, tối ưu vượt trội cho Lighthouse Mobile).
> 5. **Đa độ phân giải**: Cung cấp phiên bản `1440` (cho màn hình lớn/desktop) và `390` (cho mobile responsive).

---

## 1. Nguồn Tạo Ảnh & Quy Trình Tạo Lập Kỹ Thuật

- **Môi trường tạo lập**: Sử dụng pipeline tự động hóa Node.js + Playwright Headless Chromium Engine kết hợp thư viện xử lý ảnh công nghiệp `sharp` (`scripts/generate-clean-webp-illustrations.mjs`).
- **Quy trình dựng hình**:
  1. Dựng các khung cảnh 3D bằng HTML5 Canvas, SVG Vector filters, ánh sáng đa tầng, vật liệu kính mờ glassmorphism bán trong suốt (`backdrop-filter`), góc nhìn isometric và bảng màu thương hiệu chuẩn (`#0055E6` Primary Blue, `#EAF4FF` Tint, `#FFFFFF` Pure White, `#102A56` Dark Navy, `#FF8A24` Amber Accent).
  2. Kết xuất khung cảnh độ phân giải cao qua Playwright với `deviceScaleFactor: 2` (Retina 2x).
  3. Xử lý nén và xuất bản qua `sharp`:
     - Phiên bản Desktop (1440w): Chiều rộng 1200px, WebP quality 82, effort 6, loại bỏ toàn bộ metadata thừa.
     - Phiên bản Mobile (390w): Chiều rộng 600px, WebP quality 80, effort 6.
  4. Kiểm định tự động: Script sẽ ném lỗi nếu bất kỳ tệp nào vượt quá ngưỡng 150KB. (Thực tế toàn bộ tệp đều dưới 16KB).

---

## 2. Bảng Danh Mục 11 Nhóm Tài Sản Minh Họa (22 Tệp WebP)

| STT | Nhóm minh họa | Đường dẫn Desktop (1440w) | Dung lượng 1440 | Đường dẫn Mobile (390w) | Dung lượng 390 | Vị trí sử dụng & Alt Text tiếng Việt |
| :---: | :--- | :--- | :---: | :--- | :---: | :--- |
| **1** | **Hero** | `public/images/hero/hero-illustration-1440.webp` | **15.1 KB** | `public/images/hero/hero-illustration-390.webp` | **6.0 KB** | `components/home/Hero.tsx`<br>`alt="Minh họa không gian làm việc ký số và bảo mật giao dịch số"`<br>*(Thuộc tính `priority`, LCP tối ưu)* |
| **2** | **Hệ sinh thái số** | `public/images/solutions/ecosystem-hub-1440.webp` | **13.7 KB** | `public/images/solutions/ecosystem-hub-390.webp` | **4.8 KB** | `components/home/SolutionGroups.tsx`<br>`alt="Sơ đồ minh họa hệ sinh thái kết nối các giải pháp giao dịch số"` |
| **3** | **Remote Signing** | `public/images/products/remote-signing-1440.webp` | **10.4 KB** | `public/images/products/remote-signing-390.webp` | **3.8 KB** | `components/home/ComparisonSection.tsx` & `SolutionGroups.tsx`<br>`alt="Minh họa giải pháp ký số từ xa qua ứng dụng di động"` |
| **4** | **USB Token** | `public/images/products/usb-token-1440.webp` | **10.8 KB** | `public/images/products/usb-token-390.webp` | **4.2 KB** | `components/home/ComparisonSection.tsx` & `SolutionGroups.tsx`<br>`alt="Minh họa thiết bị phần cứng ký số bảo mật PKI"` |
| **5** | **Server HSM** | `public/images/products/hsm-server-1440.webp` | **11.1 KB** | `public/images/products/hsm-server-390.webp` | **4.2 KB** | `components/home/ComparisonSection.tsx` & `SolutionGroups.tsx`<br>`alt="Minh họa máy chủ ký số HSM doanh nghiệp tốc độ cao"` |
| **6** | **eInvoice** | `public/images/products/einvoice-1440.webp` | **7.2 KB** | `public/images/products/einvoice-390.webp` | **2.9 KB** | `components/home/SolutionGroups.tsx`<br>`alt="Minh họa quy trình phát hành hóa đơn điện tử và dấu thời gian"` |
| **7** | **eContract** | `public/images/products/econtract-1440.webp` | **8.0 KB** | `public/images/products/econtract-390.webp` | **3.2 KB** | `components/home/SolutionGroups.tsx`<br>`alt="Minh họa phần mềm hợp đồng điện tử eContract"` |
| **8** | **TPPOS** | `public/images/products/tppos-pos-1440.webp` | **9.1 KB** | `public/images/products/tppos-pos-390.webp` | **3.3 KB** | `components/home/SolutionGroups.tsx`<br>`alt="Minh họa giải pháp quản lý bán hàng TPPOS"` |
| **9** | **Bitdefender** | `public/images/security/bitdefender-cyber-1440.webp` | **8.1 KB** | `public/images/security/bitdefender-cyber-390.webp` | **3.1 KB** | `components/home/SolutionGroups.tsx`<br>`alt="Minh họa an ninh mạng và bảo vệ điểm cuối doanh nghiệp"` |
| **10** | **Bảo mật & Tin cậy** | `public/images/security/security-trust-1440.webp` | **8.0 KB** | `public/images/security/security-trust-390.webp` | **2.9 KB** | `components/home/TrustBadges.tsx`<br>`alt="Minh họa kiến trúc an ninh mật mã và bảo mật đa tầng"` |
| **11** | **CTA Cuối trang** | `public/images/campaign/closing-cta-1440.webp` | **7.9 KB** | `public/images/campaign/closing-cta-390.webp` | **3.2 KB** | `components/home/ClosingCta.tsx`<br>`alt="Minh họa trung tâm tư vấn và hỗ trợ kỹ thuật khách hàng 24/7"` |

---

## 3. Đánh Giá Hiệu Năng & Tối Ưu Tải Trang

- **Tổng dung lượng toàn bộ 22 ảnh WebP**: ~160 KB (chỉ xấp xỉ dung lượng của 1 bức ảnh JPEG thông thường).
- **Mức tiết kiệm băng thông**: Giảm **> 98%** so với ảnh PNG raster trước đây (~10MB xuống ~0.16MB).
- **Thuộc tính tải tối ưu**:
  - Ảnh Hero: Thiết lập `priority={true}` giúp tối ưu hóa LCP (Largest Contentful Paint) ngay lần tải đầu tiên.
  - 10 nhóm ảnh còn lại: Thiết lập mặc định `loading="lazy"` của Next.js `Image`, chỉ tải khi người dùng cuộn đến gần màn hình hiển thị.
  - Tích hợp chuẩn WebP tương thích 100% các trình duyệt hiện đại (Chrome, Safari iOS, Firefox, Edge).
