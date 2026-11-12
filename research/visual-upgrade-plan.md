# Kế Hoạch Nâng Cấp Hệ Thống Thị Giác & Hình Ảnh (Visual Upgrade Plan)
## Nacencomm Web 2026 — "Premium Enterprise Technology & Digital Ecosystem"

> **Dự án**: Thiết kế lại website Nacencomm (`nacencomm.vn`)  
> **Giai đoạn**: AG-08 Visual Richness & Image System Upgrade  
> **Nhánh thực hiện**: `feat/ag-visual-richness`  
> **Tác giả**: Senior Creative Frontend Engineer & Art Director  
> **Mục tiêu**: Nâng tầm thẩm mỹ website lên chuẩn Enterprise SaaS toàn cầu (Microsoft Fluent 3D, Apple Enterprise Aesthetic, soft glassmorphism). Tuyệt đối tuân thủ quy tắc **Image-as-Visual-Asset**: Không nhúng chữ/bảng/tiếng Việt vào ảnh; toàn bộ thông tin, bảng so sánh và CTA được dựng bằng frontend HTML/CSS.

---

## 1. Kết Quả Nghiên Cứu & Đánh Giá Hiện Trạng (Visual Audit)

### 1.1. Khảo sát Website đang vận hành (`https://nacencomm.vn`)
- **Điểm mạnh**:
  - Sở hữu thương hiệu CA2 uy tín quốc gia, giấy phép Bộ TT&TT, chuẩn châu Âu ETSI eIDAS.
  - Hero slider có sự xuất hiện của ảnh chụp doanh nghiệp thực tế.
- **Hạn chế lớn**:
  - **Thiếu hình ảnh phần cứng vật lý**: Các sản phẩm như Chữ ký số USB Token và Server HSM chỉ là các mảng màu bo tròn (color blob) trừu tượng, không có render phần cứng chuyên dụng.
  - **Sơ đồ hệ sinh thái dạng ảnh Canva tĩnh**: Tệp `Thiet_ke_chua_co_ten_6b27072fa6.png` độ phân giải thấp, không responsive, chữ vỡ trên màn hình retina.
  - **Chữ trong ảnh**: Nhiều banner cũ đưa toàn bộ tiêu đề và nội dung vào trong tệp ảnh, khiến giao diện không thể đọc bằng trợ năng và không chuẩn responsive.

### 1.2. Khắc phục Triệt để trên Website Mới (D:\NACENCOMM WEB 2026)
- **Tách bạch hoàn toàn giữa Visual và Content**:
  - **Hình ảnh**: Chỉ là các visual asset 3D hỗ trợ chiều sâu, hoàn toàn **text-free** (không có chữ, không có tiếng Việt, không có bảng so sánh trong ảnh).
  - **Frontend**: Mọi tiêu đề H1/H2, mô tả, badge chứng thực, bảng so sánh 3 cột, thông số kỹ thuật, form và nút CTA được lập trình bằng HTML/CSS ngữ nghĩa kết hợp token từ `DESIGN.md`.

---

## 2. Quy Tắc & Master Prompt Tạo Ảnh Minh Họa

### 2.1. Quy tắc bắt buộc
1. **Không render đoạn text dài trong ảnh**.
2. **Không render tiếng Việt trong ảnh**.
3. **Không render bảng so sánh bằng chữ trong ảnh**.
4. **Chỉ tạo illustration assets**: Hero, Product, Security, Use-case, Decorative.
5. **Tất cả heading, paragraph, bullet, CTA, pricing, comparison table phải dựng bằng frontend**.

### 2.2. Phong cách nghệ thuật
- **Phong cách**: Premium Enterprise SaaS, Microsoft Fluent 3D, soft glassmorphism, Corporate technology.
- **Màu sắc**: Xanh dương `#0055E6` chủ đạo, nền xanh nhạt `#EAF4FF`, trắng `#FFFFFF`, dark navy `#102A56`, điểm xuyết cam `#FF8A24` (rất nhỏ).
- **Cảm giác**: Sạch, sáng, hiện đại, có chiều sâu không gian, không rối mắt, không "AI poster/infographic".
- **Negative Prompt chung**:
  > `Avoid: poster layout, infographic style, Vietnamese typography, long paragraphs, distorted text, fake UI text, cluttered composition, low-quality icon style, cartoonish look, too many floating elements, noisy background, stock-photo look, cheap AI aesthetic, heavy shadows, dark muddy colors, awkward anatomy, unrealistic perspective.`

---

## 3. Danh Mục 9 Tài Sản Thị Giác Đã Hoàn Thành

Tất cả 9 tài sản hình ảnh 3D đã được tạo lập với độ phân giải Retina 2x và lưu trữ tại `public/images/`:

| STT | Tài sản | Đường dẫn | Mục đích sử dụng | Đặc điểm thị giác (Hoàn toàn Text-Free) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Hero 3D Illustration** | `public/images/hero/hero-digital-trust-3d.png` | Banner đầu trang chủ ([Hero.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/Hero.tsx)) | Laptop mạ kim loại, smartphone, các lớp tài liệu kính mờ floating, khiên bảo mật và con dấu CA2, vòng quỹ đạo ánh sáng. |
| **2** | **Digital Ecosystem** | `public/images/solutions/ecosystem-hub-3d.png` | Hệ sinh thái số ([SolutionGroups.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/SolutionGroups.tsx)) | Lõi tín nhiệm số trung tâm (CA2 Trust Core) liên kết 4 vệ tinh giải pháp với ánh sáng laser kết nối đồng bộ. |
| **3** | **Remote Signing** | `public/images/products/product-remote-signing-3d.png` | Bảng so sánh ([ComparisonSection.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/ComparisonSection.tsx)) | Smartphone 3D với vòng quét sinh trắc học FaceID/Cloud beacon, thẻ phê duyệt số trong suốt. |
| **4** | **USB Token PKI** | `public/images/products/product-usb-token-3d.png` | Bảng so sánh ([ComparisonSection.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/ComparisonSection.tsx)) | Thiết bị USB Token phần cứng hợp kim, đầu cắm mạ vàng, đèn LED trạng thái mã hóa PKI xanh phát sáng. |
| **5** | **Server HSM Appliance** | `public/images/products/product-hsm-3d.png` | Bảng so sánh ([ComparisonSection.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/ComparisonSection.tsx)) | Mô-đun máy chủ chuyên dụng 2U chuẩn phòng server, cổng quang fiber optic, dải đèn LED trạng thái đa luồng. |
| **6** | **eInvoice Workflow** | `public/images/products/product-einvoice-3d.png` | Giải pháp Hóa đơn điện tử | Thẻ tài liệu hóa đơn 3D kính mờ, con dấu đóng dấu thuế số cam, luồng xử lý giao dịch tinh tế. |
| **7** | **eContract Workflow** | `public/images/products/product-econtract-3d.png` | Giải pháp Hợp đồng điện tử | Cặp tài liệu thỏa thuận số đa bên, bút ký số phát quang, con dấu xác nhận hoàn tất ký kết. |
| **8** | **Trust & Security Shield** | `public/images/security/security-trust-shield-3d.png` | Chứng nhận & Bảo mật | Khiên cyber đa lớp kính mờ, lõi khóa mã hóa phần cứng an toàn, quỹ đạo bảo vệ dữ liệu. |
| **9** | **Final CTA Support Hub** | `public/images/campaign/cta-consultation-3d.png` | Form CTA cuối trang ([ClosingCta.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/ClosingCta.tsx)) | Cổng trung tâm tư vấn khách hàng, kết nối thiết bị đa nền tảng, huy hiệu tổng đài 24/7. |

---

## 4. Kiến Trúc Frontend Tương Ứng

### 4.1. Hero Section ([components/home/Hero.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/Hero.tsx))
- **Cột trái**: Tiêu đề H1 tiếng Việt chuẩn, mô tả, nút CTA kép ("Nhận tư vấn", "Xem báo giá"), cam kết cấp tốc.
- **Cột phải**:
  - Khung visual 3D hiển thị `hero-digital-trust-3d.png`.
  - Bên dưới là thẻ kiểm chứng tài liệu `signedDocMock` dựng bằng HTML/CSS (chứng thư số CA2 VALID, thuật toán mã hóa, dấu thời gian TSA RFC 3161).

### 4.2. Hệ Sinh Thái Giải Pháp ([components/home/SolutionGroups.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/SolutionGroups.tsx))
- Visual 3D `ecosystem-hub-3d.png` đóng vai trò Hub kết nối.
- 4 trụ cột nghiệp vụ được mã hóa thành 4 block thông tin HTML tương tác.
- 4 card giải pháp bên dưới hiển thị đầy đủ tính năng, bullet points và link điều hướng.

### 4.3. Bảng So Sánh 3 Loại Hình Chữ Ký Số ([components/home/ComparisonSection.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/ComparisonSection.tsx))
- **Tuyệt đối không dùng ảnh chụp bảng biểu**:
- Mỗi cột sản phẩm sở hữu 1 asset 3D riêng biệt đặt ở phần header:
  - Cột 1: `product-remote-signing-3d.png` + Badge "Cloud SCAL2".
  - Cột 2: `product-usb-token-3d.png` + Badge "FIPS 140-2".
  - Cột 3: `product-hsm-3d.png` + Badge "Enterprise 2U".
- Toàn bộ 6 tiêu chí kỹ thuật (Yêu cầu phần cứng, Thiết bị hỗ trợ, Tốc độ, Cơ chế an toàn, Đối tượng, Phương thức lưu trữ) được hiển thị dạng bảng semantic HTML/CSS với typography sắc nét và đạt chuẩn tương phản WCAG AA.

### 4.4. CTA Cuối Trang ([components/home/ClosingCta.tsx](file:///d:/NACENCOMM%20WEB%202026/components/home/ClosingCta.tsx))
- Khung visual `cta-consultation-3d.png` nằm cạnh thông tin Hotline `1900 54 54 07`.
- Cột phải là Form yêu cầu tư vấn trực tuyến với validation phía client.

---

## 5. Quy Trình Kiểm Thử & Đo Đạc Responsive

Sau mỗi lần cập nhật, hệ thống đều vượt qua:
1. `npm run lint`: 0 error, 0 warning.
2. `npm run build`: 27/27 routes biên dịch thành công.
3. `npm run test:e2e`: 5/5 Playwright tests passed.
4. Ảnh chụp kiểm tra tại 4 breakpoint chuẩn: Desktop (1440px), Laptop (1024px), Tablet (768px), Mobile (390px).
