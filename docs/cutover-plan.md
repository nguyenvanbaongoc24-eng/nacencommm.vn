# Kế hoạch cutover an toàn — chưa thực hiện

## UAT tên miền phụ

1. Cấp riêng môi trường UAT tại `new.nacencomm.vn`, CMS/database/Redis/Turnstile
   riêng, không tái sử dụng production hiện tại.
2. Chạy checklist chức năng, SEO metadata/sitemap/robots, 301, health, backup
   restore và lead test bằng dữ liệu `[MẪU]`.
3. Chủ dự án, pháp chế và owner vận hành ký duyệt bằng ticket trước khi có cửa sổ
   cắt chuyển.

### Quy tắc redirect UAT → cutover

- Code giữ mapping legacy với mặc định **301**. Trong UAT phải đặt
  `REDIRECT_STATUS=302` **khi build image** (Next đọc config redirect lúc build),
  rồi rebuild image UAT để tránh cache vĩnh viễn khi URL/đích chưa được owner
  xác nhận; test cùng manifest và kiểm không có chain.
- Với UAT, chạy `EXPECTED_REDIRECT_STATUS=302 BASE_URL=https://new.nacencomm.vn
  npm run test:redirects`; cutover dùng status mặc định 301 với URL đã duyệt.
- Chỉ sau khi owner xác nhận inventory, đích, canonical và analytics trên UAT
  mới bỏ biến đó hoặc đặt `REDIRECT_STATUS=301` trong release cutover đã duyệt.
- Không bật mapping 301 trên tên miền đang hoạt động chỉ để “thử”; mọi thay đổi
  redirect tại production nằm trong cửa sổ cutover có rollback owner.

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
