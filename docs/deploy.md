# Hướng dẫn Triển khai & Vận hành (Deployment Guide) — nacencomm.vn

Tài liệu này hướng dẫn chi tiết quy trình triển khai môi trường Xem trước (Preview) và Môi trường Chính thức (Production) cho website **Nacencomm CA2 (Next.js 16 App Router)**, kèm theo Danh sách kiểm tra an toàn (Pre-launch Checklist) bắt buộc trước khi đưa vào hoạt động chính thức.

---

## 1. Yêu cầu Môi trường (System Requirements)

- **Node.js**: Phiên bản `v20.x` LTS hoặc `v22.x` LTS trở lên (khuyến nghị Node 22).
- **Package Manager**: `npm` v10+ (hoặc `pnpm` v9+).
- **Tài nguyên phần cứng máy chủ (Server Specs)**:
  - **RAM**: Tối thiểu 2 GB (khuyến nghị 4 GB trong quá trình chạy `npm run build` với Turbopack).
  - **CPU**: 2 Cores trở lên.
  - **Dung lượng đĩa (Storage)**: Tối thiểu 10 GB SSD.
- **Hệ điều hành**: Ubuntu Server 22.04 / 24.04 LTS, Debian 12, hoặc môi trường Serverless (Vercel / Cloudflare Pages).

---

## 2. Quản lý Biến Môi trường (Environment Variables)

Hệ thống tuân thủ nghiêm ngặt quy tắc bảo mật: **Tuyệt đối không commit tệp `.env` hay `.env.local` lên Git**. Mọi biến mẫu được định nghĩa tại `.env.example`.

| Tên biến | Bắt buộc | Môi trường | Ý nghĩa & Giá trị mẫu |
| :--- | :---: | :---: | :--- |
| `NEXT_PUBLIC_SITE_URL` | Có | Preview / Prod | URL gốc của website (ví dụ: `https://preview.nacencomm.vn` hoặc `https://nacencomm.vn`). Dùng cho Canonical URL, OpenGraph, Sitemap, Robots. |
| `STUDIO_DEMO` | Tùy chọn | Preview Demo | Đặt `1` để mở quyền truy cập giao diện mẫu của Nacencomm Studio (`/studio`). **BẮT BUỘC TẮT (xóa hoặc đặt `0`) trên môi trường Production thật.** |
| `STRAPI_API_URL` | Codex | Staging / Prod | Địa chỉ API CMS Strapi sau khi Codex tích hợp backend. |
| `STRAPI_API_TOKEN` | Codex | Staging / Prod | Token xác thực API CMS phía server (chỉ cấp quyền đọc). |

---

## 3. Quy trình Triển khai Xem trước (Preview Deployment)

### 3.1. Triển khai trên nền tảng Vercel
1. Đăng nhập Vercel Dashboard, chọn **Add New Project** và liên kết với kho mã nguồn GitHub: `nguyenvanbaongoc24-eng/nacencommm.vn`.
2. Thiết lập cấu hình dự án:
   - **Framework Preset**: `Next.js`
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
3. Thêm Biến Môi trường (Environment Variables):
   - `NEXT_PUBLIC_SITE_URL`: `https://nacencomm-preview.vercel.app`
   - `STUDIO_DEMO`: `1` (cho phép các bên liên quan kiểm tra demo giao diện Studio).
4. Bấm **Deploy**. Vercel sẽ tự động build và cấp phát URL preview HTTPS kèm tính năng Edge Middleware.

### 3.2. Triển khai trên Máy chủ Riêng (Self-hosted / VPS với Docker hoặc PM2)

#### Phương án A: Chạy trực tiếp với PM2
```bash
# 1. Cài đặt các gói phụ thuộc
npm ci

# 2. Xây dựng gói sản phẩm tối ưu
npm run build

# 3. Khởi chạy tiến trình nền với PM2
STUDIO_DEMO=1 pm2 start npm --name "nacencomm-web" -- start -- -p 3000

# 4. Lưu trạng thái khởi động cùng hệ thống
pm2 save
pm2 startup
```

#### Phương án B: Triển khai container hóa (Docker)
Tạo `Dockerfile` đa tầng (multi-stage) tối ưu kích thước:
```dockerfile
# Stage 1: Dependencies
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Stage 2: Builder
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# Stage 3: Runner
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["npm", "run", "start"]
```

#### Cấu hình Nginx Reverse Proxy (kèm SSL Let's Encrypt)
```nginx
server {
    listen 80;
    server_name nacencomm.vn www.nacencomm.vn;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name nacencomm.vn www.nacencomm.vn;

    ssl_certificate /etc/letsencrypt/live/nacencomm.vn/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/nacencomm.vn/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## 4. Danh sách Kiểm tra Bắt buộc Trước khi Ra mắt (Pre-Launch Checklist)

Chủ dự án và đội ngũ kỹ thuật bắt buộc phải rà soát và đánh dấu hoàn thành 100% các tiêu chí dưới đây trước khi trỏ bản ghi DNS chính thức:

### 4.1. Gỡ bỏ Nhãn Nội dung Mẫu (Demo Label Removal)
- [ ] **Thẻ mô phỏng tại Hero (`Hero.tsx`)**: Đã liên kết tài liệu ký số thực tế hoặc bỏ nhãn `[MẪU MINH HỌA GIAO DIỆN KÝ SỐ]`.
- [ ] **3 Bài viết kiến thức (`/news/*`)**: Xóa tiền tố `[MẪU]` trên tiêu đề và gỡ thanh cảnh báo *"Bài viết mẫu dùng phục vụ thiết kế giao diện"* sau khi ban biên tập Nacencomm cập nhật bài viết chính thức.
- [ ] **Tra cứu chứng thư số (`/support`)**: Gỡ banner thông báo *"Bản demo, không trả kết quả thật"* khi tính năng tra cứu đã được tích hợp API cơ sở dữ liệu chứng thư thật của Nacencomm Root CA.
- [ ] **Sổ kiểm chứng (`research/claims-register.md`)**: Rà soát lại với Ban Giám đốc Nacencomm các số liệu đang đánh dấu `"TODO xác nhận"` (số lượng doanh nghiệp, số lượt ký, uptime).

### 4.2. Bảo mật Khu vực Quản trị Nacencomm Studio (`/studio`)
- [ ] **Gỡ bỏ cơ chế bypass demo**: Xóa biến `STUDIO_DEMO=1` khỏi môi trường Production.
- [ ] **Xác thực thật (Real Auth & RBAC)**: Codex bắt buộc tích hợp Strapi JWT hoặc OpenID Connect/OAuth2 của doanh nghiệp trước khi mở route `/studio`.
- [ ] **Kiểm tra Middleware**: Xác nhận người dùng vãng lai khi gõ `/studio` sẽ lập tức bị chặn hoặc chuyển hướng về trang đăng nhập an toàn với mã lỗi 403 / 401.

### 4.3. Thiết lập Bảng Chuyển hướng 301 (Legacy URL Redirects)
Để bảo toàn giá trị SEO và thứ hạng Google từ website cũ, cấu hình chuyển hướng 301 vĩnh viễn trong `next.config.ts`:

```typescript
// next.config.ts
async redirects() {
  return [
    // 1. Navigation Aliases & Missing Index Pages
    { source: '/news', destination: '/news-list', permanent: true },
    { source: '/product', destination: '/product/chu-ky-so-tu-xa', permanent: true },
    // 2. Legacy Vietnamese Aliases (SEO preservation)
    { source: '/tin-tuc', destination: '/news-list', permanent: true },
    { source: '/san-pham/:slug*', destination: '/product/:slug*', permanent: true },
    { source: '/giai-phap/:slug*', destination: '/solution/:slug*', permanent: true },
    { source: '/gioi-thieu', destination: '/introduce', permanent: true },
    { source: '/ho-tro', destination: '/support', permanent: true },
    { source: '/bao-gia', destination: '/quote', permanent: true },
    { source: '/lien-he', destination: '/quote', permanent: true },
    { source: '/dai-ly', destination: '/partner', permanent: true },
    { source: '/chinh-sach', destination: '/policy', permanent: true },
    // 3. Specific Legacy Nacencomm URLs from Audit
    { source: '/product/chu-ky-so-hsm-1', destination: '/product/chu-ky-so-tu-xa', permanent: true },
    { source: '/risk-of-information', destination: '/', permanent: true },
    { source: '/product/ca2-co-van', destination: '/product/chu-ky-so-tu-xa', permanent: true },
    { source: '/product/phan-mem-ke-toan', destination: '/product/hoa-don-dien-tu', permanent: true },
    { source: '/product/dich-vu-dau-thoi-gian', destination: '/product/chu-ky-so-tu-xa', permanent: true },
    { source: '/product/chu-ky-so-cho-website', destination: '/product/chu-ky-so-tu-xa', permanent: true },
  ];
}
```

> **Nguồn inventory hiện tại:** ngày 15/11/2026, sitemap công khai
> `https://nacencomm.vn/sitemap.xml` không truy cập được bằng kênh GET read-only
> của bước chuẩn bị này. Bảng fallback trong mục này là nguồn duy nhất đã dùng;
> cần chủ sở hữu website xuất sitemap/analytics/backlink inventory và duyệt lại
> manifest trước cutover. Script `npm run test:redirects` kiểm mỗi entry fallback
> phải trả **301** trực tiếp tới đích tồn tại, không được có redirect chain.

### 4.4. Kiểm tra Tiêu chuẩn Kỹ thuật & Hạ tầng Cuối cùng
- [ ] **Chứng chỉ SSL/TLS**: Đạt điểm A+ trên SSLLabs, cấu hình HSTS (HTTP Strict Transport Security).
- [ ] **Tường lửa & WAF**: Cấu hình Cloudflare bảo vệ chống tấn công DDoS lớp 7 và rà quét bot độc hại.
- [ ] **Bản ghi SPF / DKIM / DMARC**: Đã cấu hình cho tên miền gửi thông báo tiếp nhận báo giá `contact@nacencomm.vn`.
- [ ] **Google Search Console**: Tải lên tệp sitemap chính thức tại `https://nacencomm.vn/sitemap.xml`.
