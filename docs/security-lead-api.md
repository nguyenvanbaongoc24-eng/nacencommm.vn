# Bảo mật Lead API

Phạm vi: `POST /api/leads` trong môi trường development/staging. Tài liệu này
không cho phép production, gửi email/Zalo/CRM hay dùng dữ liệu thật.

## Lưu trữ chống lạm dụng

- `LEAD_STORE=memory` chỉ cho development/test. Đây là process-local, nên không
  dùng được cho serverless nhiều instance.
- Production bắt buộc `LEAD_STORE=upstash`, `UPSTASH_REDIS_REST_URL` và
  `UPSTASH_REDIS_REST_TOKEN`; thiếu một trong các giá trị này route trả 503,
  không fallback sang memory.
- Chọn **Upstash Redis REST** vì serverless dùng HTTPS thay vì kết nối TCP. Lua
  `EVAL` kiểm tra/cập nhật quota IP và điện thoại đã băm trong một thao tác nguyên
  tử; pipeline không đủ vì lệnh có thể xen kẽ. Khóa idempotency cũng nằm Redis,
  nên hai instance không tạo lead trùng.
- Redis chỉ nhận hash một chiều có secret prefix; không chứa họ tên, email, MST,
  số điện thoại thô hay nội dung form. Strapi vẫn có unique `idempotencyKey` để
  bảo vệ lớp lưu trữ cuối cùng.

## Mô hình đe dọa và biện pháp

| Rủi ro | Biện pháp đã làm | Việc còn lại |
| --- | --- | --- |
| Spam/bot | Honeypot, quota IP + điện thoại băm, Turnstile server-side | WAF/rate limiting ở edge, theo dõi cảnh báo. |
| Replay/trùng submit | `Idempotency-Key`, Redis shared store, unique key trong Strapi | Quy trình quan sát lỗi Redis/Strapi và retry có kiểm soát. |
| Enumeration | Response chung, không trả lead ID, người nhận hay lỗi Strapi | Kiểm tra UX/error copy định kỳ. |
| Tràn dữ liệu | Giới hạn độ dài và allowlist field/enum server-side | Xem lại limit khi form hợp pháp thay đổi. |
| Lộ PII qua log | Không log payload; notification mô phỏng đã redacted; hash ở store | Thiết lập retention/audit log và log redaction của hạ tầng. |
| CSRF/CORS | `Content-Type` JSON, origin allowlist, CORS không wildcard | Cấu hình reverse proxy, CSP và domain chính thức. |
| Token Turnstile giả/hết hạn | Siteverify server-side, token tối đa 2.048 ký tự, từ chối token invalid/expired/used | Tạo widget riêng theo môi trường, giới hạn hostname và xoay secret. |

Cloudflare yêu cầu server gọi Siteverify; token hết hạn sau năm phút và chỉ dùng
một lần. Ở development thiếu `TURNSTILE_SECRET` thì bypass với một warning rõ;
production thiếu secret hoặc store shared fail-closed bằng 503.

## Vận hành trước staging

1. Tạo Redis/Turnstile riêng staging, đặt secret bằng dashboard CI/host, không
   commit `.env` hoặc dán secret vào ticket/chat.
2. Đặt `LEAD_STORE=upstash`, URL/token Redis, `TURNSTILE_SECRET`,
   `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_LEAD_CONSENT_VERSION`.
3. Cấp một Strapi API token chỉ `create` cho Lead; bỏ toàn bộ Public permissions.
4. Kiểm tra hai instance cùng Redis, Turnstile hết hạn/used, CORS từ origin sai,
   và log của host không chứa PII.
