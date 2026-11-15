# Kế hoạch cutover an toàn — chưa thực hiện

## UAT tên miền phụ

1. Cấp riêng môi trường UAT tại `new.nacencomm.vn`, CMS/database/Redis/Turnstile
   riêng, không tái sử dụng production hiện tại.
2. Chạy checklist chức năng, SEO metadata/sitemap/robots, 301, health, backup
   restore và lead test bằng dữ liệu `[MẪU]`.
3. Chủ dự án, pháp chế và owner vận hành ký duyệt bằng ticket trước khi có cửa sổ
   cắt chuyển.

## Cửa sổ cắt chuyển

- Ấn định người ra quyết định, người DNS, người rollback và kênh liên lạc.
- Hạ TTL theo kế hoạch được duyệt từ trước; không thay đổi DNS trong tài liệu này.
- Chụp trạng thái DNS, release commit, dashboard health và backup checksum.
- Triển khai release đã duyệt, xác nhận health/redirect/canonical/Lead smoke test
  không có dữ liệu thật, rồi mới thay đổi record do owner DNS thực hiện.

## Rollback trong vài phút

1. Nếu health, lỗi 5xx, redirect hoặc form Lead sai: owner DNS/hosting đưa record
   hoặc release về trạng thái trước đã chụp.
2. Không chạy migration phá hủy, không restore database nếu chưa xác định mất dữ
   liệu. Ghi mốc thời gian/sự cố, bảo toàn log đã redaction.
3. Xác nhận website cũ hoạt động lại từ mạng ngoài, sau đó đóng incident và điều
   tra trên UAT.

## Exit checklist

- [ ] UAT có chữ ký duyệt.
- [ ] Backup được mã hóa và restore thử non-production pass.
- [ ] CORS, API token, Turnstile, RBAC Lead và retention đã duyệt.
- [ ] 301 không chain, sitemap/canonical đúng.
- [ ] Monitoring/cảnh báo hoạt động và owner trực.
