# Ma trận Biến Môi trường (Environment Variable Matrix)

> **Lưu ý bảo mật:** Tài liệu này chỉ liệt kê **TÊN** biến môi trường, tuyệt đối không ghi giá trị thật, token hay chuỗi kết nối.
> **Production Branch trên Vercel:** Phải cấu hình **Production Branch = `main`** trong Vercel Project Settings → Git để chỉ `main` mới deploy Production (`VERCEL_ENV=production`) và không gắn `noindex`.
> **Nguyên tắc cách ly Preview:** Môi trường **Preview** PHẢI dùng **cơ sở dữ liệu (DB) riêng** và **`EMAIL_TO` riêng** (hộp thư nội bộ/QA) để thử nghiệm không lẫn vào dữ liệu khách hàng thật và không gửi nhầm tới đội kinh doanh Production.

| Tên biến | Production | Preview | Development (Local) | Nơi lấy giá trị | Giá trị mặc định an toàn |
|---|:---:|:---:|:---:|---|---|
| `NEXT_PUBLIC_SITE_URL` | Bắt buộc (`https://nacencommmvn.vercel.app` hiện tại; đổi sang `https://nacencomm.vn` khi gắn domain chính thức) | Khuyến nghị | Tùy chọn | Tên miền đang vận hành Production | `https://nacencomm.vn` *(cảnh báo log khi build Production nếu thiếu)* |
| `CONTENT_SOURCE` | `mock` *(hoặc `strapi`)* | **`mock`** *(cho tới khi có token chỉ đọc)* | `mock` | Quy định nguồn CMS (`mock` \| `strapi`) | `mock` |
| `STRAPI_URL` | Chỉ khi `strapi` | Chỉ khi `strapi` (staging) | Để trống | URL máy chủ Strapi 5 | `""` (fallback mock) |
| `STRAPI_API_TOKEN` | Chỉ khi `strapi` (read-only) | Chỉ khi `strapi` (read-only staging) | Để trống | Strapi Admin → API Tokens (Read-only) | `""` (fallback mock) |
| `REVALIDATE_SECRET` | Khi dùng Strapi webhook | Khi dùng Strapi staging | Để trống | Chuỗi ngẫu nhiên ≥ 32 ký tự | `""` |
| `DATABASE_URL` | **Bắt buộc** (Neon/Postgres pooled Prod) | **Bắt buộc** (**DB Neon branch/staging riêng**) | Tùy chọn *(thiếu → FileStore dev)* | Neon Console → Pooled Connection String | Production/Preview thiếu → **HTTP 503** (không mất lead) |
| `LEAD_IP_SALT` | **Bắt buộc** (chuỗi bí mật Prod) | **Bắt buộc** (chuỗi bí mật riêng Preview) | Tùy chọn | `openssl rand -hex 32` | Chuỗi dev cố định (chỉ dùng ở dev) |
| `LEAD_RATE_LIMIT_PER_HOUR` | Tùy chọn | Tùy chọn | Tùy chọn | Cấu hình vận hành (theo `ip_hash`) | `5` |
| `LEAD_PHONE_RATE_LIMIT_PER_HOUR` | Tùy chọn | Tùy chọn | Tùy chọn | Cấu hình vận hành (theo số điện thoại) | `3` |
| `RESEND_API_KEY` | Khuyến nghị | Tùy chọn | Để trống | Resend Dashboard → API Keys | `""` (vẫn lưu lead, ghi log cảnh báo) |
| `EMAIL_TO` | Email đội kinh doanh thật | **Email QA / kỹ thuật nội bộ riêng** | Để trống | Quản trị email doanh nghiệp | `""` (bỏ qua gửi email) |
| `EMAIL_FROM` | Domain đã xác thực DNS trên Resend | Domain xác thực / `onboarding@resend.dev` | Để trống | Resend Dashboard → Domains | `Nacencomm CA2 <onboarding@resend.dev>` |
| `TURNSTILE_SECRET_KEY` | Khuyến nghị | Tùy chọn | Để trống | Cloudflare Turnstile Dashboard | `""` (chỉ dùng honeypot + DB rate limit) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Khuyến nghị | Tùy chọn | Để trống | Cloudflare Turnstile Dashboard | `""` |
| `LEAD_WEBHOOK_URL` | Tùy chọn (CRM CA2) | Tùy chọn (CRM sandbox) | Để trống | Endpoint tích hợp CRM CA2 | `""` (bỏ qua webhook) |
| `LEAD_WEBHOOK_SECRET` | Tùy chọn | Tùy chọn | Để trống | Chuỗi xác thực webhook CRM | `""` |
| `NEXT_PUBLIC_SHOW_TOOLS` | `false` *(bật `true` khi chốt)* | `false` hoặc `true` để test | `false` | Cờ tính năng `/tien-ich` | `false` (`/tien-ich` trả 404) |
| `NEXT_PUBLIC_GA_ID` | Tùy chọn (GA4 Measurement ID `G-...`) | Để trống hoặc property test | Để trống | Google Analytics Admin → Data Streams | `""` (không nạp script GA4) |
| `NEXT_PUBLIC_SEASONAL_SNOW` | `auto` *(15/12–02/01)* | `auto` / `true` / `false` | `auto` | Hiệu ứng tuyết rơi mùa Noel | `auto` (tự tắt sau 02/01) |
| `STUDIO_DEMO` | **`0`** (tắt) | `0` hoặc `1` | `0` hoặc `1` | Cờ mở giao diện demo `/studio` | `0` (chuyển hướng về `/`) |

## Bảo vệ chỉ mục tìm kiếm cho Preview
- Mọi phản hồi khi `VERCEL_ENV !== "production"` (bao gồm toàn bộ Vercel Preview và môi trường Development) tự động được `proxy.ts` gắn header **`X-Robots-Tag: noindex, nofollow`** để công cụ tìm kiếm không lập chỉ mục bản thử nghiệm.

## Kiểm tra biến môi trường tự động
- Chạy `npm run check:env` (hoặc `node scripts/check-env.mjs --scope=production --strict`) để kiểm tra biến thiếu/đủ theo scope (chỉ in **TÊN** biến, tuyệt đối không in giá trị).
- Xem hướng dẫn thao tác đặt biến nhạy cảm trên Vercel Dashboard tại [docs/vercel-setup-steps.md](./vercel-setup-steps.md).
