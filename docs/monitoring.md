# Giám sát và cảnh báo

## Endpoint

- Next: `GET /api/health` trả 200 với trạng thái tối thiểu, không cache và không
  chứa version, secret hay PII.
- Strapi: `GET /_health` kiểm tra query `SELECT 1`; trả 503 khi database không
  dùng được. Endpoint không yêu cầu đăng nhập nhưng chỉ công bố trạng thái tối
  thiểu.

## Uptime Kuma hoặc dịch vụ tương đương

Tạo HTTP monitors từ mạng độc lập cho domain UAT trước, rồi mới duyệt production:

1. `/api/health`: 200, timeout 10 giây, mỗi 60 giây.
2. `/_health`: 200, timeout 10 giây, mỗi 60 giây.
3. Trang chủ và một URL redirect: kiểm 200/301 đúng đích, mỗi 5 phút.
4. Cảnh báo qua kênh nội bộ đã duyệt, không đính kèm URL query, payload Lead hay
   header Authorization.

Ngưỡng đề xuất: cảnh báo sau 2 lần lỗi liên tiếp; escalation sau 10 phút. Chỉ
người vận hành được duyệt nhận thông báo, xem dashboard và access logs.
