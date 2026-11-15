# Phương án chạy Next.js

Ước tính dưới đây là khung ngân sách để duyệt, không phải báo giá; kiểm tra giá
theo khu vực/tài khoản trước khi mua. Không gửi dữ liệu Lead tới nhà cung cấp nào
trước khi pháp chế duyệt DPA, nơi lưu trữ và quyền truy cập.

| Phương án | Ưu điểm | Hạn chế | Ước tính khởi điểm | Yêu cầu dữ liệu cá nhân |
| --- | --- | --- | --- | --- |
| Vercel cho Next.js, CMS ở VPS riêng | CDN/preview/rollback nhanh, ít vận hành web | Billing theo usage, CMS/Postgres vẫn phải vận hành riêng | Hobby hiện $0; Pro hiện $20/người/tháng, cộng usage/thuế | DPA với Vercel, vùng xử lý/log, giới hạn access token, không log Lead payload. |
| VPS Docker (web + CMS + Postgres + Caddy) | Kiểm soát mạng, backup và vị trí dữ liệu; một runbook | Tự vá OS, giám sát, TLS, backup, on-call | Dự toán planning €10–30/tháng cho VPS nhỏ, **chưa** gồm backup/Redis/email; xác nhận calculator/khu vực trước mua | DPA với VPS/backup/Redis/Cloudinary, mã hóa backup, least privilege, audit access. |

## Khuyến nghị UAT

1. Dùng `new.nacencomm.vn` trước; không đổi DNS apex khi chưa qua UAT.
2. Đặt Next ở Vercel hoặc service `web` trong `docker-compose.prod.yml`; Strapi,
   Postgres và upload phải là môi trường tách biệt với hệ thống đang hoạt động.
3. Với Lead production, bắt buộc shared Upstash store, Turnstile server validation,
   token Strapi create-only và chính sách retention đã duyệt.

Liên kết kiểm tra giá: [Vercel pricing](https://vercel.com/pricing) và
[Hetzner Cloud pricing](https://www.hetzner.com/cloud/).
