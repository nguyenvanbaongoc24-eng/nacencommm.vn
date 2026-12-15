# Hướng dẫn cấu hình Biến Môi trường trên Vercel Dashboard

> **Nguyên tắc bảo mật:** Tài liệu này chỉ liệt kê **TÊN** biến môi trường và thao tác trên giao diện Vercel, tuyệt đối không lưu giá trị bí mật hay chuỗi kết nối trong mã nguồn.

## 1. Biến không nhạy cảm (AG đã cấu hình hoặc kiểm tra qua Vercel CLI)
- `NEXT_PUBLIC_SITE_URL` (**Production**): `https://nacencommmvn.vercel.app` *(đổi sang `https://nacencomm.vn` khi gắn tên miền chính thức)*.
- `CONTENT_SOURCE` (**Preview**): `mock` *(an toàn khi chưa có token chỉ đọc cho Strapi staging)*.

## 2. Các bước đặt biến nhạy cảm trên Vercel Dashboard

Truy cập **Vercel Dashboard → Project `nacencommm.vn` → Settings → Environment Variables**, sau đó thêm từng biến dưới đây theo đúng phạm vi (**Production** / **Preview** tách biệt):

1. **`DATABASE_URL`** *(Bắt buộc — tách riêng 2 giá trị cho Preview và Production)*
   - Tạo 2 nhánh DB tách biệt trên Neon Console (`main` cho Production, `preview` cho Preview) và lấy **Pooled Connection String**.
   - Tạo biến `DATABASE_URL` thứ nhất → chỉ tích **Production** → dán chuỗi DB Production → Save.
   - Tạo biến `DATABASE_URL` thứ hai → chỉ tích **Preview** → dán chuỗi DB Preview → Save.
   - Chạy migration idempotent một lần cho từng DB: `npm run db:migrate` (hoặc chạy nguyên văn `db/migrations/001_leads.sql` trong Neon SQL Editor).
   - *Lưu ý:* Nếu thiếu `DATABASE_URL` ở Production/Preview, `POST /api/leads` chủ động trả **HTTP 503** để không làm mất lead.

2. **`LEAD_IP_SALT`** *(Bắt buộc — chuỗi ngẫu nhiên ≥ 32 ký tự, dùng muối băm IP)*
   - Sinh 2 chuỗi độc lập bằng `openssl rand -hex 32`.
   - Thêm 1 giá trị cho **Production** và 1 giá trị riêng cho **Preview**.

3. **`RESEND_API_KEY`** & **`EMAIL_TO`** & **`EMAIL_FROM`** *(Thông báo lead cho kinh doanh)*
   - Lấy API key từ **Resend Dashboard → API Keys** → thêm `RESEND_API_KEY` cho **Production** (và tùy chọn cho Preview).
   - Thêm `EMAIL_TO` cho **Production** = hộp thư đội kinh doanh; thêm `EMAIL_TO` riêng cho **Preview** = hộp thư QA/nội bộ để thử nghiệm không gửi nhầm khách thật.
   - Thêm `EMAIL_FROM` = địa chỉ gửi từ tên miền đã xác thực DNS trên Resend.

4. **`TURNSTILE_SECRET_KEY`** & **`NEXT_PUBLIC_TURNSTILE_SITE_KEY`** *(Chống spam Cloudflare Turnstile)*
   - Lấy cặp khóa từ **Cloudflare Dashboard → Turnstile** (thêm hostname `nacencommmvn.vercel.app` và `nacencomm.vn`).
   - Thêm cả 2 biến cho **Production** (tùy chọn cho Preview; nếu để trống hệ thống vẫn chạy honeypot + DB rate limit).

5. **`NEXT_PUBLIC_GA_ID`** *(Đo lường Google Analytics 4 — tùy chọn)*
   - Lấy Measurement ID (`G-...`) từ **Google Analytics Admin → Data Streams**.
   - Chỉ gắn cho **Production** (hoặc property thử nghiệm riêng cho Preview). Nếu để trống, website tự động không nạp script GA4 và không hiện hộp đồng ý cookie.

## 3. Kiểm tra nhanh trước khi phát hành
Chạy script kiểm tra tên biến (chỉ in tên biến thiếu/đủ, không in giá trị):

```bash
node scripts/check-env.mjs --scope=preview
node scripts/check-env.mjs --scope=production --strict
```

Sau khi thêm hoặc sửa biến trên Vercel, bấm **Deployments → Redeploy** ở bản triển khai mới nhất để biến mới có hiệu lực.
