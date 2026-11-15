# Runbook vận hành — template, chưa triển khai

## Sự cố thường gặp

| Dấu hiệu | Kiểm tra an toàn | Hành động |
| --- | --- | --- |
| `/api/health` lỗi | Container web, biến môi trường, log đã redaction | Roll back image/release đã duyệt; không sửa trực tiếp container. |
| `/_health` lỗi | Postgres health, disk, pool connection | Dừng ghi, lấy backup/log metadata, xử lý DB trên UAT trước. |
| Lead 503 | Upstash/Turnstile/Strapi health, không log payload | Giữ fail-closed, không bật memory production; thông báo owner. |
| 301 sai/chain | `npm run test:redirects` trên UAT | Sửa manifest, review, deploy UAT lại; không hot-edit DNS. |
| Upload lỗi | Upload provider/volume permission/dung lượng | Không xóa volume; kiểm checksum, quota và backup trước. |

## Bảo vệ Strapi Admin

`ops/Caddyfile` yêu cầu Basic Auth riêng cho `/admin` và `/admin/*`; hash bcrypt
chỉ đặt trong `CMS_ADMIN_BASIC_AUTH_HASH` của host, không commit. Đây không thay
thế VPN hoặc IP allowlist: trước production, owner hạ tầng phải chọn và cấu hình
một lớp mạng bổ sung (VPN, firewall hoặc IP allowlist) cho CMS admin. Public API
chỉ được mở đúng quyền/token cần thiết; `/api/health` và `/_health` chỉ trả trạng
thái tối thiểu, không trả version, môi trường hoặc cấu hình.

## Rollback release

1. Xác nhận commit/image trước đó và phạm vi lỗi.
2. Roll back web/CMS image qua pipeline/compose đã duyệt; không chạy migration hay
   reset database.
3. Kiểm `/api/health`, `/_health`, trang chủ, một redirect, login Admin và Lead
   smoke bằng `[MẪU]`.
4. Ghi incident, thời gian, người thực hiện, kết quả và bước follow-up.

## Sau triển khai

- [ ] Health 200 từ mạng ngoài.
- [ ] Redirect manifest toàn bộ pass, không chain.
- [ ] CMS upload/backup monitor không lỗi.
- [ ] Không có secret/PII trong logs.
- [ ] Lead production vẫn fail-closed nếu shared store/Turnstile chưa đủ.
- [ ] Không có thay đổi DNS/production ngoài ticket đã duyệt.

## Kết quả restore thử

Chưa chạy trên máy phát triển hiện tại vì Docker và Bash không có sẵn. Khi có host
UAT cô lập, chạy restore với `RESTORE_ENVIRONMENT=uat` và
`CONFIRM_RESTORE=RESTORE_TO_NONPRODUCTION`, sau đó ghi ngày, checksum, thời gian,
version Postgres và kết quả health vào ticket/runbook này. Không được ghi “pass”
trước khi có bằng chứng đó.
