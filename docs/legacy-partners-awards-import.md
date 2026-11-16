# Dry-run legacy Partner và Award

Chỉ dùng gói curated ngoài Git đã được chủ dự án duyệt. Tool này không có chế
độ ghi API, không nhận token và không thể import vào production hoặc staging.

```powershell
node .\cms\scripts\migrate\import-partners-awards.mjs `
  --source 'D:\old-strapi-export\curated'
```

Kết quả là `partner-award-import.dry-run.json` trong thư mục curated. Mỗi plan
đều là `would-create-draft`, `needsReview: true`; Partner có
`publicVisible: false` và `consentStatus: pending`; Award có
`verifiedStatus: pending`. Các Award trùng media (thường là bản locale) bị giữ
ngoài plan để biên tập viên quyết định, không tạo bản ghi công khai trùng lặp.

Không dùng `--apply`: cờ này bị từ chối chủ động. Một importer ghi vào staging
chỉ được thiết kế sau khi có mapping và approval theo từng Partner/Award.
