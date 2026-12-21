# Nacencomm CA2 — Phiên bản Website HTML Tĩnh Thuần (`/static-html`)

Phiên bản giao diện **HTML thuần + CSS thuần + Vanilla JavaScript**, không dùng React, không dùng Next.js, không dùng Tailwind build, không cần `npm install` hay bước build. Mở trực tiếp `index.html` trên trình duyệt hoặc đẩy nguyên thư mục `static-html/` lên bất kỳ hosting tĩnh nào (Nginx, Apache, IIS, Cloudflare Pages, GitHub Pages, S3…) là chạy ngay.

---

## 1. Cấu trúc thư mục

```text
static-html/
├── index.html                        # Trang chủ (14 section + Hero Carousel + Demo ký số)
├── bang-gia/
│   └── index.html                    # Bảng giá công khai (6 nhóm dịch vụ, bật/tắt VAT, 2 bộ ước tính)
├── san-pham/
│   ├── index.html                    # Danh mục 12 sản phẩm & dịch vụ
│   ├── chu-ky-so-tu-xa.html          # Chữ ký số từ xa CA2 Remote Signing
│   ├── chu-ky-so-usb-token.html      # Chữ ký số USB Token CA2
│   ├── chu-ky-so-hsm-1.html          # Máy chủ ký số HSM Server
│   ├── nen-tang-ky-so.html           # Nền tảng ký số CA2 Sign Platform
│   ├── dich-vu-dau-thoi-gian.html    # Dịch vụ Dấu thời gian CA2 TSA
│   ├── chu-ky-so-cho-website.html    # Chứng thư số SSL cho Website
│   ├── hoa-don-dien-tu.html          # Hóa đơn điện tử CA2 eInvoice
│   ├── phan-mem-ke-toan.html         # Phần mềm Kế toán Ca2 Accounting
│   ├── ke-khai-bao-hiem-xa-hoi.html  # Kê khai BHXH điện tử (eBH)
│   ├── ca2-co-van.html               # Hải quan & Xuất xứ điện tử CA2 CO-VAN
│   ├── bitdefender.html              # Phần mềm bảo mật Bitdefender
│   └── tppos.html                    # Phần mềm quản lý bán hàng TPPOS
├── giai-phap/
│   ├── index.html                    # Tổng quan giải pháp theo mô hình tổ chức
│   ├── doanh-nghiep-sme.html         # Giải pháp cho Doanh nghiệp SME
│   └── tap-doan-tai-chinh.html       # Giải pháp cho Ngân hàng & Tổ chức Tài chính
├── tin-tuc/
│   ├── index.html                    # Danh sách tin tức & kiến thức nghiệp vụ
│   ├── hoa-don-dien-tu-nacencomm-giai-phap-ca2-einvoice.html
│   ├── bitdefender-bao-mat-uu-dai-nacencomm.html
│   └── tppos-giai-phap-quan-ly-ban-hang-cho-nha-hang.html
├── ho-tro/
│   └── index.html                    # Trung tâm Hỗ trợ & Tra cứu chứng thư số
├── lien-he/
│   └── index.html                    # Yêu cầu báo giá (Wizard 3 bước) & Liên hệ
├── gioi-thieu/
│   └── index.html                    # Giới thiệu Nacencomm CA2 & Hệ sinh thái đối tác
├── dai-ly/
│   └── index.html                    # Đăng ký Hợp tác Đại lý & Đối tác Phân phối
├── chinh-sach/
│   └── index.html                    # Văn bản pháp lý, Giấy phép 414/GP-BTTTT, CP/CPS
├── cam-on/
│   └── index.html                    # Trang cảm ơn sau khi gửi form (đọc ?ref=...)
├── assets/
│   ├── css/
│   │   ├── fonts.css                 # @font-face self-host (Be Vietnam Pro + JetBrains Mono)
│   │   ├── style.css                 # CSS variables (:root), reset, Header, Footer, Contact Hub, Trust Ecosystem, Form, FAQ
│   │   ├── home.css                  # Style riêng của Trang chủ
│   │   ├── pricing.css               # Style riêng của Trang Bảng giá
│   │   └── pages.css                 # Style chung cho toàn bộ trang con
│   ├── js/
│   │   ├── main.js                   # JS chung: Mega Menu, Mobile Drawer, Contact Hub, Tabs, Lightbox, FAQ, Reveal, Lead Form
│   │   ├── home.js                   # JS Trang chủ: Hero Carousel, Signing Demo, Role Tabs, Product Carousel, News Carousel
│   │   ├── pricing.js                # JS Trang Bảng giá: VAT switcher, Sticky Subnav scroll-spy, 2 bộ ước tính gói
│   │   └── pages.js                  # JS Trang con: Quote Wizard 3 bước, Partner Form, Tra cứu chứng thư, Trang Cảm ơn
│   ├── img/
│   │   ├── brand/                    # Logo chính thức (nacencomm-logo.svg, nacencomm-logo-white.svg, nacencomm-symbol.svg, trust/)
│   │   ├── people/                   # Ảnh nhân vật (WebP + PNG fallback)
│   │   ├── products/                 # Ảnh sản phẩm (WebP + PNG fallback)
│   │   ├── solutions/                # Ảnh giải pháp & giao diện phần mềm (WebP + PNG fallback)
│   │   ├── partners/                 # Logo khách hàng (Bibo Mart, Logigo, Napas)
│   │   └── social/                   # Icon Facebook, Zalo, YouTube
│   └── fonts/                        # 30 file .woff2 self-host (đủ dấu tiếng Việt, không cần Google Fonts CDN)
└── README.md                         # Tài liệu này
```

---

## 2. Cách chạy Local & Deploy

### Cách 1: Mở trực tiếp bằng trình duyệt (không cần server)
- Vào thư mục `static-html/`, nhấp đúp mở `index.html`.
- Mọi đường dẫn CSS/JS/ảnh/liên kết nội bộ đều là **đường dẫn tương đối** (`assets/...` hoặc `../assets/...`), Header/Footer nằm trực tiếp trong HTML nên không bị lỗi CORS khi chạy qua `file://`.

### Cách 2: Chạy bằng 1 lệnh static server local (khuyến nghị khi test/dev)
Chọn 1 trong 3 lệnh sau tại thư mục `static-html/`:

```bash
# Dùng Node.js (không cần cài đặt trước)
npx serve . -l 4173

# Hoặc dùng Python 3
python -m http.server 4173

# Hoặc dùng VS Code Extension "Live Server" -> Open index.html
```

Sau đó mở trình duyệt tại `http://localhost:4173`.

### Deploy lên Production
Copy toàn bộ nội dung bên trong thư mục `static-html/` vào thư mục gốc của web server (`public_html/`, `/var/www/html/`, Nginx root, IIS, Cloudflare Pages…).

---

## 3. Bảng ánh xạ Trang → File HTML → CSS & JS

| Trang / Chức năng | File HTML | File CSS | File JS |
|---|---|---|---|
| **Trang chủ** | `index.html` | `fonts.css`, `style.css`, `home.css` | `main.js`, `home.js` |
| **Bảng giá dịch vụ** | `bang-gia/index.html` | `fonts.css`, `style.css`, `pricing.css` | `main.js`, `pricing.js` |
| **Danh mục 12 sản phẩm** | `san-pham/index.html` | `fonts.css`, `style.css`, `pages.css` | `main.js` |
| **Chi tiết 12 sản phẩm** | `san-pham/<slug>.html` | `fonts.css`, `style.css`, `pages.css` | `main.js` |
| **Tổng quan Giải pháp** | `giai-phap/index.html` | `fonts.css`, `style.css`, `pages.css` | `main.js` |
| **Chi tiết Giải pháp (2 trang)** | `giai-phap/doanh-nghiep-sme.html`, `tap-doan-tai-chinh.html` | `fonts.css`, `style.css`, `pages.css` | `main.js` |
| **Danh sách Tin tức** | `tin-tuc/index.html` | `fonts.css`, `style.css`, `pages.css` | `main.js` |
| **Chi tiết Bài viết (3 trang)** | `tin-tuc/<slug>.html` | `fonts.css`, `style.css`, `pages.css` | `main.js` |
| **Hỗ trợ & Tra cứu** | `ho-tro/index.html` | `fonts.css`, `style.css`, `pages.css` | `main.js`, `pages.js` |
| **Yêu cầu báo giá / Liên hệ** | `lien-he/index.html` | `fonts.css`, `style.css`, `pages.css` | `main.js`, `pages.js` |
| **Giới thiệu công ty** | `gioi-thieu/index.html` | `fonts.css`, `style.css`, `pages.css` | `main.js` |
| **Hợp tác Đại lý** | `dai-ly/index.html` | `fonts.css`, `style.css`, `pages.css` | `main.js`, `pages.js` |
| **Chính sách & Pháp lý** | `chinh-sach/index.html` | `fonts.css`, `style.css`, `pages.css` | `main.js` |
| **Cảm ơn (sau gửi form)** | `cam-on/index.html` | `fonts.css`, `style.css`, `pages.css` | `main.js`, `pages.js` |

---

## 4. Hướng dẫn chỉnh sửa giao diện & nội dung

### 4.1. Đổi màu thương hiệu, font chữ, bo góc, khoảng cách
Mở `assets/css/style.css`, chỉnh trực tiếp trong khối `:root` ở đầu file:

```css
:root {
  --color-primary: #0052cc;        /* Xanh thương hiệu chính */
  --color-primary-hover: #003e99;  /* Xanh khi hover */
  --color-navy: #0a1b3d;           /* Xanh navy nền tối / Footer */
  --color-cyan: #06b6d4;           /* Điểm nhấn cyan */
  --font-sans: "Be Vietnam Pro", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
  --radius-xl: 1rem;
}
```

Đổi giá trị tại `:root` sẽ tự động đồng bộ toàn bộ 28 trang.

### 4.2. Đổi Font chữ
- Các file `.woff2` nằm trong `assets/fonts/` và được khai báo tại `assets/css/fonts.css`.
- Nếu muốn thay font mới, chép file `.woff2` (có đủ bảng chữ cái tiếng Việt) vào `assets/fonts/`, cập nhật `@font-face` trong `assets/css/fonts.css`, rồi cập nhật `--font-sans` trong `assets/css/style.css`.

### 4.3. Đổi Logo & Biểu tượng
- **Logo Header (nền sáng):** thay file `assets/img/brand/nacencomm-logo.svg` (giữ đúng tên file, tỷ lệ ngang ~`188x34`).
- **Logo Footer (nền tối):** thay file `assets/img/brand/nacencomm-logo-white.svg`.
- **Biểu tượng chữ N (favicon & cover mặc định):** thay `assets/img/brand/nacencomm-symbol.svg` và `assets/img/icon.svg`.

### 4.4. Sửa nội dung (giá, số điện thoại, địa chỉ, câu chữ)
- Toàn bộ nội dung hiển thị đều nằm trực tiếp trong HTML (không ẩn trong JSON build), mỗi vùng đều có comment đánh dấu rõ:
  - `<!-- ===== HEADER ===== -->` … `<!-- ===== /HEADER ===== -->`
  - `<!-- ===== HERO ===== -->` … `<!-- ===== /HERO ===== -->`
  - `<!-- ===== FOOTER ===== -->` … `<!-- ===== /FOOTER ===== -->`
  - `<!-- ===== FLOATING CONTACT HUB ===== -->`
- **Lưu ý khi sửa Header hoặc Footer:** Do Header và Footer được lặp trực tiếp trong từng file HTML để hỗ trợ mở trực tiếp không cần server, khi cần thay đổi menu hoặc địa chỉ ở Footer hàng loạt, dùng tính năng **Find & Replace in Folder** trên thư mục `static-html/` (hoặc tách sang template include phía server PHP/Nginx SSI/Jinja khi đưa lên backend).

### 4.5. Thêm một trang mới
1. Nhân bản một file trang con gần nhất (ví dụ `gioi-thieu/index.html`) vào thư mục mới, ví dụ `tuyen-dung/index.html`.
2. Cập nhật thẻ `<title>`, `<meta name="description">`, nội dung bên trong `<main>…</main>`.
3. Kiểm tra đường dẫn tương đối (`../assets/...` nếu nằm ở cấp thư mục con 1 tầng, hoặc `assets/...` nếu nằm ở thư mục gốc `static-html/`).

### 4.6. Thêm một bài Tin tức mới
1. Nhân bản 1 bài trong `tin-tuc/` (ví dụ `tin-tuc/hoa-don-dien-tu-nacencomm-giai-phap-ca2-einvoice.html`) thành `tin-tuc/<slug-bai-moi>.html`.
2. Sửa tiêu đề, ngày đăng, tác giả, nội dung `<article class="article-reader">`, ảnh bìa (nếu có thì thêm ảnh `.webp` + `.png` vào `assets/img/`).
3. Thêm 1 thẻ `<article class="news-article-card">…</article>` tương ứng vào `tin-tuc/index.html` (và cập nhật 3 bài nổi bật ở phần `<!-- ===== NEWS CAROUSEL ===== -->` trong `index.html` nếu muốn hiện ở trang chủ).

---

## 5. Các vị trí cần nối Backend (`<!-- TODO-BACKEND -->`)

Đội kỹ thuật có thể tìm nhanh tất cả điểm cần gắn API bằng từ khóa `TODO-BACKEND` trong thư mục `static-html/`:

| Vị trí file | Chức năng | Hướng dẫn tích hợp backend |
|---|---|---|
| `index.html` + `bang-gia/index.html` + `assets/js/main.js` | Form đăng ký tư vấn (`[data-lead-form]`) | Thay xử lý mô phỏng trong `initLeadForms()` (`assets/js/main.js`) bằng `fetch('/api/leads', { method: 'POST', ... })` rồi mới điều hướng sang `cam-on/index.html?ref=<leadId>`. |
| `lien-he/index.html` + `assets/js/pages.js` | Wizard yêu cầu báo giá 3 bước (`[data-quote-wizard]`) | Gắn `fetch('/api/leads', ...)` trong hàm submit Bước 3 ở `initQuoteWizard()` (`assets/js/pages.js`), gửi kèm sản phẩm, gói, MST, tỉnh/TP, kênh liên hệ ưu tiên. |
| `dai-ly/index.html` + `assets/js/pages.js` | Form đăng ký đại lý (`[data-partner-form]`) | Gắn `fetch('/api/leads', ...)` với `formType: 'partner'` trong `initPartnerForm()` (`assets/js/pages.js`). |
| `ho-tro/index.html` + `assets/js/pages.js` | Khung tra cứu chứng thư số (`[data-cert-lookup]`) | Thay kết quả minh họa trong `initCertLookup()` (`assets/js/pages.js`) bằng gọi API tra cứu chứng thư số CA2 (OCSP / CRL / dịch vụ tra cứu `ca2.vn`). |
| `tin-tuc/index.html` + `tin-tuc/*.html` | Danh sách & chi tiết tin tức | Hiện đang là HTML tĩnh; nếu muốn quản trị bài viết động từ CMS/Strapi, render danh sách từ `GET /api/posts` và chi tiết từ `GET /api/posts/:slug`. |

---

## 6. Ghi chú kỹ thuật & Hiệu năng

- **Hình ảnh sắc nét:** Tất cả ảnh sản phẩm/nhân vật dùng ảnh gốc độ phân giải cao kèm thẻ `<picture>` (`srcset` WebP `1x/2x` + fallback PNG), SVG cho toàn bộ logo và icon, thuộc tính `loading="lazy"` cho ảnh bên dưới màn hình đầu.
- **Animation & Khả năng tiếp cận (A11y):** Chỉ animate bằng `transform`/`opacity` (GPU-composited), reveal-on-scroll dùng `IntersectionObserver`, và tôn trọng hoàn toàn `@media (prefers-reduced-motion: reduce)`.
- **Bảo mật form cơ bản:** Mọi form đều có trường honeypot ẩn (`name="website"`), kiểm tra định dạng SĐT Việt Nam / MST / Email phía client và ô đồng ý xử lý dữ liệu cá nhân theo Nghị định 13/2023/NĐ-CP.
