# Hướng dẫn Chuẩn hóa Kích thước & Tối ưu Hình ảnh cho Creator (Creator Image Guide)

**Dự án:** Hệ thống CMS & Website Nacencomm CA2 (Next.js 16 + Strapi 5)  
**Mục tiêu:** Cung cấp quy chuẩn chi tiết về kích thước, tỷ lệ, định dạng và dung lượng tối đa cho đội ngũ biên tập (Content Creators), thiết kế đồ họa (Designers) và quản trị viên khi đăng tải tài nguyên lên hệ thống.

---

## 1. Bảng Tiêu chuẩn Hình ảnh theo Vị trí Hiển thị

| Vị trí sử dụng | Tỷ lệ khung hình | Kích thước đề xuất (px) | Kích thước tối thiểu (px) | Định dạng ưu tiên | Dung lượng tối đa | Ghi chú & Yêu cầu Alt text |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Ảnh đại diện thẻ tin (Thumbnail)** | **16:9** | **1200 × 675** | 800 × 450 | WebP (Q85), JPG | **< 120 KB** | Trọng tâm hình ảnh nằm giữa khung hình. Alt text: Tên chủ đề bài viết hoặc hành động chính. |
| **Banner đầu bài viết (Article Banner)** | **21:9** | **1920 × 820** | 1200 × 514 | WebP (Q85), JPG | **< 250 KB** | Ảnh góc rộng toàn cảnh, độ tương phản vừa phải để không lấn át văn bản. Alt text mô tả bối cảnh bài viết. |
| **Ảnh minh họa nội dung (In-body Image)** | **16:9** hoặc **4:3** | **1200 × 675** (hoặc 1200 × 900) | 720 × 405 | WebP (Q85), PNG | **< 150 KB** | Luôn có chú thích chân ảnh (`caption`) và thuộc tính `alt` mô tả trực quan chi tiết để tối ưu SEO & trợ năng. |
| **Ảnh đại diện tác giả (Avatar)** | **1:1** (Vuông/Tròn) | **192 × 192** | 96 × 96 | WebP (Q90), PNG | **< 40 KB** | Chụp cận cảnh chân dung nhân sự, nền đơn sắc sáng hoặc trong suốt. Alt text: "Họ và tên - Chức danh". |
| **Ảnh chia sẻ mạng xã hội (OpenGraph / OG)** | **1.91:1** | **1200 × 630** | 1200 × 630 | PNG, JPG | **< 300 KB** | Chứa logo thương hiệu Nacencomm + tiêu đề chính. Vùng an toàn chữ cách viền tối thiểu 60px. |
| **Ảnh sản phẩm / Thiết bị (Product)** | **16:10** hoặc **2:1** | **1200 × 750** | 800 × 500 | WebP, PNG (Transparent) | **< 100 KB** | Tách nền trong suốt hoặc đặt trên nền phẳng #F6F8FC. Vật thể chiếm ~70% chiều cao khung hình. |

---

## 2. Quy tắc Định dạng & Nén ảnh

1. **Định dạng WebP là chuẩn mặc định:**
   - Sử dụng WebP nén có tổn hao ở mức chất lượng `Quality 80 - 85%` để giảm 60 - 80% dung lượng so với JPG/PNG truyền thống mà không làm suy giảm chất lượng hiển thị.
2. **Khi nào dùng PNG:**
   - Chỉ sử dụng PNG khi cần giữ kênh trong suốt (Alpha channel) cho logo, biểu tượng, thiết bị PKI, USB Token đã cắt nền.
3. **Tuyệt đối tránh:**
   - Không tải ảnh định dạng thô nặng (BMP, TIFF, RAW).
   - Không tải ảnh JPG gốc trực tiếp từ máy ảnh/smartphone (> 5MB) lên CMS.
   - Không chèn văn bản chữ nhỏ hoặc thông tin nhạy cảm (mật khẩu, khóa riêng private key, số tài khoản cá nhân) vào ảnh.

---

## 3. Quy chuẩn Đặt tên File & Cấu trúc Thư mục CMS

- **Cú pháp đặt tên file:** `[danh-muc]-[noi-dung-chinh]-[kich-thuoc/ty-le].[dinh-dang]`
  - *Ví dụ đúng:* `hd-dien-tu-giao-dien-quan-ly-16x9.webp`
  - *Ví dụ đúng:* `tac-gia-nguyen-van-a-1x1.webp`
  - *Ví dụ sai:* `IMG_20261112_0945.JPG`, `ảnh 1.png`, `banner final v2 edit.webp`
- **Không dấu, không khoảng trắng, chỉ dùng chữ thường và dấu gạch nối `-`.**

---

## 4. Xử lý Trợ năng (Accessibility) & SEO

- Mọi thẻ ảnh `<Image />` phải có thuộc tính `alt` tiếng Việt có nghĩa và ngữ cảnh:
  - ✅ **Đúng:** `alt="Giao diện lập hóa đơn điện tử CA2 eInvoice trên máy tính"`
  - ❌ **Sai:** `alt="ảnh"`, `alt="banner"`, `alt="image123"`.
- Với ảnh mang tính trang trí thuần túy hoặc khung hình nền: Đặt `alt=""` và `aria-hidden="true"`.
